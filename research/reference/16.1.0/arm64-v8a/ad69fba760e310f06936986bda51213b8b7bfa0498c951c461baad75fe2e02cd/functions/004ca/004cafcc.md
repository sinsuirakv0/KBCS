# 004cafcc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `004c8d9c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d9c.md) · 移動量 `+0x2230`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0006.md#compare-3c9556e959c326a29d2ea67a28bdfdea)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004cafcc",
  "name": "_ZN5Botan4Pipe11process_msgERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE",
  "size": 84,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "387e2c607169fb618a38aaee4ab0888a0afc007bd5a8075ee6902598903dd2bb",
  "source_text_sha256": "387e2c607169fb618a38aaee4ab0888a0afc007bd5a8075ee6902598903dd2bb",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004cafcc",
        "004cb01f"
      ]
    ],
    "bytes_sha256": "579d9e794797581a899ef4a5a93d37af872fd3e2b67c63e6bce80b995cff54c8",
    "instruction_count": 21,
    "instruction_bytes": 84,
    "body_bytes": 84,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5dca0](../00c5d/00c5dca0.md)
- [00c5dcb0](../00c5d/00c5dcb0.md)
- [00c5dcc0](../00c5d/00c5dcc0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 493 bytes

~~~c

void _ZN5Botan4Pipe11process_msgERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
               (undefined8 param_1,byte *param_2)

{
  ulong uVar1;
  byte *pbVar2;
  
  uVar1 = *(ulong *)(param_2 + 8);
  pbVar2 = *(byte **)(param_2 + 0x10);
  if ((*param_2 & 1) == 0) {
    pbVar2 = param_2 + 1;
    uVar1 = (ulong)(*param_2 >> 1);
  }
  _ZN5Botan4Pipe9start_msgEv();
  _ZN5Botan4Pipe5writeEPKhm(param_1,pbVar2,uVar1);
  _ZN5Botan4Pipe7end_msgEv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004cafcc"></a> `004cafcc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-004cafd0"></a> `004cafd0` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004cafd4"></a> `004cafd4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004cafd8"></a> `004cafd8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-004cafdc"></a> `004cafdc` | `28 00 40 39` | ldrb w8,[x1] | `FALL_THROUGH`
<a id="insn-004cafe0"></a> `004cafe0` | `2a a4 40 a9` | ldp x10,x9,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-004cafe4"></a> `004cafe4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-004cafe8"></a> `004cafe8` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-004cafec"></a> `004cafec` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-004caff0"></a> `004caff0` | `34 15 81 9a` | csinc x20,x9,x1,ne | `FALL_THROUGH`
<a id="insn-004caff4"></a> `004caff4` | `75 01 8a 9a` | csel x21,x11,x10,eq | `FALL_THROUGH`
<a id="insn-004caff8"></a> `004caff8` | `2a 4b 1e 94` | bl 0x00c5dca0 | `UNCONDITIONAL_CALL`
<a id="insn-004caffc"></a> `004caffc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004cb000"></a> `004cb000` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-004cb004"></a> `004cb004` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-004cb008"></a> `004cb008` | `2a 4b 1e 94` | bl 0x00c5dcb0 | `UNCONDITIONAL_CALL`
<a id="insn-004cb00c"></a> `004cb00c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004cb010"></a> `004cb010` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004cb014"></a> `004cb014` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004cb018"></a> `004cb018` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-004cb01c"></a> `004cb01c` | `29 4b 1e 14` | b 0x00c5dcc0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004cafcc`](#insn-004cafcc) 範囲 `[['004cafcc', '004cb01f']]`

## 命令位置別の参照

- [`004cafcc`](#insn-004cafcc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cafd0`](#insn-004cafd0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cafd4`](#insn-004cafd4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004caff8`](#insn-004caff8) → [`00c5dca0`](../00c5d/00c5dca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5dca0` · 推定シンボル `None` · 推定型 `None`
- [`004cb008`](#insn-004cb008) → [`00c5dcb0`](../00c5d/00c5dcb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5dcb0` · 推定シンボル `None` · 推定型 `None`
- [`004cb010`](#insn-004cb010) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cb014`](#insn-004cb014) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cb018`](#insn-004cb018) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cb01c`](#insn-004cb01c) → [`00c5dcc0`](../00c5d/00c5dcc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5dcc0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004cafcc`](#insn-004cafcc)

~~~json
{
  "source": "004cafcc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cafd0`](#insn-004cafd0)

~~~json
{
  "source": "004cafd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cafd4`](#insn-004cafd4)

~~~json
{
  "source": "004cafd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004caff8`](#insn-004caff8)

~~~json
{
  "source": "004caff8",
  "target": "00c5dca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cb008`](#insn-004cb008)

~~~json
{
  "source": "004cb008",
  "target": "00c5dcb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cb010`](#insn-004cb010)

~~~json
{
  "source": "004cb010",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cb014`](#insn-004cb014)

~~~json
{
  "source": "004cb014",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cb018`](#insn-004cb018)

~~~json
{
  "source": "004cb018",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cb01c`](#insn-004cb01c)

~~~json
{
  "source": "004cb01c",
  "target": "00c5dcc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~

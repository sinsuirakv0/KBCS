# 00c0bfac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c08670`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08670.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0027.md#compare-fb14b1f53a0acc7d1c0f350ca61b3b34)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c0bfac",
  "name": "FUN_00c0bfac",
  "size": 164,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0cd3cb93a90164d56f2a7f7204c396dc7fa1432eed4b8c074550d314d920c685",
  "source_text_sha256": "0cd3cb93a90164d56f2a7f7204c396dc7fa1432eed4b8c074550d314d920c685",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c0bfac",
        "00c0c04f"
      ]
    ],
    "bytes_sha256": "9ca31a3d9f63f0ef7b77a9f84f889c4cd43d2a096939106cef0d9d77f7d87690",
    "instruction_count": 41,
    "instruction_bytes": 164,
    "body_bytes": 164,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5ee70](../00c5e/00c5ee70.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 541 bytes

~~~c

size_t FUN_00c0bfac(long *param_1,void *param_2,size_t param_3)

{
  int iVar1;
  size_t sVar2;
  
  if ((*(byte *)(param_1 + 0xb) & 1) != 0) {
    sVar2 = fwrite(param_2,4,param_3,(FILE *)param_1[8]);
    return sVar2;
  }
  if ((long)param_3 < 1) {
    param_3 = 0;
  }
  else {
    sVar2 = 0;
    do {
      iVar1 = (**(code **)(*param_1 + 0x68))(param_1,*(undefined4 *)((long)param_2 + sVar2 * 4));
      if (iVar1 == -1) {
        return sVar2;
      }
      sVar2 = sVar2 + 1;
    } while (param_3 != sVar2);
  }
  return param_3;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c0bfac"></a> `00c0bfac` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c0bfb0"></a> `00c0bfb0` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00c0bfb4"></a> `00c0bfb4` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0bfb8"></a> `00c0bfb8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c0bfbc"></a> `00c0bfbc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00c0bfc0"></a> `00c0bfc0` | `08 60 41 39` | ldrb w8,[x0, #0x58] | `FALL_THROUGH`
<a id="insn-00c0bfc4"></a> `00c0bfc4` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00c0bfc8"></a> `00c0bfc8` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00c0bfcc"></a> `00c0bfcc` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00c0bfd0"></a> `00c0bfd0` | `48 01 00 36` | tbz w8,#0x0,0x00c0bff8 | `CONDITIONAL_JUMP`
<a id="insn-00c0bfd4"></a> `00c0bfd4` | `a3 22 40 f9` | ldr x3,[x21, #0x40] | `FALL_THROUGH`
<a id="insn-00c0bfd8"></a> `00c0bfd8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00c0bfdc"></a> `00c0bfdc` | `81 00 80 52` | mov w1,#0x4 | `FALL_THROUGH`
<a id="insn-00c0bfe0"></a> `00c0bfe0` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-00c0bfe4"></a> `00c0bfe4` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c0bfe8"></a> `00c0bfe8` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0bfec"></a> `00c0bfec` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00c0bff0"></a> `00c0bff0` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c0bff4"></a> `00c0bff4` | `9f 4b 01 14` | b 0x00c5ee70 | `CALL_TERMINATOR`
<a id="insn-00c0bff8"></a> `00c0bff8` | `7f 06 00 f1` | cmp x19,#0x1 | `FALL_THROUGH`
<a id="insn-00c0bffc"></a> `00c0bffc` | `cb 01 00 54` | b.lt 0x00c0c034 | `CONDITIONAL_JUMP`
<a id="insn-00c0c000"></a> `00c0c000` | `f6 03 1f aa` | mov x22,xzr | `FALL_THROUGH`
<a id="insn-00c0c004"></a> `00c0c004` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00c0c008"></a> `00c0c008` | `81 7a 76 b8` | ldr w1,[x20, x22, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00c0c00c"></a> `00c0c00c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00c0c010"></a> `00c0c010` | `08 35 40 f9` | ldr x8,[x8, #0x68] | `FALL_THROUGH`
<a id="insn-00c0c014"></a> `00c0c014` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0c018"></a> `00c0c018` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00c0c01c"></a> `00c0c01c` | `e0 00 00 54` | b.eq 0x00c0c038 | `CONDITIONAL_JUMP`
<a id="insn-00c0c020"></a> `00c0c020` | `d6 06 00 91` | add x22,x22,#0x1 | `FALL_THROUGH`
<a id="insn-00c0c024"></a> `00c0c024` | `7f 02 16 eb` | cmp x19,x22 | `FALL_THROUGH`
<a id="insn-00c0c028"></a> `00c0c028` | `e1 fe ff 54` | b.ne 0x00c0c004 | `CONDITIONAL_JUMP`
<a id="insn-00c0c02c"></a> `00c0c02c` | `f6 03 13 aa` | mov x22,x19 | `FALL_THROUGH`
<a id="insn-00c0c030"></a> `00c0c030` | `02 00 00 14` | b 0x00c0c038 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0c034"></a> `00c0c034` | `f6 03 1f aa` | mov x22,xzr | `FALL_THROUGH`
<a id="insn-00c0c038"></a> `00c0c038` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00c0c03c"></a> `00c0c03c` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c0c040"></a> `00c0c040` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0c044"></a> `00c0c044` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00c0c048"></a> `00c0c048` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c0c04c"></a> `00c0c04c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c0bfac`](#insn-00c0bfac) 範囲 `[['00c0bfac', '00c0bfd3']]`
  - `CONDITIONAL_JUMP` [`00c0bfd0`](#insn-00c0bfd0) → [`00c0bff8`](#insn-00c0bff8)
  - `FALL_THROUGH` [`00c0bfd0`](#insn-00c0bfd0) → [`00c0bfd4`](#insn-00c0bfd4)
- ブロック [`00c0bfd4`](#insn-00c0bfd4) 範囲 `[['00c0bfd4', '00c0bff7']]`
- ブロック [`00c0bff8`](#insn-00c0bff8) 範囲 `[['00c0bff8', '00c0bfff']]`
  - `CONDITIONAL_JUMP` [`00c0bffc`](#insn-00c0bffc) → [`00c0c034`](#insn-00c0c034)
  - `FALL_THROUGH` [`00c0bffc`](#insn-00c0bffc) → [`00c0c000`](#insn-00c0c000)
- ブロック [`00c0c000`](#insn-00c0c000) 範囲 `[['00c0c000', '00c0c003']]`
  - `FALL_THROUGH` [`00c0c000`](#insn-00c0c000) → [`00c0c004`](#insn-00c0c004)
- ブロック [`00c0c004`](#insn-00c0c004) 範囲 `[['00c0c004', '00c0c01f']]`
  - `CONDITIONAL_JUMP` [`00c0c01c`](#insn-00c0c01c) → [`00c0c038`](#insn-00c0c038)
  - `FALL_THROUGH` [`00c0c01c`](#insn-00c0c01c) → [`00c0c020`](#insn-00c0c020)
- ブロック [`00c0c020`](#insn-00c0c020) 範囲 `[['00c0c020', '00c0c02b']]`
  - `CONDITIONAL_JUMP` [`00c0c028`](#insn-00c0c028) → [`00c0c004`](#insn-00c0c004)
  - `FALL_THROUGH` [`00c0c028`](#insn-00c0c028) → [`00c0c02c`](#insn-00c0c02c)
- ブロック [`00c0c02c`](#insn-00c0c02c) 範囲 `[['00c0c02c', '00c0c033']]`
  - `UNCONDITIONAL_JUMP` [`00c0c030`](#insn-00c0c030) → [`00c0c038`](#insn-00c0c038)
- ブロック [`00c0c034`](#insn-00c0c034) 範囲 `[['00c0c034', '00c0c037']]`
  - `FALL_THROUGH` [`00c0c034`](#insn-00c0c034) → [`00c0c038`](#insn-00c0c038)
- ブロック [`00c0c038`](#insn-00c0c038) 範囲 `[['00c0c038', '00c0c04f']]`

## 命令位置別の参照

- [`00c0bfb0`](#insn-00c0bfb0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0bfb4`](#insn-00c0bfb4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0bfb8`](#insn-00c0bfb8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0bfd0`](#insn-00c0bfd0) → [`00c0bff8`](#insn-00c0bff8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0bfe4`](#insn-00c0bfe4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0bfe8`](#insn-00c0bfe8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0bfec`](#insn-00c0bfec) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0bff4`](#insn-00c0bff4) → [`00c5ee70`](../00c5e/00c5ee70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ee70` · 推定シンボル `None` · 推定型 `None`
- [`00c0bffc`](#insn-00c0bffc) → [`00c0c034`](#insn-00c0c034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0c01c`](#insn-00c0c01c) → [`00c0c038`](#insn-00c0c038) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0c028`](#insn-00c0c028) → [`00c0c004`](#insn-00c0c004) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0c030`](#insn-00c0c030) → [`00c0c038`](#insn-00c0c038) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0c03c`](#insn-00c0c03c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0c040`](#insn-00c0c040) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0c044`](#insn-00c0c044) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c0bfb0`](#insn-00c0bfb0)

~~~json
{
  "source": "00c0bfb0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0bfb4`](#insn-00c0bfb4)

~~~json
{
  "source": "00c0bfb4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0bfb8`](#insn-00c0bfb8)

~~~json
{
  "source": "00c0bfb8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0bfd0`](#insn-00c0bfd0)

~~~json
{
  "source": "00c0bfd0",
  "target": "00c0bff8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0bfe4`](#insn-00c0bfe4)

~~~json
{
  "source": "00c0bfe4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0bfe8`](#insn-00c0bfe8)

~~~json
{
  "source": "00c0bfe8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0bfec`](#insn-00c0bfec)

~~~json
{
  "source": "00c0bfec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0bff4`](#insn-00c0bff4)

~~~json
{
  "source": "00c0bff4",
  "target": "00c5ee70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0bffc`](#insn-00c0bffc)

~~~json
{
  "source": "00c0bffc",
  "target": "00c0c034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0c01c`](#insn-00c0c01c)

~~~json
{
  "source": "00c0c01c",
  "target": "00c0c038",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0c028`](#insn-00c0c028)

~~~json
{
  "source": "00c0c028",
  "target": "00c0c004",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0c030`](#insn-00c0c030)

~~~json
{
  "source": "00c0c030",
  "target": "00c0c038",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0c03c`](#insn-00c0c03c)

~~~json
{
  "source": "00c0c03c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0c040`](#insn-00c0c040)

~~~json
{
  "source": "00c0c040",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0c044`](#insn-00c0c044)

~~~json
{
  "source": "00c0c044",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

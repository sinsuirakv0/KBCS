# 00bfec0c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfb2d0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb2d0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0026.md#compare-ad8ccf6e58e565c65affb25fe1592a26)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfec0c",
  "name": "_ZNSt6__ndk113shared_futureIvED1Ev",
  "size": 84,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d6846cebb50721e03a2b9405d9d4c25285221f4f2069f4f69e0abe5dbfabf06a",
  "source_text_sha256": "d6846cebb50721e03a2b9405d9d4c25285221f4f2069f4f69e0abe5dbfabf06a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfec0c",
        "00bfec5f"
      ]
    ],
    "bytes_sha256": "aeb1f20e8d5550f4d3b936cd67b6987c68778856f704939b70104a45db733da6",
    "instruction_count": 21,
    "instruction_bytes": 84,
    "body_bytes": 84,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c58950](../00c58/00c58950.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 465 bytes

~~~c

void _ZNSt6__ndk113shared_futureIvED1Ev(undefined8 *param_1)

{
  long lVar1;
  long *plVar2;
  
  plVar2 = (long *)*param_1;
  if ((plVar2 != (long *)0x0) && (lVar1 = FUN_00c58950(0xffffffffffffffff,plVar2 + 1), lVar1 == 0))
  {
                    /* WARNING: Could not recover jumptable at 0x00bfec5c. Too many branches */
                    /* WARNING: Treating indirect jump as call */
    (**(code **)(*plVar2 + 0x10))(plVar2);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfec0c"></a> `00bfec0c` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfec10"></a> `00bfec10` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bfec14"></a> `00bfec14` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfec18"></a> `00bfec18` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfec1c"></a> `00bfec1c` | `13 00 40 f9` | ldr x19,[x0] | `FALL_THROUGH`
<a id="insn-00bfec20"></a> `00bfec20` | `b3 00 00 b4` | cbz x19,0x00bfec34 | `CONDITIONAL_JUMP`
<a id="insn-00bfec24"></a> `00bfec24` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00bfec28"></a> `00bfec28` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00bfec2c"></a> `00bfec2c` | `49 67 01 94` | bl 0x00c58950 | `UNCONDITIONAL_CALL`
<a id="insn-00bfec30"></a> `00bfec30` | `a0 00 00 b4` | cbz x0,0x00bfec44 | `CONDITIONAL_JUMP`
<a id="insn-00bfec34"></a> `00bfec34` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfec38"></a> `00bfec38` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfec3c"></a> `00bfec3c` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfec40"></a> `00bfec40` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfec44"></a> `00bfec44` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfec48"></a> `00bfec48` | `10 09 40 f9` | ldr x16,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00bfec4c"></a> `00bfec4c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfec50"></a> `00bfec50` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfec54"></a> `00bfec54` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfec58"></a> `00bfec58` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfec5c"></a> `00bfec5c` | `00 02 1f d6` | br x16 | `COMPUTED_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bfec0c`](#insn-00bfec0c) 範囲 `[['00bfec0c', '00bfec23']]`
  - `CONDITIONAL_JUMP` [`00bfec20`](#insn-00bfec20) → [`00bfec34`](#insn-00bfec34)
  - `FALL_THROUGH` [`00bfec20`](#insn-00bfec20) → [`00bfec24`](#insn-00bfec24)
- ブロック [`00bfec24`](#insn-00bfec24) 範囲 `[['00bfec24', '00bfec33']]`
  - `CONDITIONAL_JUMP` [`00bfec30`](#insn-00bfec30) → [`00bfec44`](#insn-00bfec44)
  - `FALL_THROUGH` [`00bfec30`](#insn-00bfec30) → [`00bfec34`](#insn-00bfec34)
- ブロック [`00bfec34`](#insn-00bfec34) 範囲 `[['00bfec34', '00bfec43']]`
- ブロック [`00bfec44`](#insn-00bfec44) 範囲 `[['00bfec44', '00bfec5f']]`

## 命令位置別の参照

- [`00bfec10`](#insn-00bfec10) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfec14`](#insn-00bfec14) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfec20`](#insn-00bfec20) → [`00bfec34`](#insn-00bfec34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfec2c`](#insn-00bfec2c) → [`00c58950`](../00c58/00c58950.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58950` · 推定シンボル `None` · 推定型 `None`
- [`00bfec30`](#insn-00bfec30) → [`00bfec44`](#insn-00bfec44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfec34`](#insn-00bfec34) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfec38`](#insn-00bfec38) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfec50`](#insn-00bfec50) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfec54`](#insn-00bfec54) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfec10`](#insn-00bfec10)

~~~json
{
  "source": "00bfec10",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfec14`](#insn-00bfec14)

~~~json
{
  "source": "00bfec14",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfec20`](#insn-00bfec20)

~~~json
{
  "source": "00bfec20",
  "target": "00bfec34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfec2c`](#insn-00bfec2c)

~~~json
{
  "source": "00bfec2c",
  "target": "00c58950",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfec30`](#insn-00bfec30)

~~~json
{
  "source": "00bfec30",
  "target": "00bfec44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfec34`](#insn-00bfec34)

~~~json
{
  "source": "00bfec34",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfec38`](#insn-00bfec38)

~~~json
{
  "source": "00bfec38",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfec50`](#insn-00bfec50)

~~~json
{
  "source": "00bfec50",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfec54`](#insn-00bfec54)

~~~json
{
  "source": "00bfec54",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

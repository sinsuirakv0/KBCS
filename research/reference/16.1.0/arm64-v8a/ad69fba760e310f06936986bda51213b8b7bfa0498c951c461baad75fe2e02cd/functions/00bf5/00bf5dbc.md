# 00bf5dbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bf2480`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2480.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0025.md#compare-ca37b2847d4db4d040cc230838f7caa1)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bf5dbc",
  "name": "_ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6__initEPKcm",
  "size": 160,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b793546851519a43fded1f1d571cc59599e0813f49488e940afb6c77d16d27a3",
  "source_text_sha256": "b793546851519a43fded1f1d571cc59599e0813f49488e940afb6c77d16d27a3",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bf5dbc",
        "00bf5e5b"
      ]
    ],
    "bytes_sha256": "79e9a02bfac4dd6112db0da4118d953d3d1e1278ac791443c4c79bfd843475af",
    "instruction_count": 40,
    "instruction_bytes": 160,
    "body_bytes": 160,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0043dd04](../0043d/0043dd04.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb90](../00c5c/00c5cb90.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 831 bytes

~~~c

void _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6__initEPKcm
               (ulong *param_1,void *param_2,ulong param_3)

{
  ulong uVar1;
  undefined1 *__dest;
  
  if (0xfffffffffffffff7 < param_3) {
                    /* WARNING: Subroutine does not return */
    FUN_0043dd04(param_1);
  }
  if (param_3 < 0x17) {
    __dest = (undefined1 *)((long)param_1 + 1);
    *(char *)param_1 = (char)((int)param_3 << 1);
    if (param_3 == 0) goto LAB_00bf5e3c;
  }
  else {
    uVar1 = (param_3 & 0xfffffffffffffff8) + 8;
    if ((param_3 | 7) != 0x17) {
      uVar1 = param_3 | 7;
    }
    __dest = (undefined1 *)_Znwm(uVar1 + 1);
    param_1[1] = param_3;
    param_1[2] = (ulong)__dest;
    *param_1 = uVar1 + 1 | 1;
  }
  memmove(__dest,param_2,param_3);
LAB_00bf5e3c:
  __dest[param_3] = 0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bf5dbc"></a> `00bf5dbc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bf5dc0"></a> `00bf5dc0` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bf5dc4"></a> `00bf5dc4` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bf5dc8"></a> `00bf5dc8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bf5dcc"></a> `00bf5dcc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bf5dd0"></a> `00bf5dd0` | `5f 20 00 b1` | cmn x2,#0x8 | `FALL_THROUGH`
<a id="insn-00bf5dd4"></a> `00bf5dd4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bf5dd8"></a> `00bf5dd8` | `e2 03 00 54` | b.cs 0x00bf5e54 | `CONDITIONAL_JUMP`
<a id="insn-00bf5ddc"></a> `00bf5ddc` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00bf5de0"></a> `00bf5de0` | `5f 5c 00 f1` | cmp x2,#0x17 | `FALL_THROUGH`
<a id="insn-00bf5de4"></a> `00bf5de4` | `a2 00 00 54` | b.cs 0x00bf5df8 | `CONDITIONAL_JUMP`
<a id="insn-00bf5de8"></a> `00bf5de8` | `68 7a 1f 53` | lsl w8,w19,#0x1 | `FALL_THROUGH`
<a id="insn-00bf5dec"></a> `00bf5dec` | `88 16 00 38` | strb w8,[x20], #0x1 | `FALL_THROUGH`
<a id="insn-00bf5df0"></a> `00bf5df0` | `13 02 00 b5` | cbnz x19,0x00bf5e30 | `CONDITIONAL_JUMP`
<a id="insn-00bf5df4"></a> `00bf5df4` | `12 00 00 14` | b 0x00bf5e3c | `UNCONDITIONAL_JUMP`
<a id="insn-00bf5df8"></a> `00bf5df8` | `68 f2 7d 92` | and x8,x19,#-0x8 | `FALL_THROUGH`
<a id="insn-00bf5dfc"></a> `00bf5dfc` | `69 0a 40 b2` | orr x9,x19,#0x7 | `FALL_THROUGH`
<a id="insn-00bf5e00"></a> `00bf5e00` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-00bf5e04"></a> `00bf5e04` | `08 21 00 91` | add x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bf5e08"></a> `00bf5e08` | `3f 5d 00 f1` | cmp x9,#0x17 | `FALL_THROUGH`
<a id="insn-00bf5e0c"></a> `00bf5e0c` | `08 01 89 9a` | csel x8,x8,x9,eq | `FALL_THROUGH`
<a id="insn-00bf5e10"></a> `00bf5e10` | `15 05 00 91` | add x21,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bf5e14"></a> `00bf5e14` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bf5e18"></a> `00bf5e18` | `32 9b 01 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bf5e1c"></a> `00bf5e1c` | `a8 02 40 b2` | orr x8,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00bf5e20"></a> `00bf5e20` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bf5e24"></a> `00bf5e24` | `93 82 00 a9` | stp x19,x0,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00bf5e28"></a> `00bf5e28` | `88 02 00 f9` | str x8,[x20] | `FALL_THROUGH`
<a id="insn-00bf5e2c"></a> `00bf5e2c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bf5e30"></a> `00bf5e30` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bf5e34"></a> `00bf5e34` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-00bf5e38"></a> `00bf5e38` | `56 9b 01 94` | bl 0x00c5cb90 | `UNCONDITIONAL_CALL`
<a id="insn-00bf5e3c"></a> `00bf5e3c` | `9f 6a 33 38` | strb wzr,[x20, x19, LSL ] | `FALL_THROUGH`
<a id="insn-00bf5e40"></a> `00bf5e40` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bf5e44"></a> `00bf5e44` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bf5e48"></a> `00bf5e48` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bf5e4c"></a> `00bf5e4c` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bf5e50"></a> `00bf5e50` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bf5e54"></a> `00bf5e54` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bf5e58"></a> `00bf5e58` | `ab 1f e1 97` | bl 0x0043dd04 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bf5dbc`](#insn-00bf5dbc) 範囲 `[['00bf5dbc', '00bf5ddb']]`
  - `CONDITIONAL_JUMP` [`00bf5dd8`](#insn-00bf5dd8) → [`00bf5e54`](#insn-00bf5e54)
  - `FALL_THROUGH` [`00bf5dd8`](#insn-00bf5dd8) → [`00bf5ddc`](#insn-00bf5ddc)
- ブロック [`00bf5ddc`](#insn-00bf5ddc) 範囲 `[['00bf5ddc', '00bf5de7']]`
  - `CONDITIONAL_JUMP` [`00bf5de4`](#insn-00bf5de4) → [`00bf5df8`](#insn-00bf5df8)
  - `FALL_THROUGH` [`00bf5de4`](#insn-00bf5de4) → [`00bf5de8`](#insn-00bf5de8)
- ブロック [`00bf5de8`](#insn-00bf5de8) 範囲 `[['00bf5de8', '00bf5df3']]`
  - `CONDITIONAL_JUMP` [`00bf5df0`](#insn-00bf5df0) → [`00bf5e30`](#insn-00bf5e30)
  - `FALL_THROUGH` [`00bf5df0`](#insn-00bf5df0) → [`00bf5df4`](#insn-00bf5df4)
- ブロック [`00bf5df4`](#insn-00bf5df4) 範囲 `[['00bf5df4', '00bf5df7']]`
  - `UNCONDITIONAL_JUMP` [`00bf5df4`](#insn-00bf5df4) → [`00bf5e3c`](#insn-00bf5e3c)
- ブロック [`00bf5df8`](#insn-00bf5df8) 範囲 `[['00bf5df8', '00bf5e2f']]`
  - `FALL_THROUGH` [`00bf5e2c`](#insn-00bf5e2c) → [`00bf5e30`](#insn-00bf5e30)
- ブロック [`00bf5e30`](#insn-00bf5e30) 範囲 `[['00bf5e30', '00bf5e3b']]`
  - `FALL_THROUGH` [`00bf5e38`](#insn-00bf5e38) → [`00bf5e3c`](#insn-00bf5e3c)
- ブロック [`00bf5e3c`](#insn-00bf5e3c) 範囲 `[['00bf5e3c', '00bf5e53']]`
- ブロック [`00bf5e54`](#insn-00bf5e54) 範囲 `[['00bf5e54', '00bf5e5b']]`

## 命令位置別の参照

- [`00bf5dc0`](#insn-00bf5dc0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf5dc4`](#insn-00bf5dc4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf5dc8`](#insn-00bf5dc8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf5dd8`](#insn-00bf5dd8) → [`00bf5e54`](#insn-00bf5e54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf5de4`](#insn-00bf5de4) → [`00bf5df8`](#insn-00bf5df8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf5df0`](#insn-00bf5df0) → [`00bf5e30`](#insn-00bf5e30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf5df4`](#insn-00bf5df4) → [`00bf5e3c`](#insn-00bf5e3c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf5e18`](#insn-00bf5e18) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bf5e38`](#insn-00bf5e38) → [`00c5cb90`](../00c5c/00c5cb90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb90` · 推定シンボル `None` · 推定型 `None`
- [`00bf5e40`](#insn-00bf5e40) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf5e44`](#insn-00bf5e44) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf5e48`](#insn-00bf5e48) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf5e58`](#insn-00bf5e58) → [`0043dd04`](../0043d/0043dd04.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd04` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bf5dc0`](#insn-00bf5dc0)

~~~json
{
  "source": "00bf5dc0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf5dc4`](#insn-00bf5dc4)

~~~json
{
  "source": "00bf5dc4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf5dc8`](#insn-00bf5dc8)

~~~json
{
  "source": "00bf5dc8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf5dd8`](#insn-00bf5dd8)

~~~json
{
  "source": "00bf5dd8",
  "target": "00bf5e54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf5de4`](#insn-00bf5de4)

~~~json
{
  "source": "00bf5de4",
  "target": "00bf5df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf5df0`](#insn-00bf5df0)

~~~json
{
  "source": "00bf5df0",
  "target": "00bf5e30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf5df4`](#insn-00bf5df4)

~~~json
{
  "source": "00bf5df4",
  "target": "00bf5e3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf5e18`](#insn-00bf5e18)

~~~json
{
  "source": "00bf5e18",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf5e38`](#insn-00bf5e38)

~~~json
{
  "source": "00bf5e38",
  "target": "00c5cb90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf5e40`](#insn-00bf5e40)

~~~json
{
  "source": "00bf5e40",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf5e44`](#insn-00bf5e44)

~~~json
{
  "source": "00bf5e44",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf5e48`](#insn-00bf5e48)

~~~json
{
  "source": "00bf5e48",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf5e58`](#insn-00bf5e58)

~~~json
{
  "source": "00bf5e58",
  "target": "0043dd04",
  "target_space": "ram",
  "resolution": "function"
}
~~~

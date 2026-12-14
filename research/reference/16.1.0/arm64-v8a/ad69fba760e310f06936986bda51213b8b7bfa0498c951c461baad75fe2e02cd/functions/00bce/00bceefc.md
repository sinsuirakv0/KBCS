# 00bceefc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bcb5c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb5c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0006.md#compare-6590ffba452cf1ae411de17a5adce213)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bceefc",
  "name": "_ZN8firebase13remote_config32ConfigUpdateListenerRegistrationaSEOS1_",
  "size": 120,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7d2036655aab1540fe4b40de79cc97921a3a8c6b5297b454280e51b78b559233",
  "source_text_sha256": "7d2036655aab1540fe4b40de79cc97921a3a8c6b5297b454280e51b78b559233",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bceefc",
        "00bcef73"
      ]
    ],
    "bytes_sha256": "732481cfd876ba936423b87ac43af4e0eb339eff02dacc9e505e02434ee89c80",
    "instruction_count": 30,
    "instruction_bytes": 120,
    "body_bytes": 120,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5f850](../00c5f/00c5f850.md)
- [00c5f860](../00c5f/00c5f860.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 909 bytes

~~~c

long _ZN8firebase13remote_config32ConfigUpdateListenerRegistrationaSEOS1_(long param_1,long param_2)

{
  long lVar1;
  
  if (param_1 != param_2) {
    if (*(long *)(param_2 + 8) != 0) {
      _ZN8firebase15CleanupNotifier16UnregisterObjectEPv(*(long *)(param_2 + 8) + 0x138,param_2);
    }
    if (*(long *)(param_1 + 8) != 0) {
      _ZN8firebase15CleanupNotifier16UnregisterObjectEPv(*(long *)(param_1 + 8) + 0x138,param_1);
    }
    lVar1 = *(long *)(param_2 + 8);
    *(undefined8 *)(param_1 + 0x10) = *(undefined8 *)(param_2 + 0x10);
    *(long *)(param_1 + 8) = lVar1;
    if (lVar1 != 0) {
      _ZN8firebase15CleanupNotifier14RegisterObjectEPvPFvS1_E
                (lVar1 + 0x138,param_1,
                 PTR__ZN8firebase13remote_config9CleanupFnINS0_32ConfigUpdateListenerRegistrationENS0_8internal20RemoteConfigInternalEE7CleanupEPv_00ca0970
                );
    }
  }
  return param_1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bceefc"></a> `00bceefc` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcef00"></a> `00bcef00` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcef04"></a> `00bcef04` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcef08"></a> `00bcef08` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcef0c"></a> `00bcef0c` | `1f 00 01 eb` | cmp x0,x1 | `FALL_THROUGH`
<a id="insn-00bcef10"></a> `00bcef10` | `a0 02 00 54` | b.eq 0x00bcef64 | `CONDITIONAL_JUMP`
<a id="insn-00bcef14"></a> `00bcef14` | `28 04 40 f9` | ldr x8,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00bcef18"></a> `00bcef18` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bcef1c"></a> `00bcef1c` | `88 00 00 b4` | cbz x8,0x00bcef2c | `CONDITIONAL_JUMP`
<a id="insn-00bcef20"></a> `00bcef20` | `00 e1 04 91` | add x0,x8,#0x138 | `FALL_THROUGH`
<a id="insn-00bcef24"></a> `00bcef24` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bcef28"></a> `00bcef28` | `4e 42 02 94` | bl 0x00c5f860 | `UNCONDITIONAL_CALL`
<a id="insn-00bcef2c"></a> `00bcef2c` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bcef30"></a> `00bcef30` | `88 00 00 b4` | cbz x8,0x00bcef40 | `CONDITIONAL_JUMP`
<a id="insn-00bcef34"></a> `00bcef34` | `00 e1 04 91` | add x0,x8,#0x138 | `FALL_THROUGH`
<a id="insn-00bcef38"></a> `00bcef38` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bcef3c"></a> `00bcef3c` | `49 42 02 94` | bl 0x00c5f860 | `UNCONDITIONAL_CALL`
<a id="insn-00bcef40"></a> `00bcef40` | `80 82 c0 3c` | ldur q0,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00bcef44"></a> `00bcef44` | `08 00 66 9e` | fmov x8,d0 | `FALL_THROUGH`
<a id="insn-00bcef48"></a> `00bcef48` | `60 82 80 3c` | stur q0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bcef4c"></a> `00bcef4c` | `c8 00 00 b4` | cbz x8,0x00bcef64 | `CONDITIONAL_JUMP`
<a id="insn-00bcef50"></a> `00bcef50` | `82 06 00 d0` | adrp x2,0xca0000 | `FALL_THROUGH`
<a id="insn-00bcef54"></a> `00bcef54` | `42 b8 44 f9` | ldr x2,[x2, #0x970] | `FALL_THROUGH`
<a id="insn-00bcef58"></a> `00bcef58` | `00 e1 04 91` | add x0,x8,#0x138 | `FALL_THROUGH`
<a id="insn-00bcef5c"></a> `00bcef5c` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bcef60"></a> `00bcef60` | `3c 42 02 94` | bl 0x00c5f850 | `UNCONDITIONAL_CALL`
<a id="insn-00bcef64"></a> `00bcef64` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcef68"></a> `00bcef68` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcef6c"></a> `00bcef6c` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcef70"></a> `00bcef70` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bceefc`](#insn-00bceefc) 範囲 `[['00bceefc', '00bcef13']]`
  - `CONDITIONAL_JUMP` [`00bcef10`](#insn-00bcef10) → [`00bcef64`](#insn-00bcef64)
  - `FALL_THROUGH` [`00bcef10`](#insn-00bcef10) → [`00bcef14`](#insn-00bcef14)
- ブロック [`00bcef14`](#insn-00bcef14) 範囲 `[['00bcef14', '00bcef1f']]`
  - `CONDITIONAL_JUMP` [`00bcef1c`](#insn-00bcef1c) → [`00bcef2c`](#insn-00bcef2c)
  - `FALL_THROUGH` [`00bcef1c`](#insn-00bcef1c) → [`00bcef20`](#insn-00bcef20)
- ブロック [`00bcef20`](#insn-00bcef20) 範囲 `[['00bcef20', '00bcef2b']]`
  - `FALL_THROUGH` [`00bcef28`](#insn-00bcef28) → [`00bcef2c`](#insn-00bcef2c)
- ブロック [`00bcef2c`](#insn-00bcef2c) 範囲 `[['00bcef2c', '00bcef33']]`
  - `CONDITIONAL_JUMP` [`00bcef30`](#insn-00bcef30) → [`00bcef40`](#insn-00bcef40)
  - `FALL_THROUGH` [`00bcef30`](#insn-00bcef30) → [`00bcef34`](#insn-00bcef34)
- ブロック [`00bcef34`](#insn-00bcef34) 範囲 `[['00bcef34', '00bcef3f']]`
  - `FALL_THROUGH` [`00bcef3c`](#insn-00bcef3c) → [`00bcef40`](#insn-00bcef40)
- ブロック [`00bcef40`](#insn-00bcef40) 範囲 `[['00bcef40', '00bcef4f']]`
  - `CONDITIONAL_JUMP` [`00bcef4c`](#insn-00bcef4c) → [`00bcef64`](#insn-00bcef64)
  - `FALL_THROUGH` [`00bcef4c`](#insn-00bcef4c) → [`00bcef50`](#insn-00bcef50)
- ブロック [`00bcef50`](#insn-00bcef50) 範囲 `[['00bcef50', '00bcef63']]`
  - `FALL_THROUGH` [`00bcef60`](#insn-00bcef60) → [`00bcef64`](#insn-00bcef64)
- ブロック [`00bcef64`](#insn-00bcef64) 範囲 `[['00bcef64', '00bcef73']]`

## 命令位置別の参照

- [`00bceefc`](#insn-00bceefc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcef00`](#insn-00bcef00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcef10`](#insn-00bcef10) → [`00bcef64`](#insn-00bcef64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcef1c`](#insn-00bcef1c) → [`00bcef2c`](#insn-00bcef2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcef28`](#insn-00bcef28) → [`00c5f860`](../00c5f/00c5f860.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f860` · 推定シンボル `None` · 推定型 `None`
- [`00bcef30`](#insn-00bcef30) → [`00bcef40`](#insn-00bcef40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcef3c`](#insn-00bcef3c) → [`00c5f860`](../00c5f/00c5f860.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f860` · 推定シンボル `None` · 推定型 `None`
- [`00bcef4c`](#insn-00bcef4c) → [`00bcef64`](#insn-00bcef64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcef54`](#insn-00bcef54) → `00ca0970`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcef54`](#insn-00bcef54) → [`00bcefb0`](00bcefb0.md) · `PARAM` · `ANALYSIS` · 関数 `00bcefb0` · 推定シンボル `_ZN8firebase13remote_config9CleanupFnINS0_32ConfigUpdateListenerRegistrationENS0_8internal20RemoteConfigInternalEE7CleanupEPv` · 推定型 `None`
- [`00bcef60`](#insn-00bcef60) → [`00c5f850`](../00c5f/00c5f850.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f850` · 推定シンボル `None` · 推定型 `None`
- [`00bcef64`](#insn-00bcef64) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bceefc`](#insn-00bceefc)

~~~json
{
  "source": "00bceefc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcef00`](#insn-00bcef00)

~~~json
{
  "source": "00bcef00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcef10`](#insn-00bcef10)

~~~json
{
  "source": "00bcef10",
  "target": "00bcef64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcef1c`](#insn-00bcef1c)

~~~json
{
  "source": "00bcef1c",
  "target": "00bcef2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcef28`](#insn-00bcef28)

~~~json
{
  "source": "00bcef28",
  "target": "00c5f860",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcef30`](#insn-00bcef30)

~~~json
{
  "source": "00bcef30",
  "target": "00bcef40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcef3c`](#insn-00bcef3c)

~~~json
{
  "source": "00bcef3c",
  "target": "00c5f860",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcef4c`](#insn-00bcef4c)

~~~json
{
  "source": "00bcef4c",
  "target": "00bcef64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcef54`](#insn-00bcef54)

~~~json
{
  "source": "00bcef54",
  "target": "00ca0970",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0970",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcef54`](#insn-00bcef54)

~~~json
{
  "source": "00bcef54",
  "target": "00bcefb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcef60`](#insn-00bcef60)

~~~json
{
  "source": "00bcef60",
  "target": "00c5f850",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcef64`](#insn-00bcef64)

~~~json
{
  "source": "00bcef64",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

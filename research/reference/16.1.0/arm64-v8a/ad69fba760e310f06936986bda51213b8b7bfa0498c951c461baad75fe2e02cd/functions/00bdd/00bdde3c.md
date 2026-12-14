# 00bdde3c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bda500`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda500.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0077.md#compare-38a39b43d0bc59042e31fd7cd1b3d204)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdde3c",
  "name": "_ZN8firebase4auth10CredentialD2Ev",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b690091cd993efd6dd9ef78a067642791920942299857e2007f2a66d80b1b12f",
  "source_text_sha256": "b690091cd993efd6dd9ef78a067642791920942299857e2007f2a66d80b1b12f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdde3c",
        "00bddeab"
      ]
    ],
    "bytes_sha256": "2c2e91a1ec41f2131b17c1a515bd8da610f0f4be15ba359aafc9031c8262cb4c",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00c5f640](../00c5f/00c5f640.md)
- [00c62a50](../00c62/00c62a50.md)

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5fc50](../00c5f/00c5fc50.md)
- [00c5fcd0](../00c5f/00c5fcd0.md)
- [00c5feb0](../00c5f/00c5feb0.md)

## 関連文字列（未確認候補）

~~~text
"app != nullptr"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 482 bytes

~~~c

void _ZN8firebase4auth10CredentialD2Ev(long *param_1)

{
  long lVar1;
  long *plVar2;
  
  if (*param_1 != 0) {
    lVar1 = _ZN8firebase10app_common9GetAnyAppEv();
    if (lVar1 == 0) {
      _ZN8firebase9LogAssertEPKcz("app != nullptr");
    }
    plVar2 = (long *)_ZNK8firebase3App9GetJNIEnvEv(lVar1);
    (**(code **)(*plVar2 + 0xb0))(plVar2,*param_1);
    *param_1 = 0;
  }
  if ((*(byte *)(param_1 + 2) & 1) == 0) {
    return;
  }
  _ZdlPv((void *)param_1[4]);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdde3c"></a> `00bdde3c` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdde40"></a> `00bdde40` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdde44"></a> `00bdde44` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdde48"></a> `00bdde48` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdde4c"></a> `00bdde4c` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdde50"></a> `00bdde50` | `c8 01 00 b4` | cbz x8,0x00bdde88 | `CONDITIONAL_JUMP`
<a id="insn-00bdde54"></a> `00bdde54` | `17 08 02 94` | bl 0x00c5feb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdde58"></a> `00bdde58` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdde5c"></a> `00bdde5c` | `80 00 00 b5` | cbnz x0,0x00bdde6c | `CONDITIONAL_JUMP`
<a id="insn-00bdde60"></a> `00bdde60` | `a0 b6 ff d0` | adrp x0,0x2b3000 | `FALL_THROUGH`
<a id="insn-00bdde64"></a> `00bdde64` | `00 30 0b 91` | add x0,x0,#0x2cc | `FALL_THROUGH`
<a id="insn-00bdde68"></a> `00bdde68` | `7a 07 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bdde6c"></a> `00bdde6c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdde70"></a> `00bdde70` | `98 07 02 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdde74"></a> `00bdde74` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdde78"></a> `00bdde78` | `61 02 40 f9` | ldr x1,[x19] | `FALL_THROUGH`
<a id="insn-00bdde7c"></a> `00bdde7c` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00bdde80"></a> `00bdde80` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdde84"></a> `00bdde84` | `7f 02 00 f9` | str xzr,[x19] | `FALL_THROUGH`
<a id="insn-00bdde88"></a> `00bdde88` | `68 42 40 39` | ldrb w8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bdde8c"></a> `00bdde8c` | `88 00 00 37` | tbnz w8,#0x0,0x00bdde9c | `CONDITIONAL_JUMP`
<a id="insn-00bdde90"></a> `00bdde90` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdde94"></a> `00bdde94` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdde98"></a> `00bdde98` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bdde9c"></a> `00bdde9c` | `60 12 40 f9` | ldr x0,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00bddea0"></a> `00bddea0` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bddea4"></a> `00bddea4` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bddea8"></a> `00bddea8` | `16 fb 01 14` | b 0x00c5cb00 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdde3c`](#insn-00bdde3c) 範囲 `[['00bdde3c', '00bdde53']]`
  - `CONDITIONAL_JUMP` [`00bdde50`](#insn-00bdde50) → [`00bdde88`](#insn-00bdde88)
  - `FALL_THROUGH` [`00bdde50`](#insn-00bdde50) → [`00bdde54`](#insn-00bdde54)
- ブロック [`00bdde54`](#insn-00bdde54) 範囲 `[['00bdde54', '00bdde5f']]`
  - `CONDITIONAL_JUMP` [`00bdde5c`](#insn-00bdde5c) → [`00bdde6c`](#insn-00bdde6c)
  - `FALL_THROUGH` [`00bdde5c`](#insn-00bdde5c) → [`00bdde60`](#insn-00bdde60)
- ブロック [`00bdde60`](#insn-00bdde60) 範囲 `[['00bdde60', '00bdde6b']]`
  - `FALL_THROUGH` [`00bdde68`](#insn-00bdde68) → [`00bdde6c`](#insn-00bdde6c)
- ブロック [`00bdde6c`](#insn-00bdde6c) 範囲 `[['00bdde6c', '00bdde87']]`
  - `FALL_THROUGH` [`00bdde84`](#insn-00bdde84) → [`00bdde88`](#insn-00bdde88)
- ブロック [`00bdde88`](#insn-00bdde88) 範囲 `[['00bdde88', '00bdde8f']]`
  - `CONDITIONAL_JUMP` [`00bdde8c`](#insn-00bdde8c) → [`00bdde9c`](#insn-00bdde9c)
  - `FALL_THROUGH` [`00bdde8c`](#insn-00bdde8c) → [`00bdde90`](#insn-00bdde90)
- ブロック [`00bdde90`](#insn-00bdde90) 範囲 `[['00bdde90', '00bdde9b']]`
- ブロック [`00bdde9c`](#insn-00bdde9c) 範囲 `[['00bdde9c', '00bddeab']]`

## 命令位置別の参照

- [`00bdde3c`](#insn-00bdde3c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdde40`](#insn-00bdde40) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdde50`](#insn-00bdde50) → [`00bdde88`](#insn-00bdde88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdde54`](#insn-00bdde54) → [`00c5feb0`](../00c5f/00c5feb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5feb0` · 推定シンボル `None` · 推定型 `None`
- [`00bdde5c`](#insn-00bdde5c) → [`00bdde6c`](#insn-00bdde6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdde64`](#insn-00bdde64) → `002b32cc`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdde68`](#insn-00bdde68) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bdde70`](#insn-00bdde70) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00bdde8c`](#insn-00bdde8c) → [`00bdde9c`](#insn-00bdde9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdde90`](#insn-00bdde90) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bddea0`](#insn-00bddea0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bddea8`](#insn-00bddea8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdde3c`](#insn-00bdde3c)

~~~json
{
  "source": "00bdde3c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdde40`](#insn-00bdde40)

~~~json
{
  "source": "00bdde40",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdde50`](#insn-00bdde50)

~~~json
{
  "source": "00bdde50",
  "target": "00bdde88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdde54`](#insn-00bdde54)

~~~json
{
  "source": "00bdde54",
  "target": "00c5feb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdde5c`](#insn-00bdde5c)

~~~json
{
  "source": "00bdde5c",
  "target": "00bdde6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdde64`](#insn-00bdde64)

~~~json
{
  "source": "00bdde64",
  "target": "002b32cc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b32cc",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "61707020213d206e756c6c70747200",
  "capture_start": "002b32cc",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdde68`](#insn-00bdde68)

~~~json
{
  "source": "00bdde68",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdde70`](#insn-00bdde70)

~~~json
{
  "source": "00bdde70",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdde8c`](#insn-00bdde8c)

~~~json
{
  "source": "00bdde8c",
  "target": "00bdde9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdde90`](#insn-00bdde90)

~~~json
{
  "source": "00bdde90",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bddea0`](#insn-00bddea0)

~~~json
{
  "source": "00bddea0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bddea8`](#insn-00bddea8)

~~~json
{
  "source": "00bddea8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~

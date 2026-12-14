# 00bdf5bc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bdbc80`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbc80.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0077.md#compare-4aef619acb739b03d09c01ee8552717e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdf5bc",
  "name": "_ZN8firebase4auth17PhoneAuthProvider8ListenerC2Ev",
  "size": 148,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ba612bb52db274f5e3da14a195d9a3f6267f239d856e45e881a592191190f54f",
  "source_text_sha256": "ba612bb52db274f5e3da14a195d9a3f6267f239d856e45e881a592191190f54f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdf5bc",
        "00bdf64f"
      ]
    ],
    "bytes_sha256": "efe6bcc0e79f8d4194c597b247e035c7e38f647bbaa3c861035a736e7f43d698",
    "instruction_count": 37,
    "instruction_bytes": 148,
    "body_bytes": 148,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0058bc94](../0058b/0058bc94.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5fc50](../00c5f/00c5fc50.md)
- [00c5fcd0](../00c5f/00c5fcd0.md)
- [00c5feb0](../00c5f/00c5feb0.md)

## 関連文字列（未確認候補）

~~~text
"app != nullptr"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 672 bytes

~~~c

void _ZN8firebase4auth17PhoneAuthProvider8ListenerC2Ev(long *param_1)

{
  undefined8 *puVar1;
  long lVar2;
  long *plVar3;
  undefined8 uVar4;
  
  *param_1 = (long)(PTR__ZTVN8firebase4auth17PhoneAuthProvider8ListenerE_00ca0a90 + 0x10);
  puVar1 = (undefined8 *)_Znwm(8);
  *puVar1 = 0;
  param_1[1] = (long)puVar1;
  lVar2 = _ZN8firebase10app_common9GetAnyAppEv();
  if (lVar2 == 0) {
    _ZN8firebase9LogAssertEPKcz("app != nullptr");
  }
  plVar3 = (long *)_ZNK8firebase3App9GetJNIEnvEv(lVar2);
  uVar4 = FUN_0058bc94(plVar3,DAT_01156e60,DAT_01156e70,param_1);
  uVar4 = (**(code **)(*plVar3 + 0xa8))(plVar3,uVar4);
  *(undefined8 *)param_1[1] = uVar4;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdf5bc"></a> `00bdf5bc` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdf5c0"></a> `00bdf5c0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdf5c4"></a> `00bdf5c4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdf5c8"></a> `00bdf5c8` | `08 06 00 b0` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bdf5cc"></a> `00bdf5cc` | `08 49 45 f9` | ldr x8,[x8, #0xa90] | `FALL_THROUGH`
<a id="insn-00bdf5d0"></a> `00bdf5d0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdf5d4"></a> `00bdf5d4` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bdf5d8"></a> `00bdf5d8` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdf5dc"></a> `00bdf5dc` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-00bdf5e0"></a> `00bdf5e0` | `40 f5 01 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdf5e4"></a> `00bdf5e4` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-00bdf5e8"></a> `00bdf5e8` | `60 06 00 f9` | str x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bdf5ec"></a> `00bdf5ec` | `31 02 02 94` | bl 0x00c5feb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdf5f0"></a> `00bdf5f0` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdf5f4"></a> `00bdf5f4` | `80 00 00 b5` | cbnz x0,0x00bdf604 | `CONDITIONAL_JUMP`
<a id="insn-00bdf5f8"></a> `00bdf5f8` | `a0 b6 ff 90` | adrp x0,0x2b3000 | `FALL_THROUGH`
<a id="insn-00bdf5fc"></a> `00bdf5fc` | `00 30 0b 91` | add x0,x0,#0x2cc | `FALL_THROUGH`
<a id="insn-00bdf600"></a> `00bdf600` | `94 01 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bdf604"></a> `00bdf604` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdf608"></a> `00bdf608` | `b2 01 02 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdf60c"></a> `00bdf60c` | `a8 2b 00 f0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdf610"></a> `00bdf610` | `a9 2b 00 f0` | adrp x9,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdf614"></a> `00bdf614` | `01 31 47 f9` | ldr x1,[x8, #0xe60] | `FALL_THROUGH`
<a id="insn-00bdf618"></a> `00bdf618` | `22 39 47 f9` | ldr x2,[x9, #0xe70] | `FALL_THROUGH`
<a id="insn-00bdf61c"></a> `00bdf61c` | `e3 03 13 aa` | mov x3,x19 | `FALL_THROUGH`
<a id="insn-00bdf620"></a> `00bdf620` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdf624"></a> `00bdf624` | `9c b1 e6 97` | bl 0x0058bc94 | `UNCONDITIONAL_CALL`
<a id="insn-00bdf628"></a> `00bdf628` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdf62c"></a> `00bdf62c` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bdf630"></a> `00bdf630` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdf634"></a> `00bdf634` | `08 55 40 f9` | ldr x8,[x8, #0xa8] | `FALL_THROUGH`
<a id="insn-00bdf638"></a> `00bdf638` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdf63c"></a> `00bdf63c` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bdf640"></a> `00bdf640` | `00 01 00 f9` | str x0,[x8] | `FALL_THROUGH`
<a id="insn-00bdf644"></a> `00bdf644` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdf648"></a> `00bdf648` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdf64c"></a> `00bdf64c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdf5bc`](#insn-00bdf5bc) 範囲 `[['00bdf5bc', '00bdf5f7']]`
  - `CONDITIONAL_JUMP` [`00bdf5f4`](#insn-00bdf5f4) → [`00bdf604`](#insn-00bdf604)
  - `FALL_THROUGH` [`00bdf5f4`](#insn-00bdf5f4) → [`00bdf5f8`](#insn-00bdf5f8)
- ブロック [`00bdf5f8`](#insn-00bdf5f8) 範囲 `[['00bdf5f8', '00bdf603']]`
  - `FALL_THROUGH` [`00bdf600`](#insn-00bdf600) → [`00bdf604`](#insn-00bdf604)
- ブロック [`00bdf604`](#insn-00bdf604) 範囲 `[['00bdf604', '00bdf64f']]`

## 命令位置別の参照

- [`00bdf5bc`](#insn-00bdf5bc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf5c0`](#insn-00bdf5c0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf5cc`](#insn-00bdf5cc) → `00ca0a90`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bdf5d8`](#insn-00bdf5d8) → `00c97590`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[64]`
- [`00bdf5e0`](#insn-00bdf5e0) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bdf5ec`](#insn-00bdf5ec) → [`00c5feb0`](../00c5f/00c5feb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5feb0` · 推定シンボル `None` · 推定型 `None`
- [`00bdf5f4`](#insn-00bdf5f4) → [`00bdf604`](#insn-00bdf604) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf5fc`](#insn-00bdf5fc) → `002b32cc`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdf600`](#insn-00bdf600) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bdf608`](#insn-00bdf608) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00bdf614`](#insn-00bdf614) → `01156e60`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdf618`](#insn-00bdf618) → `01156e70`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdf624`](#insn-00bdf624) → [`0058bc94`](../0058b/0058bc94.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0058bc94` · 推定シンボル `None` · 推定型 `None`
- [`00bdf644`](#insn-00bdf644) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdf5bc`](#insn-00bdf5bc)

~~~json
{
  "source": "00bdf5bc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf5c0`](#insn-00bdf5c0)

~~~json
{
  "source": "00bdf5c0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf5cc`](#insn-00bdf5cc)

~~~json
{
  "source": "00bdf5cc",
  "target": "00ca0a90",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0a90",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bdf5d8`](#insn-00bdf5d8)

~~~json
{
  "source": "00bdf5d8",
  "target": "00c97590",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c97580",
  "offset": 16,
  "size": 64,
  "datatype": "undefined1[64]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00bdf5e0`](#insn-00bdf5e0)

~~~json
{
  "source": "00bdf5e0",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdf5ec`](#insn-00bdf5ec)

~~~json
{
  "source": "00bdf5ec",
  "target": "00c5feb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdf5f4`](#insn-00bdf5f4)

~~~json
{
  "source": "00bdf5f4",
  "target": "00bdf604",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf5fc`](#insn-00bdf5fc)

~~~json
{
  "source": "00bdf5fc",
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
- 参照命令 [`00bdf600`](#insn-00bdf600)

~~~json
{
  "source": "00bdf600",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdf608`](#insn-00bdf608)

~~~json
{
  "source": "00bdf608",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdf614`](#insn-00bdf614)

~~~json
{
  "source": "00bdf614",
  "target": "01156e60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e60",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdf618`](#insn-00bdf618)

~~~json
{
  "source": "00bdf618",
  "target": "01156e70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e70",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdf624`](#insn-00bdf624)

~~~json
{
  "source": "00bdf624",
  "target": "0058bc94",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdf644`](#insn-00bdf644)

~~~json
{
  "source": "00bdf644",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

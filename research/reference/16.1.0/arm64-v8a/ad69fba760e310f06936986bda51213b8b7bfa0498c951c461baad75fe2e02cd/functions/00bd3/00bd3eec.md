# 00bd3eec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd05b0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd05b0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0006.md#compare-b000f8881da5e51e3090cf8a32c426e0)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd3eec",
  "name": "_ZNK8firebase4auth4Auth13language_codeEv",
  "size": 136,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "78fb6a7c6035c1e8263985cd9414642385e17c451df792acffd6f1e154c17912",
  "source_text_sha256": "78fb6a7c6035c1e8263985cd9414642385e17c451df792acffd6f1e154c17912",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd3eec",
        "00bd3f73"
      ]
    ],
    "bytes_sha256": "3feaad13f678274d0c8f43c28f009858e315e99bcd3f8bdeecaf56cb30dbbebb",
    "instruction_count": 34,
    "instruction_bytes": 136,
    "body_bytes": 136,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00499dd4](../00499/00499dd4.md)
- [00c5fbb0](../00c5f/00c5fbb0.md)
- [00c5fcd0](../00c5f/00c5fcd0.md)
- [00c5ffe0](../00c5f/00c5ffe0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 634 bytes

~~~c

void _ZNK8firebase4auth4Auth13language_codeEv(undefined8 *param_1,long *param_2)

{
  undefined8 uVar1;
  long lVar2;
  ulong uVar3;
  
  if ((undefined8 *)*param_2 != (undefined8 *)0x0) {
    uVar1 = _ZNK8firebase3App9GetJNIEnvEv(*(undefined8 *)*param_2);
    lVar2 = FUN_00499dd4(uVar1,*(undefined8 *)(*param_2 + 0x1f8),DAT_011568f8);
    uVar3 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(uVar1);
    if (((uVar3 & 1) == 0) && (lVar2 != 0)) {
      _ZN8firebase4util17JniStringToStringEP7_JNIEnvP8_jobject(param_1,uVar1,lVar2);
      return;
    }
  }
  *param_1 = 0;
  param_1[1] = 0;
  param_1[2] = 0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd3eec"></a> `00bd3eec` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bd3ef0"></a> `00bd3ef0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd3ef4"></a> `00bd3ef4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bd3ef8"></a> `00bd3ef8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bd3efc"></a> `00bd3efc` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00bd3f00"></a> `00bd3f00` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bd3f04"></a> `00bd3f04` | `c9 02 00 b4` | cbz x9,0x00bd3f5c | `CONDITIONAL_JUMP`
<a id="insn-00bd3f08"></a> `00bd3f08` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bd3f0c"></a> `00bd3f0c` | `20 01 40 f9` | ldr x0,[x9] | `FALL_THROUGH`
<a id="insn-00bd3f10"></a> `00bd3f10` | `70 2f 02 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd3f14"></a> `00bd3f14` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bd3f18"></a> `00bd3f18` | `09 2c 00 f0` | adrp x9,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd3f1c"></a> `00bd3f1c` | `22 7d 44 f9` | ldr x2,[x9, #0x8f8] | `FALL_THROUGH`
<a id="insn-00bd3f20"></a> `00bd3f20` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bd3f24"></a> `00bd3f24` | `01 fd 40 f9` | ldr x1,[x8, #0x1f8] | `FALL_THROUGH`
<a id="insn-00bd3f28"></a> `00bd3f28` | `ab 17 e3 97` | bl 0x00499dd4 | `UNCONDITIONAL_CALL`
<a id="insn-00bd3f2c"></a> `00bd3f2c` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bd3f30"></a> `00bd3f30` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bd3f34"></a> `00bd3f34` | `1f 2f 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd3f38"></a> `00bd3f38` | `20 01 00 37` | tbnz w0,#0x0,0x00bd3f5c | `CONDITIONAL_JUMP`
<a id="insn-00bd3f3c"></a> `00bd3f3c` | `15 01 00 b4` | cbz x21,0x00bd3f5c | `CONDITIONAL_JUMP`
<a id="insn-00bd3f40"></a> `00bd3f40` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00bd3f44"></a> `00bd3f44` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bd3f48"></a> `00bd3f48` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bd3f4c"></a> `00bd3f4c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd3f50"></a> `00bd3f50` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bd3f54"></a> `00bd3f54` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bd3f58"></a> `00bd3f58` | `22 30 02 14` | b 0x00c5ffe0 | `CALL_TERMINATOR`
<a id="insn-00bd3f5c"></a> `00bd3f5c` | `7f 7e 00 a9` | stp xzr,xzr,[x19] | `FALL_THROUGH`
<a id="insn-00bd3f60"></a> `00bd3f60` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bd3f64"></a> `00bd3f64` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bd3f68"></a> `00bd3f68` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd3f6c"></a> `00bd3f6c` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bd3f70"></a> `00bd3f70` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd3eec`](#insn-00bd3eec) 範囲 `[['00bd3eec', '00bd3f07']]`
  - `CONDITIONAL_JUMP` [`00bd3f04`](#insn-00bd3f04) → [`00bd3f5c`](#insn-00bd3f5c)
  - `FALL_THROUGH` [`00bd3f04`](#insn-00bd3f04) → [`00bd3f08`](#insn-00bd3f08)
- ブロック [`00bd3f08`](#insn-00bd3f08) 範囲 `[['00bd3f08', '00bd3f3b']]`
  - `CONDITIONAL_JUMP` [`00bd3f38`](#insn-00bd3f38) → [`00bd3f5c`](#insn-00bd3f5c)
  - `FALL_THROUGH` [`00bd3f38`](#insn-00bd3f38) → [`00bd3f3c`](#insn-00bd3f3c)
- ブロック [`00bd3f3c`](#insn-00bd3f3c) 範囲 `[['00bd3f3c', '00bd3f3f']]`
  - `CONDITIONAL_JUMP` [`00bd3f3c`](#insn-00bd3f3c) → [`00bd3f5c`](#insn-00bd3f5c)
  - `FALL_THROUGH` [`00bd3f3c`](#insn-00bd3f3c) → [`00bd3f40`](#insn-00bd3f40)
- ブロック [`00bd3f40`](#insn-00bd3f40) 範囲 `[['00bd3f40', '00bd3f5b']]`
- ブロック [`00bd3f5c`](#insn-00bd3f5c) 範囲 `[['00bd3f5c', '00bd3f73']]`

## 命令位置別の参照

- [`00bd3eec`](#insn-00bd3eec) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3ef0`](#insn-00bd3ef0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3ef4`](#insn-00bd3ef4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3f04`](#insn-00bd3f04) → [`00bd3f5c`](#insn-00bd3f5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3f10`](#insn-00bd3f10) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00bd3f1c`](#insn-00bd3f1c) → `011568f8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd3f28`](#insn-00bd3f28) → [`00499dd4`](../00499/00499dd4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00499dd4` · 推定シンボル `None` · 推定型 `None`
- [`00bd3f34`](#insn-00bd3f34) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bd3f38`](#insn-00bd3f38) → [`00bd3f5c`](#insn-00bd3f5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3f3c`](#insn-00bd3f3c) → [`00bd3f5c`](#insn-00bd3f5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3f48`](#insn-00bd3f48) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3f4c`](#insn-00bd3f4c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3f58`](#insn-00bd3f58) → [`00c5ffe0`](../00c5f/00c5ffe0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ffe0` · 推定シンボル `None` · 推定型 `None`
- [`00bd3f64`](#insn-00bd3f64) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3f68`](#insn-00bd3f68) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd3eec`](#insn-00bd3eec)

~~~json
{
  "source": "00bd3eec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3ef0`](#insn-00bd3ef0)

~~~json
{
  "source": "00bd3ef0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3ef4`](#insn-00bd3ef4)

~~~json
{
  "source": "00bd3ef4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3f04`](#insn-00bd3f04)

~~~json
{
  "source": "00bd3f04",
  "target": "00bd3f5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3f10`](#insn-00bd3f10)

~~~json
{
  "source": "00bd3f10",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd3f1c`](#insn-00bd3f1c)

~~~json
{
  "source": "00bd3f1c",
  "target": "011568f8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011568f8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd3f28`](#insn-00bd3f28)

~~~json
{
  "source": "00bd3f28",
  "target": "00499dd4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd3f34`](#insn-00bd3f34)

~~~json
{
  "source": "00bd3f34",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd3f38`](#insn-00bd3f38)

~~~json
{
  "source": "00bd3f38",
  "target": "00bd3f5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3f3c`](#insn-00bd3f3c)

~~~json
{
  "source": "00bd3f3c",
  "target": "00bd3f5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3f48`](#insn-00bd3f48)

~~~json
{
  "source": "00bd3f48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3f4c`](#insn-00bd3f4c)

~~~json
{
  "source": "00bd3f4c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3f58`](#insn-00bd3f58)

~~~json
{
  "source": "00bd3f58",
  "target": "00c5ffe0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd3f64`](#insn-00bd3f64)

~~~json
{
  "source": "00bd3f64",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3f68`](#insn-00bd3f68)

~~~json
{
  "source": "00bd3f68",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00bcc2fc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bc89c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc89c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0024.md#compare-103033ca688bd68eff42783973faf078)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcc2fc",
  "name": "_ZN8firebase13remote_config8internal20RemoteConfigInternal27SetConfigSettingsLastResultEv",
  "size": 104,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b509adceb04e801a2259b2ea2aad117916a3877dc396015d8ec3e22dd025ebf7",
  "source_text_sha256": "b509adceb04e801a2259b2ea2aad117916a3877dc396015d8ec3e22dd025ebf7",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcc2fc",
        "00bcc363"
      ]
    ],
    "bytes_sha256": "2242fbb0cef042bf4b1bbf1868380f1349bfafcc32acbe61494adef3b01ddd7a",
    "instruction_count": 26,
    "instruction_bytes": 104,
    "body_bytes": 104,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c62420](../00c62/00c62420.md)

## 呼び出し先

- [00c5f650](../00c5f/00c5f650.md)
- [00c5f660](../00c5f/00c5f660.md)
- [00c5f8c0](../00c5f/00c5f8c0.md)
- [00c5f9a0](../00c5f/00c5f9a0.md)
- [00c5fa60](../00c5f/00c5fa60.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 499 bytes

~~~c

void _ZN8firebase13remote_config8internal20RemoteConfigInternal27SetConfigSettingsLastResultEv
               (long param_1,long param_2)

{
  long lVar1;
  
  _ZN8firebase5Mutex7AcquireEv(param_2 + 0x10);
  lVar1 = *(long *)(param_2 + 0x58);
  _ZN8firebase5Mutex7ReleaseEv(param_2 + 0x10);
  _ZN8firebase5MutexC1ENS0_4ModeE(param_1,0);
  *(undefined8 *)(param_1 + 0x28) = 0;
  _ZN8firebase12FutureHandleC2Ev(param_1 + 0x30);
  _ZN8firebase10FutureBaseaSERKS0_(param_1,lVar1 + 0x140);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcc2fc"></a> `00bcc2fc` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bcc300"></a> `00bcc300` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcc304"></a> `00bcc304` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcc308"></a> `00bcc308` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcc30c"></a> `00bcc30c` | `15 40 00 91` | add x21,x0,#0x10 | `FALL_THROUGH`
<a id="insn-00bcc310"></a> `00bcc310` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bcc314"></a> `00bcc314` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcc318"></a> `00bcc318` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bcc31c"></a> `00bcc31c` | `cd 4c 02 94` | bl 0x00c5f650 | `UNCONDITIONAL_CALL`
<a id="insn-00bcc320"></a> `00bcc320` | `96 2e 40 f9` | ldr x22,[x20, #0x58] | `FALL_THROUGH`
<a id="insn-00bcc324"></a> `00bcc324` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcc328"></a> `00bcc328` | `ce 4c 02 94` | bl 0x00c5f660 | `UNCONDITIONAL_CALL`
<a id="insn-00bcc32c"></a> `00bcc32c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcc330"></a> `00bcc330` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bcc334"></a> `00bcc334` | `63 4d 02 94` | bl 0x00c5f8c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcc338"></a> `00bcc338` | `74 c2 00 91` | add x20,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00bcc33c"></a> `00bcc33c` | `7f 16 00 f9` | str xzr,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bcc340"></a> `00bcc340` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcc344"></a> `00bcc344` | `c7 4d 02 94` | bl 0x00c5fa60 | `UNCONDITIONAL_CALL`
<a id="insn-00bcc348"></a> `00bcc348` | `c1 02 05 91` | add x1,x22,#0x140 | `FALL_THROUGH`
<a id="insn-00bcc34c"></a> `00bcc34c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcc350"></a> `00bcc350` | `94 4d 02 94` | bl 0x00c5f9a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcc354"></a> `00bcc354` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcc358"></a> `00bcc358` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcc35c"></a> `00bcc35c` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bcc360"></a> `00bcc360` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcc2fc`](#insn-00bcc2fc) 範囲 `[['00bcc2fc', '00bcc363']]`

## 命令位置別の参照

- [`00bcc2fc`](#insn-00bcc2fc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcc300`](#insn-00bcc300) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcc304`](#insn-00bcc304) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcc31c`](#insn-00bcc31c) → [`00c5f650`](../00c5f/00c5f650.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f650` · 推定シンボル `None` · 推定型 `None`
- [`00bcc328`](#insn-00bcc328) → [`00c5f660`](../00c5f/00c5f660.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f660` · 推定シンボル `None` · 推定型 `None`
- [`00bcc334`](#insn-00bcc334) → [`00c5f8c0`](../00c5f/00c5f8c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8c0` · 推定シンボル `None` · 推定型 `None`
- [`00bcc344`](#insn-00bcc344) → [`00c5fa60`](../00c5f/00c5fa60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa60` · 推定シンボル `None` · 推定型 `None`
- [`00bcc350`](#insn-00bcc350) → [`00c5f9a0`](../00c5f/00c5f9a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f9a0` · 推定シンボル `None` · 推定型 `None`
- [`00bcc354`](#insn-00bcc354) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcc358`](#insn-00bcc358) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcc2fc`](#insn-00bcc2fc)

~~~json
{
  "source": "00bcc2fc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcc300`](#insn-00bcc300)

~~~json
{
  "source": "00bcc300",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcc304`](#insn-00bcc304)

~~~json
{
  "source": "00bcc304",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcc31c`](#insn-00bcc31c)

~~~json
{
  "source": "00bcc31c",
  "target": "00c5f650",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcc328`](#insn-00bcc328)

~~~json
{
  "source": "00bcc328",
  "target": "00c5f660",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcc334`](#insn-00bcc334)

~~~json
{
  "source": "00bcc334",
  "target": "00c5f8c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcc344`](#insn-00bcc344)

~~~json
{
  "source": "00bcc344",
  "target": "00c5fa60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcc350`](#insn-00bcc350)

~~~json
{
  "source": "00bcc350",
  "target": "00c5f9a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcc354`](#insn-00bcc354)

~~~json
{
  "source": "00bcc354",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcc358`](#insn-00bcc358)

~~~json
{
  "source": "00bcc358",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

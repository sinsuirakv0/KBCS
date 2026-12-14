# 00bca8ec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bc6fb0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6fb0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0024.md#compare-42b9fb84f50c127762c978581df650d1)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bca8ec",
  "name": "_ZN8firebase13remote_config8internal20RemoteConfigInternal18ActivateLastResultEv",
  "size": 104,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "6e344734bd97b37daeaaabce6598ba0f4fc043500a1a6287122af6c0924fce8b",
  "source_text_sha256": "6e344734bd97b37daeaaabce6598ba0f4fc043500a1a6287122af6c0924fce8b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bca8ec",
        "00bca953"
      ]
    ],
    "bytes_sha256": "92b0634c9cf89b61fac26fb008ba27da7ff79fe6d0d00b03ea615a9b76d9323b",
    "instruction_count": 26,
    "instruction_bytes": 104,
    "body_bytes": 104,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c623c0](../00c62/00c623c0.md)

## 呼び出し先

- [00c5f650](../00c5f/00c5f650.md)
- [00c5f660](../00c5f/00c5f660.md)
- [00c5f8c0](../00c5f/00c5f8c0.md)
- [00c5f9a0](../00c5f/00c5f9a0.md)
- [00c5fa60](../00c5f/00c5fa60.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 489 bytes

~~~c

void _ZN8firebase13remote_config8internal20RemoteConfigInternal18ActivateLastResultEv
               (long param_1,long param_2)

{
  long lVar1;
  
  _ZN8firebase5Mutex7AcquireEv(param_2 + 0x10);
  lVar1 = *(long *)(param_2 + 0x58);
  _ZN8firebase5Mutex7ReleaseEv(param_2 + 0x10);
  _ZN8firebase5MutexC1ENS0_4ModeE(param_1,0);
  *(undefined8 *)(param_1 + 0x28) = 0;
  _ZN8firebase12FutureHandleC2Ev(param_1 + 0x30);
  _ZN8firebase10FutureBaseaSERKS0_(param_1,lVar1 + 0x80);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bca8ec"></a> `00bca8ec` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bca8f0"></a> `00bca8f0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bca8f4"></a> `00bca8f4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bca8f8"></a> `00bca8f8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bca8fc"></a> `00bca8fc` | `15 40 00 91` | add x21,x0,#0x10 | `FALL_THROUGH`
<a id="insn-00bca900"></a> `00bca900` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bca904"></a> `00bca904` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bca908"></a> `00bca908` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bca90c"></a> `00bca90c` | `51 53 02 94` | bl 0x00c5f650 | `UNCONDITIONAL_CALL`
<a id="insn-00bca910"></a> `00bca910` | `96 2e 40 f9` | ldr x22,[x20, #0x58] | `FALL_THROUGH`
<a id="insn-00bca914"></a> `00bca914` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bca918"></a> `00bca918` | `52 53 02 94` | bl 0x00c5f660 | `UNCONDITIONAL_CALL`
<a id="insn-00bca91c"></a> `00bca91c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bca920"></a> `00bca920` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bca924"></a> `00bca924` | `e7 53 02 94` | bl 0x00c5f8c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bca928"></a> `00bca928` | `74 c2 00 91` | add x20,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00bca92c"></a> `00bca92c` | `7f 16 00 f9` | str xzr,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bca930"></a> `00bca930` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca934"></a> `00bca934` | `4b 54 02 94` | bl 0x00c5fa60 | `UNCONDITIONAL_CALL`
<a id="insn-00bca938"></a> `00bca938` | `c1 02 02 91` | add x1,x22,#0x80 | `FALL_THROUGH`
<a id="insn-00bca93c"></a> `00bca93c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bca940"></a> `00bca940` | `18 54 02 94` | bl 0x00c5f9a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bca944"></a> `00bca944` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bca948"></a> `00bca948` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bca94c"></a> `00bca94c` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bca950"></a> `00bca950` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bca8ec`](#insn-00bca8ec) 範囲 `[['00bca8ec', '00bca953']]`

## 命令位置別の参照

- [`00bca8ec`](#insn-00bca8ec) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca8f0`](#insn-00bca8f0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca8f4`](#insn-00bca8f4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca90c`](#insn-00bca90c) → [`00c5f650`](../00c5f/00c5f650.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f650` · 推定シンボル `None` · 推定型 `None`
- [`00bca918`](#insn-00bca918) → [`00c5f660`](../00c5f/00c5f660.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f660` · 推定シンボル `None` · 推定型 `None`
- [`00bca924`](#insn-00bca924) → [`00c5f8c0`](../00c5f/00c5f8c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8c0` · 推定シンボル `None` · 推定型 `None`
- [`00bca934`](#insn-00bca934) → [`00c5fa60`](../00c5f/00c5fa60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa60` · 推定シンボル `None` · 推定型 `None`
- [`00bca940`](#insn-00bca940) → [`00c5f9a0`](../00c5f/00c5f9a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f9a0` · 推定シンボル `None` · 推定型 `None`
- [`00bca944`](#insn-00bca944) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca948`](#insn-00bca948) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bca8ec`](#insn-00bca8ec)

~~~json
{
  "source": "00bca8ec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca8f0`](#insn-00bca8f0)

~~~json
{
  "source": "00bca8f0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca8f4`](#insn-00bca8f4)

~~~json
{
  "source": "00bca8f4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca90c`](#insn-00bca90c)

~~~json
{
  "source": "00bca90c",
  "target": "00c5f650",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca918`](#insn-00bca918)

~~~json
{
  "source": "00bca918",
  "target": "00c5f660",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca924`](#insn-00bca924)

~~~json
{
  "source": "00bca924",
  "target": "00c5f8c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca934`](#insn-00bca934)

~~~json
{
  "source": "00bca934",
  "target": "00c5fa60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca940`](#insn-00bca940)

~~~json
{
  "source": "00bca940",
  "target": "00c5f9a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca944`](#insn-00bca944)

~~~json
{
  "source": "00bca944",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca948`](#insn-00bca948)

~~~json
{
  "source": "00bca948",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

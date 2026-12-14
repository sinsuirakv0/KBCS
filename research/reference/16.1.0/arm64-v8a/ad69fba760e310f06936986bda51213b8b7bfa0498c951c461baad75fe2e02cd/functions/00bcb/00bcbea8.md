# 00bcbea8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bc856c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc856c.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0024.md#compare-0b07f3b42ea5835edf5124bc21ff21e9)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcbea8",
  "name": "_ZN8firebase13remote_config8internal20RemoteConfigInternal21SetDefaultsLastResultEv",
  "size": 104,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4b1704ed43b16d38dffcd43ddc81573c3c705cd44ba0ad5f50f02c9877745000",
  "source_text_sha256": "4b1704ed43b16d38dffcd43ddc81573c3c705cd44ba0ad5f50f02c9877745000",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcbea8",
        "00bcbf0f"
      ]
    ],
    "bytes_sha256": "393e476652765b638c84d8251762177f6ec2db0536c776be1ebe1ec1928f68b0",
    "instruction_count": 26,
    "instruction_bytes": 104,
    "body_bytes": 104,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c623d0](../00c62/00c623d0.md)

## 呼び出し先

- [00c5f650](../00c5f/00c5f650.md)
- [00c5f660](../00c5f/00c5f660.md)
- [00c5f8c0](../00c5f/00c5f8c0.md)
- [00c5f9a0](../00c5f/00c5f9a0.md)
- [00c5fa60](../00c5f/00c5fa60.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 493 bytes

~~~c

void _ZN8firebase13remote_config8internal20RemoteConfigInternal21SetDefaultsLastResultEv
               (long param_1,long param_2)

{
  long lVar1;
  
  _ZN8firebase5Mutex7AcquireEv(param_2 + 0x10);
  lVar1 = *(long *)(param_2 + 0x58);
  _ZN8firebase5Mutex7ReleaseEv(param_2 + 0x10);
  _ZN8firebase5MutexC1ENS0_4ModeE(param_1,0);
  *(undefined8 *)(param_1 + 0x28) = 0;
  _ZN8firebase12FutureHandleC2Ev(param_1 + 0x30);
  _ZN8firebase10FutureBaseaSERKS0_(param_1,lVar1 + 0x100);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcbea8"></a> `00bcbea8` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bcbeac"></a> `00bcbeac` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcbeb0"></a> `00bcbeb0` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcbeb4"></a> `00bcbeb4` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcbeb8"></a> `00bcbeb8` | `15 40 00 91` | add x21,x0,#0x10 | `FALL_THROUGH`
<a id="insn-00bcbebc"></a> `00bcbebc` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bcbec0"></a> `00bcbec0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcbec4"></a> `00bcbec4` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bcbec8"></a> `00bcbec8` | `e2 4d 02 94` | bl 0x00c5f650 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbecc"></a> `00bcbecc` | `96 2e 40 f9` | ldr x22,[x20, #0x58] | `FALL_THROUGH`
<a id="insn-00bcbed0"></a> `00bcbed0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcbed4"></a> `00bcbed4` | `e3 4d 02 94` | bl 0x00c5f660 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbed8"></a> `00bcbed8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcbedc"></a> `00bcbedc` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bcbee0"></a> `00bcbee0` | `78 4e 02 94` | bl 0x00c5f8c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbee4"></a> `00bcbee4` | `74 c2 00 91` | add x20,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00bcbee8"></a> `00bcbee8` | `7f 16 00 f9` | str xzr,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bcbeec"></a> `00bcbeec` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcbef0"></a> `00bcbef0` | `dc 4e 02 94` | bl 0x00c5fa60 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbef4"></a> `00bcbef4` | `c1 02 04 91` | add x1,x22,#0x100 | `FALL_THROUGH`
<a id="insn-00bcbef8"></a> `00bcbef8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcbefc"></a> `00bcbefc` | `a9 4e 02 94` | bl 0x00c5f9a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbf00"></a> `00bcbf00` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcbf04"></a> `00bcbf04` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcbf08"></a> `00bcbf08` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bcbf0c"></a> `00bcbf0c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcbea8`](#insn-00bcbea8) 範囲 `[['00bcbea8', '00bcbf0f']]`

## 命令位置別の参照

- [`00bcbea8`](#insn-00bcbea8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbeac`](#insn-00bcbeac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbeb0`](#insn-00bcbeb0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbec8`](#insn-00bcbec8) → [`00c5f650`](../00c5f/00c5f650.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f650` · 推定シンボル `None` · 推定型 `None`
- [`00bcbed4`](#insn-00bcbed4) → [`00c5f660`](../00c5f/00c5f660.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f660` · 推定シンボル `None` · 推定型 `None`
- [`00bcbee0`](#insn-00bcbee0) → [`00c5f8c0`](../00c5f/00c5f8c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8c0` · 推定シンボル `None` · 推定型 `None`
- [`00bcbef0`](#insn-00bcbef0) → [`00c5fa60`](../00c5f/00c5fa60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa60` · 推定シンボル `None` · 推定型 `None`
- [`00bcbefc`](#insn-00bcbefc) → [`00c5f9a0`](../00c5f/00c5f9a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f9a0` · 推定シンボル `None` · 推定型 `None`
- [`00bcbf00`](#insn-00bcbf00) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbf04`](#insn-00bcbf04) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcbea8`](#insn-00bcbea8)

~~~json
{
  "source": "00bcbea8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbeac`](#insn-00bcbeac)

~~~json
{
  "source": "00bcbeac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbeb0`](#insn-00bcbeb0)

~~~json
{
  "source": "00bcbeb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbec8`](#insn-00bcbec8)

~~~json
{
  "source": "00bcbec8",
  "target": "00c5f650",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbed4`](#insn-00bcbed4)

~~~json
{
  "source": "00bcbed4",
  "target": "00c5f660",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbee0`](#insn-00bcbee0)

~~~json
{
  "source": "00bcbee0",
  "target": "00c5f8c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbef0`](#insn-00bcbef0)

~~~json
{
  "source": "00bcbef0",
  "target": "00c5fa60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbefc`](#insn-00bcbefc)

~~~json
{
  "source": "00bcbefc",
  "target": "00c5f9a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbf00`](#insn-00bcbf00)

~~~json
{
  "source": "00bcbf00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbf04`](#insn-00bcbf04)

~~~json
{
  "source": "00bcbf04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

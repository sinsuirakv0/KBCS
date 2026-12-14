# 00bbbcec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb83b0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb83b0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0024.md#compare-e838398d482672ac265fc3dd4c9b6360)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbbcec",
  "name": "_ZN8firebase9messaging20PollableListenerImpl22OnRegistrationReceivedEPKc",
  "size": 80,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "193975e241a0dcb90e5aa1f9d114efe75ff38b5f0d7f87fae1e8515d04dec39d",
  "source_text_sha256": "193975e241a0dcb90e5aa1f9d114efe75ff38b5f0d7f87fae1e8515d04dec39d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbbcec",
        "00bbbd3b"
      ]
    ],
    "bytes_sha256": "c5ea4041f800bdf88df75aa8c3501117e0b437dba19c6b03efa1b34920cab317",
    "instruction_count": 20,
    "instruction_bytes": 80,
    "body_bytes": 80,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c61fa0](../00c61/00c61fa0.md)

## 呼び出し先

- [00c5cc30](../00c5c/00c5cc30.md)
- [00c5f650](../00c5f/00c5f650.md)
- [00c5f660](../00c5f/00c5f660.md)
- [00c5fd00](../00c5f/00c5fd00.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 385 bytes

~~~c

void _ZN8firebase9messaging20PollableListenerImpl22OnRegistrationReceivedEPKc
               (long param_1,char *param_2)

{
  size_t sVar1;
  
  _ZN8firebase5Mutex7AcquireEv();
  sVar1 = strlen(param_2);
  _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
            (param_1 + 0x40,param_2,sVar1);
  _ZN8firebase5Mutex7ReleaseEv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbbcec"></a> `00bbbcec` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bbbcf0"></a> `00bbbcf0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbbcf4"></a> `00bbbcf4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbbcf8"></a> `00bbbcf8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bbbcfc"></a> `00bbbcfc` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bbbd00"></a> `00bbbd00` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbbd04"></a> `00bbbd04` | `53 8e 02 94` | bl 0x00c5f650 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbd08"></a> `00bbbd08` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbbd0c"></a> `00bbbd0c` | `75 02 01 91` | add x21,x19,#0x40 | `FALL_THROUGH`
<a id="insn-00bbbd10"></a> `00bbbd10` | `c8 83 02 94` | bl 0x00c5cc30 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbd14"></a> `00bbbd14` | `e2 03 00 aa` | mov x2,x0 | `FALL_THROUGH`
<a id="insn-00bbbd18"></a> `00bbbd18` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bbbd1c"></a> `00bbbd1c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bbbd20"></a> `00bbbd20` | `f8 8f 02 94` | bl 0x00c5fd00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbd24"></a> `00bbbd24` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbbd28"></a> `00bbbd28` | `4e 8e 02 94` | bl 0x00c5f660 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbd2c"></a> `00bbbd2c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbbd30"></a> `00bbbd30` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbbd34"></a> `00bbbd34` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bbbd38"></a> `00bbbd38` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbbcec`](#insn-00bbbcec) 範囲 `[['00bbbcec', '00bbbd3b']]`

## 命令位置別の参照

- [`00bbbcec`](#insn-00bbbcec) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbcf0`](#insn-00bbbcf0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbcf4`](#insn-00bbbcf4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbd04`](#insn-00bbbd04) → [`00c5f650`](../00c5f/00c5f650.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f650` · 推定シンボル `None` · 推定型 `None`
- [`00bbbd10`](#insn-00bbbd10) → [`00c5cc30`](../00c5c/00c5cc30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc30` · 推定シンボル `None` · 推定型 `None`
- [`00bbbd20`](#insn-00bbbd20) → [`00c5fd00`](../00c5f/00c5fd00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fd00` · 推定シンボル `None` · 推定型 `None`
- [`00bbbd28`](#insn-00bbbd28) → [`00c5f660`](../00c5f/00c5f660.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f660` · 推定シンボル `None` · 推定型 `None`
- [`00bbbd2c`](#insn-00bbbd2c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbd30`](#insn-00bbbd30) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbbcec`](#insn-00bbbcec)

~~~json
{
  "source": "00bbbcec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbcf0`](#insn-00bbbcf0)

~~~json
{
  "source": "00bbbcf0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbcf4`](#insn-00bbbcf4)

~~~json
{
  "source": "00bbbcf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbd04`](#insn-00bbbd04)

~~~json
{
  "source": "00bbbd04",
  "target": "00c5f650",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbd10`](#insn-00bbbd10)

~~~json
{
  "source": "00bbbd10",
  "target": "00c5cc30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbd20`](#insn-00bbbd20)

~~~json
{
  "source": "00bbbd20",
  "target": "00c5fd00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbd28`](#insn-00bbbd28)

~~~json
{
  "source": "00bbbd28",
  "target": "00c5f660",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbd2c`](#insn-00bbbd2c)

~~~json
{
  "source": "00bbbd2c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbd30`](#insn-00bbbd30)

~~~json
{
  "source": "00bbbd30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

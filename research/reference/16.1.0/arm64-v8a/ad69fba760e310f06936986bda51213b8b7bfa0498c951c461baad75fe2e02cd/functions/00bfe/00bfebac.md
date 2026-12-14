# 00bfebac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfb270`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb270.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0026.md#compare-f3c26058565d4b55f24de968b8661de7)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfebac",
  "name": "_ZNSt6__ndk17promiseIvE28set_exception_at_thread_exitESt13exception_ptr",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d7ba55cbb250ce06c66b851458937ef6676812e030547379c8026a8edbd171d7",
  "source_text_sha256": "d7ba55cbb250ce06c66b851458937ef6676812e030547379c8026a8edbd171d7",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfebac",
        "00bfebf7"
      ]
    ],
    "bytes_sha256": "4d7ef531e19548a30321a5fc5339a7dee77f5d88379d863bcd9765c50cc6bce2",
    "instruction_count": 19,
    "instruction_bytes": 76,
    "body_bytes": 76,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0045cc74](../0045c/0045cc74.md)
- [00c5cf40](../00c5c/00c5cf40.md)
- [00c5d100](../00c5d/00c5d100.md)
- [00c62e90](../00c62/00c62e90.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 473 bytes

~~~c

void _ZNSt6__ndk17promiseIvE28set_exception_at_thread_exitESt13exception_ptr(long *param_1)

{
  long lVar1;
  undefined1 auStack_8 [8];
  
  lVar1 = *param_1;
  if (lVar1 != 0) {
    _ZNSt13exception_ptrC1ERKS_(auStack_8);
    _ZNSt6__ndk117__assoc_sub_state28set_exception_at_thread_exitESt13exception_ptr(lVar1,auStack_8)
    ;
    _ZNSt13exception_ptrD1Ev(auStack_8);
    return;
  }
                    /* WARNING: Subroutine does not return */
  FUN_0045cc74(3);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfebac"></a> `00bfebac` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfebb0"></a> `00bfebb0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bfebb4"></a> `00bfebb4` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfebb8"></a> `00bfebb8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfebbc"></a> `00bfebbc` | `13 00 40 f9` | ldr x19,[x0] | `FALL_THROUGH`
<a id="insn-00bfebc0"></a> `00bfebc0` | `93 01 00 b4` | cbz x19,0x00bfebf0 | `CONDITIONAL_JUMP`
<a id="insn-00bfebc4"></a> `00bfebc4` | `a0 63 00 91` | add x0,x29,#0x18 | `FALL_THROUGH`
<a id="insn-00bfebc8"></a> `00bfebc8` | `4e 79 01 94` | bl 0x00c5d100 | `UNCONDITIONAL_CALL`
<a id="insn-00bfebcc"></a> `00bfebcc` | `a1 63 00 91` | add x1,x29,#0x18 | `FALL_THROUGH`
<a id="insn-00bfebd0"></a> `00bfebd0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfebd4"></a> `00bfebd4` | `af 90 01 94` | bl 0x00c62e90 | `UNCONDITIONAL_CALL`
<a id="insn-00bfebd8"></a> `00bfebd8` | `a0 63 00 91` | add x0,x29,#0x18 | `FALL_THROUGH`
<a id="insn-00bfebdc"></a> `00bfebdc` | `d9 78 01 94` | bl 0x00c5cf40 | `UNCONDITIONAL_CALL`
<a id="insn-00bfebe0"></a> `00bfebe0` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfebe4"></a> `00bfebe4` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfebe8"></a> `00bfebe8` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfebec"></a> `00bfebec` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfebf0"></a> `00bfebf0` | `60 00 80 52` | mov w0,#0x3 | `FALL_THROUGH`
<a id="insn-00bfebf4"></a> `00bfebf4` | `20 78 e1 97` | bl 0x0045cc74 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfebac`](#insn-00bfebac) 範囲 `[['00bfebac', '00bfebc3']]`
  - `CONDITIONAL_JUMP` [`00bfebc0`](#insn-00bfebc0) → [`00bfebf0`](#insn-00bfebf0)
  - `FALL_THROUGH` [`00bfebc0`](#insn-00bfebc0) → [`00bfebc4`](#insn-00bfebc4)
- ブロック [`00bfebc4`](#insn-00bfebc4) 範囲 `[['00bfebc4', '00bfebef']]`
- ブロック [`00bfebf0`](#insn-00bfebf0) 範囲 `[['00bfebf0', '00bfebf7']]`

## 命令位置別の参照

- [`00bfebb0`](#insn-00bfebb0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfebb4`](#insn-00bfebb4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfebc0`](#insn-00bfebc0) → [`00bfebf0`](#insn-00bfebf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfebc8`](#insn-00bfebc8) → [`00c5d100`](../00c5d/00c5d100.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d100` · 推定シンボル `None` · 推定型 `None`
- [`00bfebd4`](#insn-00bfebd4) → [`00c62e90`](../00c62/00c62e90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62e90` · 推定シンボル `None` · 推定型 `None`
- [`00bfebdc`](#insn-00bfebdc) → [`00c5cf40`](../00c5c/00c5cf40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cf40` · 推定シンボル `None` · 推定型 `None`
- [`00bfebe0`](#insn-00bfebe0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfebe4`](#insn-00bfebe4) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfebf4`](#insn-00bfebf4) → [`0045cc74`](../0045c/0045cc74.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0045cc74` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfebb0`](#insn-00bfebb0)

~~~json
{
  "source": "00bfebb0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfebb4`](#insn-00bfebb4)

~~~json
{
  "source": "00bfebb4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfebc0`](#insn-00bfebc0)

~~~json
{
  "source": "00bfebc0",
  "target": "00bfebf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfebc8`](#insn-00bfebc8)

~~~json
{
  "source": "00bfebc8",
  "target": "00c5d100",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfebd4`](#insn-00bfebd4)

~~~json
{
  "source": "00bfebd4",
  "target": "00c62e90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfebdc`](#insn-00bfebdc)

~~~json
{
  "source": "00bfebdc",
  "target": "00c5cf40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfebe0`](#insn-00bfebe0)

~~~json
{
  "source": "00bfebe0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfebe4`](#insn-00bfebe4)

~~~json
{
  "source": "00bfebe4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfebf4`](#insn-00bfebf4)

~~~json
{
  "source": "00bfebf4",
  "target": "0045cc74",
  "target_space": "ram",
  "resolution": "function"
}
~~~

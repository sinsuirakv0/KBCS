# 00c2cafc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c291c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c291c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0027.md#compare-0b625a138a38d2565a78c049b8da2fb8)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c2cafc",
  "name": "_ZNKSt6__ndk112ctype_bynameIwE10do_tolowerEPwPKw",
  "size": 92,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "91519abd88150c858810367f484ed418a703607f1e992d12fbc23a98ada2eeb1",
  "source_text_sha256": "91519abd88150c858810367f484ed418a703607f1e992d12fbc23a98ada2eeb1",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c2cafc",
        "00c2cb57"
      ]
    ],
    "bytes_sha256": "d9b7ef84b68af734b2e6808c6642dea505305510ce1ca8311520c18551df3e29",
    "instruction_count": 23,
    "instruction_bytes": 92,
    "body_bytes": 92,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c63720](../00c63/00c63720.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 567 bytes

~~~c

wint_t * _ZNKSt6__ndk112ctype_bynameIwE10do_tolowerEPwPKw
                   (long param_1,wint_t *param_2,wint_t *param_3)

{
  wint_t *pwVar1;
  wint_t wVar2;
  
  pwVar1 = param_2;
  for (; param_2 != param_3; param_2 = param_2 + 1) {
                    /* try { // try from 00c2cb28 to 00d2cb2b has its CatchHandler @ 00c2d77c */
    wVar2 = towlower_l(*param_2,*(__locale_t *)(param_1 + 0x10));
    *param_2 = wVar2;
    pwVar1 = param_3;
  }
                    /* try { // try from 00c2cb40 to 00d2cb43 has its CatchHandler @ 00c2d778 */
  return pwVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c2cafc"></a> `00c2cafc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c2cb00"></a> `00c2cb00` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00c2cb04"></a> `00c2cb04` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c2cb08"></a> `00c2cb08` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c2cb0c"></a> `00c2cb0c` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00c2cb10"></a> `00c2cb10` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00c2cb14"></a> `00c2cb14` | `3f 00 02 eb` | cmp x1,x2 | `FALL_THROUGH`
<a id="insn-00c2cb18"></a> `00c2cb18` | `40 01 00 54` | b.eq 0x00c2cb40 | `CONDITIONAL_JUMP`
<a id="insn-00c2cb1c"></a> `00c2cb1c` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-00c2cb20"></a> `00c2cb20` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00c2cb24"></a> `00c2cb24` | `60 02 40 b9` | ldr w0,[x19] | `FALL_THROUGH`
<a id="insn-00c2cb28"></a> `00c2cb28` | `a1 0a 40 f9` | ldr x1,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-00c2cb2c"></a> `00c2cb2c` | `fd da 00 94` | bl 0x00c63720 | `UNCONDITIONAL_CALL`
<a id="insn-00c2cb30"></a> `00c2cb30` | `60 46 00 b8` | str w0,[x19], #0x4 | `FALL_THROUGH`
<a id="insn-00c2cb34"></a> `00c2cb34` | `7f 02 14 eb` | cmp x19,x20 | `FALL_THROUGH`
<a id="insn-00c2cb38"></a> `00c2cb38` | `61 ff ff 54` | b.ne 0x00c2cb24 | `CONDITIONAL_JUMP`
<a id="insn-00c2cb3c"></a> `00c2cb3c` | `f3 03 14 aa` | mov x19,x20 | `FALL_THROUGH`
<a id="insn-00c2cb40"></a> `00c2cb40` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c2cb44"></a> `00c2cb44` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c2cb48"></a> `00c2cb48` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c2cb4c"></a> `00c2cb4c` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00c2cb50"></a> `00c2cb50` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c2cb54"></a> `00c2cb54` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c2cafc`](#insn-00c2cafc) 範囲 `[['00c2cafc', '00c2cb0b']]`
  - `FALL_THROUGH` [`00c2cb08`](#insn-00c2cb08) → [`00c2cb0c`](#insn-00c2cb0c)
- ブロック [`00c2cb0c`](#insn-00c2cb0c) 範囲 `[['00c2cb0c', '00c2cb1b']]`
  - `CONDITIONAL_JUMP` [`00c2cb18`](#insn-00c2cb18) → [`00c2cb40`](#insn-00c2cb40)
  - `FALL_THROUGH` [`00c2cb18`](#insn-00c2cb18) → [`00c2cb1c`](#insn-00c2cb1c)
- ブロック [`00c2cb1c`](#insn-00c2cb1c) 範囲 `[['00c2cb1c', '00c2cb23']]`
  - `FALL_THROUGH` [`00c2cb20`](#insn-00c2cb20) → [`00c2cb24`](#insn-00c2cb24)
- ブロック [`00c2cb24`](#insn-00c2cb24) 範囲 `[['00c2cb24', '00c2cb27']]`
  - `FALL_THROUGH` [`00c2cb24`](#insn-00c2cb24) → [`00c2cb28`](#insn-00c2cb28)
- ブロック [`00c2cb28`](#insn-00c2cb28) 範囲 `[['00c2cb28', '00c2cb3b']]`
  - `CONDITIONAL_JUMP` [`00c2cb38`](#insn-00c2cb38) → [`00c2cb24`](#insn-00c2cb24)
  - `FALL_THROUGH` [`00c2cb38`](#insn-00c2cb38) → [`00c2cb3c`](#insn-00c2cb3c)
- ブロック [`00c2cb3c`](#insn-00c2cb3c) 範囲 `[['00c2cb3c', '00c2cb3f']]`
  - `FALL_THROUGH` [`00c2cb3c`](#insn-00c2cb3c) → [`00c2cb40`](#insn-00c2cb40)
- ブロック [`00c2cb40`](#insn-00c2cb40) 範囲 `[['00c2cb40', '00c2cb57']]`

## 命令位置別の参照

- [`00c2cb00`](#insn-00c2cb00) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cb04`](#insn-00c2cb04) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cb08`](#insn-00c2cb08) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cb18`](#insn-00c2cb18) → [`00c2cb40`](#insn-00c2cb40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cb2c`](#insn-00c2cb2c) → [`00c63720`](../00c63/00c63720.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c63720` · 推定シンボル `None` · 推定型 `None`
- [`00c2cb38`](#insn-00c2cb38) → [`00c2cb24`](#insn-00c2cb24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cb44`](#insn-00c2cb44) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cb48`](#insn-00c2cb48) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cb4c`](#insn-00c2cb4c) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c2cb00`](#insn-00c2cb00)

~~~json
{
  "source": "00c2cb00",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cb04`](#insn-00c2cb04)

~~~json
{
  "source": "00c2cb04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cb08`](#insn-00c2cb08)

~~~json
{
  "source": "00c2cb08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cb18`](#insn-00c2cb18)

~~~json
{
  "source": "00c2cb18",
  "target": "00c2cb40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cb2c`](#insn-00c2cb2c)

~~~json
{
  "source": "00c2cb2c",
  "target": "00c63720",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2cb38`](#insn-00c2cb38)

~~~json
{
  "source": "00c2cb38",
  "target": "00c2cb24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cb44`](#insn-00c2cb44)

~~~json
{
  "source": "00c2cb44",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cb48`](#insn-00c2cb48)

~~~json
{
  "source": "00c2cb48",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cb4c`](#insn-00c2cb4c)

~~~json
{
  "source": "00c2cb4c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00bfe1fc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfa8c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa8c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-5b6474070136d205454320cdd4f58e6b)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfe1fc",
  "name": "_ZNSt6__ndk112future_errorC2ENS_10error_codeE",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f4c5a1db21df2ba73eff5c6204f0927aa4359c493075a7c59a20aa6ebccc7315",
  "source_text_sha256": "f4c5a1db21df2ba73eff5c6204f0927aa4359c493075a7c59a20aa6ebccc7315",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfe1fc",
        "00bfe26b"
      ]
    ],
    "bytes_sha256": "287a466177d74d6119771c9ecfa881bfc91620bfc8247936decee6d0d3a43a04",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5cf70](../00c5c/00c5cf70.md)

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c62be0](../00c62/00c62be0.md)
- [00c62d90](../00c62/00c62d90.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 597 bytes

~~~c

void _ZNSt6__ndk112future_errorC2ENS_10error_codeE(long *param_1,long param_2,long param_3)

{
  byte local_48 [16];
  void *local_38;
  long local_30;
  long lStack_28;
  
  local_30 = param_2;
  lStack_28 = param_3;
  _ZNKSt6__ndk110error_code7messageEv(local_48,&local_30);
  _ZNSt11logic_errorC2ERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
            (param_1,local_48);
  if ((local_48[0] & 1) != 0) {
    _ZdlPv(local_38);
  }
  *param_1 = (long)(PTR__ZTVNSt6__ndk112future_errorE_00c9fcb0 + 0x10);
  param_1[3] = lStack_28;
  param_1[2] = local_30;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfe1fc"></a> `00bfe1fc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfe200"></a> `00bfe200` | `ff 43 01 d1` | sub sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bfe204"></a> `00bfe204` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfe208"></a> `00bfe208` | `f3 23 00 f9` | str x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfe20c"></a> `00bfe20c` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfe210"></a> `00bfe210` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfe214"></a> `00bfe214` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfe218"></a> `00bfe218` | `a0 43 00 d1` | sub x0,x29,#0x10 | `FALL_THROUGH`
<a id="insn-00bfe21c"></a> `00bfe21c` | `a1 0b 3f a9` | stp x1,x2,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00bfe220"></a> `00bfe220` | `dc 92 01 94` | bl 0x00c62d90 | `UNCONDITIONAL_CALL`
<a id="insn-00bfe224"></a> `00bfe224` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfe228"></a> `00bfe228` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfe22c"></a> `00bfe22c` | `6d 92 01 94` | bl 0x00c62be0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfe230"></a> `00bfe230` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfe234"></a> `00bfe234` | `68 00 00 36` | tbz w8,#0x0,0x00bfe240 | `CONDITIONAL_JUMP`
<a id="insn-00bfe238"></a> `00bfe238` | `e0 0f 40 f9` | ldr x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bfe23c"></a> `00bfe23c` | `31 7a 01 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bfe240"></a> `00bfe240` | `08 05 00 b0` | adrp x8,0xc9f000 | `FALL_THROUGH`
<a id="insn-00bfe244"></a> `00bfe244` | `08 59 46 f9` | ldr x8,[x8, #0xcb0] | `FALL_THROUGH`
<a id="insn-00bfe248"></a> `00bfe248` | `a0 03 df 3c` | ldur q0,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00bfe24c"></a> `00bfe24c` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bfe250"></a> `00bfe250` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfe254"></a> `00bfe254` | `60 06 80 3d` | str q0,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bfe258"></a> `00bfe258` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfe25c"></a> `00bfe25c` | `f3 23 40 f9` | ldr x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfe260"></a> `00bfe260` | `ff 43 01 91` | add sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bfe264"></a> `00bfe264` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfe268"></a> `00bfe268` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfe1fc`](#insn-00bfe1fc) 範囲 `[['00bfe1fc', '00bfe237']]`
  - `CONDITIONAL_JUMP` [`00bfe234`](#insn-00bfe234) → [`00bfe240`](#insn-00bfe240)
  - `FALL_THROUGH` [`00bfe234`](#insn-00bfe234) → [`00bfe238`](#insn-00bfe238)
- ブロック [`00bfe238`](#insn-00bfe238) 範囲 `[['00bfe238', '00bfe23f']]`
  - `FALL_THROUGH` [`00bfe23c`](#insn-00bfe23c) → [`00bfe240`](#insn-00bfe240)
- ブロック [`00bfe240`](#insn-00bfe240) 範囲 `[['00bfe240', '00bfe26b']]`

## 命令位置別の参照

- [`00bfe204`](#insn-00bfe204) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe208`](#insn-00bfe208) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe21c`](#insn-00bfe21c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe220`](#insn-00bfe220) → [`00c62d90`](../00c62/00c62d90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62d90` · 推定シンボル `None` · 推定型 `None`
- [`00bfe22c`](#insn-00bfe22c) → [`00c62be0`](../00c62/00c62be0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62be0` · 推定シンボル `None` · 推定型 `None`
- [`00bfe230`](#insn-00bfe230) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe234`](#insn-00bfe234) → [`00bfe240`](#insn-00bfe240) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe238`](#insn-00bfe238) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe23c`](#insn-00bfe23c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bfe244`](#insn-00bfe244) → `00c9fcb0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfe248`](#insn-00bfe248) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe250`](#insn-00bfe250) → `00c97ce8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[40]`
- [`00bfe258`](#insn-00bfe258) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe25c`](#insn-00bfe25c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfe204`](#insn-00bfe204)

~~~json
{
  "source": "00bfe204",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe208`](#insn-00bfe208)

~~~json
{
  "source": "00bfe208",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe21c`](#insn-00bfe21c)

~~~json
{
  "source": "00bfe21c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe220`](#insn-00bfe220)

~~~json
{
  "source": "00bfe220",
  "target": "00c62d90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfe22c`](#insn-00bfe22c)

~~~json
{
  "source": "00bfe22c",
  "target": "00c62be0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfe230`](#insn-00bfe230)

~~~json
{
  "source": "00bfe230",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe234`](#insn-00bfe234)

~~~json
{
  "source": "00bfe234",
  "target": "00bfe240",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe238`](#insn-00bfe238)

~~~json
{
  "source": "00bfe238",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe23c`](#insn-00bfe23c)

~~~json
{
  "source": "00bfe23c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfe244`](#insn-00bfe244)

~~~json
{
  "source": "00bfe244",
  "target": "00c9fcb0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fcb0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfe248`](#insn-00bfe248)

~~~json
{
  "source": "00bfe248",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe250`](#insn-00bfe250)

~~~json
{
  "source": "00bfe250",
  "target": "00c97ce8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c97cd8",
  "offset": 16,
  "size": 40,
  "datatype": "undefined1[40]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00bfe258`](#insn-00bfe258)

~~~json
{
  "source": "00bfe258",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe25c`](#insn-00bfe25c)

~~~json
{
  "source": "00bfe25c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

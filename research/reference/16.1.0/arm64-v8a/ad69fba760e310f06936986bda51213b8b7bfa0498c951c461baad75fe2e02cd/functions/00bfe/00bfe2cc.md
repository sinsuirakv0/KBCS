# 00bfe2cc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfa990`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa990.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0026.md#compare-0c390563d383ca7e07f77c65292941ef)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfe2cc",
  "name": "_ZNSt6__ndk117__assoc_sub_state9set_valueEv",
  "size": 120,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c478eb8cbccee6e3bc662b98eede9eab37061ee89a8e94233fb8662ed3a169b0",
  "source_text_sha256": "c478eb8cbccee6e3bc662b98eede9eab37061ee89a8e94233fb8662ed3a169b0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfe2cc",
        "00bfe343"
      ]
    ],
    "bytes_sha256": "8e265de6e48cdf70cd3fb44d7e133e8f4185a5400e7e822c684090ead79647a8",
    "instruction_count": 30,
    "instruction_bytes": 120,
    "body_bytes": 120,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5d1a0](../00c5d/00c5d1a0.md)

## 呼び出し先

- [0045cc74](../0045c/0045cc74.md)
- [00c5cd30](../00c5c/00c5cd30.md)
- [00c5cd40](../00c5c/00c5cd40.md)
- [00c5cf40](../00c5c/00c5cf40.md)
- [00c5cfd0](../00c5c/00c5cfd0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 612 bytes

~~~c

void _ZNSt6__ndk117__assoc_sub_state9set_valueEv(long param_1)

{
  long lVar1;
  undefined8 local_28;
  
  _ZNSt6__ndk15mutex4lockEv(param_1 + 0x18);
  if ((*(byte *)(param_1 + 0x70) & 1) == 0) {
    lVar1 = *(long *)(param_1 + 0x10);
    local_28 = 0;
    _ZNSt13exception_ptrD1Ev(&local_28);
    if (lVar1 == 0) {
      *(uint *)(param_1 + 0x70) = *(uint *)(param_1 + 0x70) | 5;
      _ZNSt6__ndk118condition_variable10notify_allEv(param_1 + 0x40);
      _ZNSt6__ndk15mutex6unlockEv(param_1 + 0x18);
      return;
    }
  }
                    /* WARNING: Subroutine does not return */
  FUN_0045cc74(2);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfe2cc"></a> `00bfe2cc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfe2d0"></a> `00bfe2d0` | `ff c3 00 d1` | sub sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfe2d4"></a> `00bfe2d4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfe2d8"></a> `00bfe2d8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfe2dc"></a> `00bfe2dc` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfe2e0"></a> `00bfe2e0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfe2e4"></a> `00bfe2e4` | `00 60 00 91` | add x0,x0,#0x18 | `FALL_THROUGH`
<a id="insn-00bfe2e8"></a> `00bfe2e8` | `92 7a 01 94` | bl 0x00c5cd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bfe2ec"></a> `00bfe2ec` | `68 c2 41 39` | ldrb w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfe2f0"></a> `00bfe2f0` | `68 02 00 37` | tbnz w8,#0x0,0x00bfe33c | `CONDITIONAL_JUMP`
<a id="insn-00bfe2f4"></a> `00bfe2f4` | `74 0a 40 f9` | ldr x20,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bfe2f8"></a> `00bfe2f8` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfe2fc"></a> `00bfe2fc` | `ff 07 00 f9` | str xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfe300"></a> `00bfe300` | `10 7b 01 94` | bl 0x00c5cf40 | `UNCONDITIONAL_CALL`
<a id="insn-00bfe304"></a> `00bfe304` | `d4 01 00 b5` | cbnz x20,0x00bfe33c | `CONDITIONAL_JUMP`
<a id="insn-00bfe308"></a> `00bfe308` | `68 72 40 b9` | ldr w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfe30c"></a> `00bfe30c` | `a9 00 80 52` | mov w9,#0x5 | `FALL_THROUGH`
<a id="insn-00bfe310"></a> `00bfe310` | `60 02 01 91` | add x0,x19,#0x40 | `FALL_THROUGH`
<a id="insn-00bfe314"></a> `00bfe314` | `08 01 09 2a` | orr w8,w8,w9 | `FALL_THROUGH`
<a id="insn-00bfe318"></a> `00bfe318` | `68 72 00 b9` | str w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfe31c"></a> `00bfe31c` | `2d 7b 01 94` | bl 0x00c5cfd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfe320"></a> `00bfe320` | `60 62 00 91` | add x0,x19,#0x18 | `FALL_THROUGH`
<a id="insn-00bfe324"></a> `00bfe324` | `87 7a 01 94` | bl 0x00c5cd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bfe328"></a> `00bfe328` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfe32c"></a> `00bfe32c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfe330"></a> `00bfe330` | `ff c3 00 91` | add sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfe334"></a> `00bfe334` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfe338"></a> `00bfe338` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfe33c"></a> `00bfe33c` | `40 00 80 52` | mov w0,#0x2 | `FALL_THROUGH`
<a id="insn-00bfe340"></a> `00bfe340` | `4d 7a e1 97` | bl 0x0045cc74 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfe2cc`](#insn-00bfe2cc) 範囲 `[['00bfe2cc', '00bfe2f3']]`
  - `CONDITIONAL_JUMP` [`00bfe2f0`](#insn-00bfe2f0) → [`00bfe33c`](#insn-00bfe33c)
  - `FALL_THROUGH` [`00bfe2f0`](#insn-00bfe2f0) → [`00bfe2f4`](#insn-00bfe2f4)
- ブロック [`00bfe2f4`](#insn-00bfe2f4) 範囲 `[['00bfe2f4', '00bfe307']]`
  - `CONDITIONAL_JUMP` [`00bfe304`](#insn-00bfe304) → [`00bfe33c`](#insn-00bfe33c)
  - `FALL_THROUGH` [`00bfe304`](#insn-00bfe304) → [`00bfe308`](#insn-00bfe308)
- ブロック [`00bfe308`](#insn-00bfe308) 範囲 `[['00bfe308', '00bfe33b']]`
- ブロック [`00bfe33c`](#insn-00bfe33c) 範囲 `[['00bfe33c', '00bfe343']]`

## 命令位置別の参照

- [`00bfe2d4`](#insn-00bfe2d4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe2d8`](#insn-00bfe2d8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe2e8`](#insn-00bfe2e8) → [`00c5cd30`](../00c5c/00c5cd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd30` · 推定シンボル `None` · 推定型 `None`
- [`00bfe2f0`](#insn-00bfe2f0) → [`00bfe33c`](#insn-00bfe33c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe2fc`](#insn-00bfe2fc) → `Stack[-0x28]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe300`](#insn-00bfe300) → [`00c5cf40`](../00c5c/00c5cf40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cf40` · 推定シンボル `None` · 推定型 `None`
- [`00bfe304`](#insn-00bfe304) → [`00bfe33c`](#insn-00bfe33c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe31c`](#insn-00bfe31c) → [`00c5cfd0`](../00c5c/00c5cfd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cfd0` · 推定シンボル `None` · 推定型 `None`
- [`00bfe324`](#insn-00bfe324) → [`00c5cd40`](../00c5c/00c5cd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd40` · 推定シンボル `None` · 推定型 `None`
- [`00bfe328`](#insn-00bfe328) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe32c`](#insn-00bfe32c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe340`](#insn-00bfe340) → [`0045cc74`](../0045c/0045cc74.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0045cc74` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfe2d4`](#insn-00bfe2d4)

~~~json
{
  "source": "00bfe2d4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe2d8`](#insn-00bfe2d8)

~~~json
{
  "source": "00bfe2d8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe2e8`](#insn-00bfe2e8)

~~~json
{
  "source": "00bfe2e8",
  "target": "00c5cd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfe2f0`](#insn-00bfe2f0)

~~~json
{
  "source": "00bfe2f0",
  "target": "00bfe33c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe2fc`](#insn-00bfe2fc)

~~~json
{
  "source": "00bfe2fc",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe300`](#insn-00bfe300)

~~~json
{
  "source": "00bfe300",
  "target": "00c5cf40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfe304`](#insn-00bfe304)

~~~json
{
  "source": "00bfe304",
  "target": "00bfe33c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe31c`](#insn-00bfe31c)

~~~json
{
  "source": "00bfe31c",
  "target": "00c5cfd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfe324`](#insn-00bfe324)

~~~json
{
  "source": "00bfe324",
  "target": "00c5cd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfe328`](#insn-00bfe328)

~~~json
{
  "source": "00bfe328",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe32c`](#insn-00bfe32c)

~~~json
{
  "source": "00bfe32c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe340`](#insn-00bfe340)

~~~json
{
  "source": "00bfe340",
  "target": "0045cc74",
  "target_space": "ram",
  "resolution": "function"
}
~~~

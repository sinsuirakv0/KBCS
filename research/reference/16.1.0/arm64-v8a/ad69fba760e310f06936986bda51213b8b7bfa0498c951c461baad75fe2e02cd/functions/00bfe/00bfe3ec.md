# 00bfe3ec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfaab0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaab0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0026.md#compare-fb436429713664320ea66896e57c6859)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfe3ec",
  "name": "_ZNSt6__ndk117__assoc_sub_state13set_exceptionESt13exception_ptr",
  "size": 144,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d48c7f60f441c138226ed759da6a09f7b85a847a3010fa89d17327a9731c8e37",
  "source_text_sha256": "d48c7f60f441c138226ed759da6a09f7b85a847a3010fa89d17327a9731c8e37",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfe3ec",
        "00bfe47b"
      ]
    ],
    "bytes_sha256": "7a5328019555d98bbe6aacd4433cd3f0bc47a0d4e4d22e2ff774a314e329dd5f",
    "instruction_count": 36,
    "instruction_bytes": 144,
    "body_bytes": 144,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5cfb0](../00c5c/00c5cfb0.md)

## 呼び出し先

- [0045cc74](../0045c/0045cc74.md)
- [00c5cd30](../00c5c/00c5cd30.md)
- [00c5cd40](../00c5c/00c5cd40.md)
- [00c5cf40](../00c5c/00c5cf40.md)
- [00c5cfd0](../00c5c/00c5cfd0.md)
- [00c62b80](../00c62/00c62b80.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 737 bytes

~~~c

void _ZNSt6__ndk117__assoc_sub_state13set_exceptionESt13exception_ptr
               (long param_1,undefined8 param_2)

{
  long lVar1;
  undefined8 local_38;
  
  _ZNSt6__ndk15mutex4lockEv(param_1 + 0x18);
  if ((*(byte *)(param_1 + 0x70) & 1) == 0) {
    local_38 = 0;
    lVar1 = *(long *)(param_1 + 0x10);
    _ZNSt13exception_ptrD1Ev(&local_38);
    if (lVar1 == 0) {
      _ZNSt13exception_ptraSERKS_((long *)(param_1 + 0x10),param_2);
      *(uint *)(param_1 + 0x70) = *(uint *)(param_1 + 0x70) | 4;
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
<a id="insn-00bfe3ec"></a> `00bfe3ec` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfe3f0"></a> `00bfe3f0` | `ff 03 01 d1` | sub sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfe3f4"></a> `00bfe3f4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfe3f8"></a> `00bfe3f8` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfe3fc"></a> `00bfe3fc` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfe400"></a> `00bfe400` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfe404"></a> `00bfe404` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfe408"></a> `00bfe408` | `00 60 00 91` | add x0,x0,#0x18 | `FALL_THROUGH`
<a id="insn-00bfe40c"></a> `00bfe40c` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bfe410"></a> `00bfe410` | `48 7a 01 94` | bl 0x00c5cd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bfe414"></a> `00bfe414` | `68 c2 41 39` | ldrb w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfe418"></a> `00bfe418` | `e8 02 00 37` | tbnz w8,#0x0,0x00bfe474 | `CONDITIONAL_JUMP`
<a id="insn-00bfe41c"></a> `00bfe41c` | `f5 03 13 aa` | mov x21,x19 | `FALL_THROUGH`
<a id="insn-00bfe420"></a> `00bfe420` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfe424"></a> `00bfe424` | `ff 07 00 f9` | str xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfe428"></a> `00bfe428` | `b6 0e 41 f8` | ldr x22,[x21, #0x10]! | `FALL_THROUGH`
<a id="insn-00bfe42c"></a> `00bfe42c` | `c5 7a 01 94` | bl 0x00c5cf40 | `UNCONDITIONAL_CALL`
<a id="insn-00bfe430"></a> `00bfe430` | `36 02 00 b5` | cbnz x22,0x00bfe474 | `CONDITIONAL_JUMP`
<a id="insn-00bfe434"></a> `00bfe434` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bfe438"></a> `00bfe438` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bfe43c"></a> `00bfe43c` | `d1 91 01 94` | bl 0x00c62b80 | `UNCONDITIONAL_CALL`
<a id="insn-00bfe440"></a> `00bfe440` | `68 72 40 b9` | ldr w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfe444"></a> `00bfe444` | `60 02 01 91` | add x0,x19,#0x40 | `FALL_THROUGH`
<a id="insn-00bfe448"></a> `00bfe448` | `08 01 1e 32` | orr w8,w8,#0x4 | `FALL_THROUGH`
<a id="insn-00bfe44c"></a> `00bfe44c` | `68 72 00 b9` | str w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfe450"></a> `00bfe450` | `e0 7a 01 94` | bl 0x00c5cfd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfe454"></a> `00bfe454` | `60 62 00 91` | add x0,x19,#0x18 | `FALL_THROUGH`
<a id="insn-00bfe458"></a> `00bfe458` | `3a 7a 01 94` | bl 0x00c5cd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bfe45c"></a> `00bfe45c` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfe460"></a> `00bfe460` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfe464"></a> `00bfe464` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfe468"></a> `00bfe468` | `ff 03 01 91` | add sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfe46c"></a> `00bfe46c` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfe470"></a> `00bfe470` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfe474"></a> `00bfe474` | `40 00 80 52` | mov w0,#0x2 | `FALL_THROUGH`
<a id="insn-00bfe478"></a> `00bfe478` | `ff 79 e1 97` | bl 0x0045cc74 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfe3ec`](#insn-00bfe3ec) 範囲 `[['00bfe3ec', '00bfe41b']]`
  - `CONDITIONAL_JUMP` [`00bfe418`](#insn-00bfe418) → [`00bfe474`](#insn-00bfe474)
  - `FALL_THROUGH` [`00bfe418`](#insn-00bfe418) → [`00bfe41c`](#insn-00bfe41c)
- ブロック [`00bfe41c`](#insn-00bfe41c) 範囲 `[['00bfe41c', '00bfe433']]`
  - `CONDITIONAL_JUMP` [`00bfe430`](#insn-00bfe430) → [`00bfe474`](#insn-00bfe474)
  - `FALL_THROUGH` [`00bfe430`](#insn-00bfe430) → [`00bfe434`](#insn-00bfe434)
- ブロック [`00bfe434`](#insn-00bfe434) 範囲 `[['00bfe434', '00bfe473']]`
- ブロック [`00bfe474`](#insn-00bfe474) 範囲 `[['00bfe474', '00bfe47b']]`

## 命令位置別の参照

- [`00bfe3f4`](#insn-00bfe3f4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe3f8`](#insn-00bfe3f8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe3fc`](#insn-00bfe3fc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe410`](#insn-00bfe410) → [`00c5cd30`](../00c5c/00c5cd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd30` · 推定シンボル `None` · 推定型 `None`
- [`00bfe418`](#insn-00bfe418) → [`00bfe474`](#insn-00bfe474) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe424`](#insn-00bfe424) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe42c`](#insn-00bfe42c) → [`00c5cf40`](../00c5c/00c5cf40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cf40` · 推定シンボル `None` · 推定型 `None`
- [`00bfe430`](#insn-00bfe430) → [`00bfe474`](#insn-00bfe474) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe43c`](#insn-00bfe43c) → [`00c62b80`](../00c62/00c62b80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62b80` · 推定シンボル `None` · 推定型 `None`
- [`00bfe450`](#insn-00bfe450) → [`00c5cfd0`](../00c5c/00c5cfd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cfd0` · 推定シンボル `None` · 推定型 `None`
- [`00bfe458`](#insn-00bfe458) → [`00c5cd40`](../00c5c/00c5cd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd40` · 推定シンボル `None` · 推定型 `None`
- [`00bfe45c`](#insn-00bfe45c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe460`](#insn-00bfe460) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe464`](#insn-00bfe464) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe478`](#insn-00bfe478) → [`0045cc74`](../0045c/0045cc74.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0045cc74` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfe3f4`](#insn-00bfe3f4)

~~~json
{
  "source": "00bfe3f4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe3f8`](#insn-00bfe3f8)

~~~json
{
  "source": "00bfe3f8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe3fc`](#insn-00bfe3fc)

~~~json
{
  "source": "00bfe3fc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe410`](#insn-00bfe410)

~~~json
{
  "source": "00bfe410",
  "target": "00c5cd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfe418`](#insn-00bfe418)

~~~json
{
  "source": "00bfe418",
  "target": "00bfe474",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe424`](#insn-00bfe424)

~~~json
{
  "source": "00bfe424",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe42c`](#insn-00bfe42c)

~~~json
{
  "source": "00bfe42c",
  "target": "00c5cf40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfe430`](#insn-00bfe430)

~~~json
{
  "source": "00bfe430",
  "target": "00bfe474",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe43c`](#insn-00bfe43c)

~~~json
{
  "source": "00bfe43c",
  "target": "00c62b80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfe450`](#insn-00bfe450)

~~~json
{
  "source": "00bfe450",
  "target": "00c5cfd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfe458`](#insn-00bfe458)

~~~json
{
  "source": "00bfe458",
  "target": "00c5cd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfe45c`](#insn-00bfe45c)

~~~json
{
  "source": "00bfe45c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe460`](#insn-00bfe460)

~~~json
{
  "source": "00bfe460",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe464`](#insn-00bfe464)

~~~json
{
  "source": "00bfe464",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe478`](#insn-00bfe478)

~~~json
{
  "source": "00bfe478",
  "target": "0045cc74",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00b5ffcc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b5c690`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c690.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0014.md#compare-b9a3223ad32575b357deaaebb12a1812)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b5ffcc",
  "name": "_ZNK8firebase10LoggerBase7LogInfoEPKcz",
  "size": 208,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b554d10707405ca1ee63b04bcfe148b8d7f0c018baf50573c91f30aa85ca0220",
  "source_text_sha256": "b554d10707405ca1ee63b04bcfe148b8d7f0c018baf50573c91f30aa85ca0220",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b5ffcc",
        "00b6009b"
      ]
    ],
    "bytes_sha256": "82b84e773f5cdcbdf80b59b61b541195ef30d20795c4680bcc0a97590eddfe3e",
    "instruction_count": 52,
    "instruction_bytes": 208,
    "body_bytes": 208,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cb30](../00c5c/00c5cb30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1340 bytes

~~~c

void _ZNK8firebase10LoggerBase7LogInfoEPKcz
               (long *param_1,undefined8 param_2,undefined8 param_3,undefined8 param_4,
               undefined8 param_5,undefined8 param_6,undefined8 param_7,undefined8 param_8)

{
  long lVar1;
  int iVar2;
  undefined8 local_d0;
  undefined8 uStack_c8;
  undefined8 local_c0;
  undefined8 uStack_b8;
  undefined8 local_b0;
  undefined8 uStack_a8;
  undefined1 *local_a0;
  undefined1 **ppuStack_98;
  undefined8 *puStack_90;
  undefined8 uStack_88;
  undefined1 *local_60;
  undefined1 **ppuStack_58;
  undefined8 *puStack_50;
  undefined8 uStack_48;
  long local_38;
  
  lVar1 = tpidr_el0;
  local_38 = *(long *)(lVar1 + 0x28);
  ppuStack_98 = &local_a0;
  puStack_90 = &local_d0;
  uStack_88 = 0xffffff80ffffffd0;
  local_d0 = param_3;
  uStack_c8 = param_4;
  local_c0 = param_5;
  uStack_b8 = param_6;
  local_b0 = param_7;
  uStack_a8 = param_8;
  local_a0 = (undefined1 *)register0x00000008;
  iVar2 = (**(code **)(*param_1 + 0x18))();
  if (iVar2 < 3) {
    ppuStack_58 = ppuStack_98;
    local_60 = local_a0;
    uStack_48 = uStack_88;
    puStack_50 = puStack_90;
    (**(code **)(*param_1 + 0x20))(param_1,2,param_2,&local_60);
  }
  if (*(long *)(lVar1 + 0x28) == local_38) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b5ffcc"></a> `00b5ffcc` | `ff 43 05 d1` | sub sp,sp,#0x150 | `FALL_THROUGH`
<a id="insn-00b5ffd0"></a> `00b5ffd0` | `fc 57 12 a9` | stp x28,x21,[sp, #0x120] | `FALL_THROUGH`
<a id="insn-00b5ffd4"></a> `00b5ffd4` | `f4 4f 13 a9` | stp x20,x19,[sp, #0x130] | `FALL_THROUGH`
<a id="insn-00b5ffd8"></a> `00b5ffd8` | `fd 7b 14 a9` | stp x29,x30,[sp, #0x140] | `FALL_THROUGH`
<a id="insn-00b5ffdc"></a> `00b5ffdc` | `fd 03 05 91` | add x29,sp,#0x140 | `FALL_THROUGH`
<a id="insn-00b5ffe0"></a> `00b5ffe0` | `e2 0f 08 a9` | stp x2,x3,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00b5ffe4"></a> `00b5ffe4` | `e4 17 09 a9` | stp x4,x5,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00b5ffe8"></a> `00b5ffe8` | `e6 1f 0a a9` | stp x6,x7,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00b5ffec"></a> `00b5ffec` | `e0 07 00 ad` | stp q0,q1,[sp] | `FALL_THROUGH`
<a id="insn-00b5fff0"></a> `00b5fff0` | `e2 0f 01 ad` | stp q2,q3,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b5fff4"></a> `00b5fff4` | `e4 17 02 ad` | stp q4,q5,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b5fff8"></a> `00b5fff8` | `e6 1f 03 ad` | stp q6,q7,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00b5fffc"></a> `00b5fffc` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00b60000"></a> `00b60000` | `ab 16 40 f9` | ldr x11,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00b60004"></a> `00b60004` | `e8 03 02 91` | add x8,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00b60008"></a> `00b60008` | `ea 05 80 92` | mov x10,#-0x30 | `FALL_THROUGH`
<a id="insn-00b6000c"></a> `00b6000c` | `ec 03 00 91` | mov x12,sp | `FALL_THROUGH`
<a id="insn-00b60010"></a> `00b60010` | `a9 43 00 91` | add x9,x29,#0x10 | `FALL_THROUGH`
<a id="insn-00b60014"></a> `00b60014` | `0a f0 df f2` | movk x10,#0xff80, LSL #32 | `FALL_THROUGH`
<a id="insn-00b60018"></a> `00b60018` | `08 c1 00 91` | add x8,x8,#0x30 | `FALL_THROUGH`
<a id="insn-00b6001c"></a> `00b6001c` | `8c 01 02 91` | add x12,x12,#0x80 | `FALL_THROUGH`
<a id="insn-00b60020"></a> `00b60020` | `ab 83 1d f8` | stur x11,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-00b60024"></a> `00b60024` | `a9 23 39 a9` | stp x9,x8,[x29, #-0x70] | `FALL_THROUGH`
<a id="insn-00b60028"></a> `00b60028` | `ac 2b 3a a9` | stp x12,x10,[x29, #-0x60] | `FALL_THROUGH`
<a id="insn-00b6002c"></a> `00b6002c` | `a1 83 7c ad` | ldp q1,q0,[x29, #-0x70] | `FALL_THROUGH`
<a id="insn-00b60030"></a> `00b60030` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b60034"></a> `00b60034` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00b60038"></a> `00b60038` | `a1 83 3b ad` | stp q1,q0,[x29, #-0x90] | `FALL_THROUGH`
<a id="insn-00b6003c"></a> `00b6003c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00b60040"></a> `00b60040` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00b60044"></a> `00b60044` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b60048"></a> `00b60048` | `1f 08 00 71` | cmp w0,#0x2 | `FALL_THROUGH`
<a id="insn-00b6004c"></a> `00b6004c` | `4c 01 00 54` | b.gt 0x00b60074 | `CONDITIONAL_JUMP`
<a id="insn-00b60050"></a> `00b60050` | `a0 87 7b ad` | ldp q0,q1,[x29, #-0x90] | `FALL_THROUGH`
<a id="insn-00b60054"></a> `00b60054` | `a3 43 01 d1` | sub x3,x29,#0x50 | `FALL_THROUGH`
<a id="insn-00b60058"></a> `00b60058` | `41 00 80 52` | mov w1,#0x2 | `FALL_THROUGH`
<a id="insn-00b6005c"></a> `00b6005c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b60060"></a> `00b60060` | `a0 87 3d ad` | stp q0,q1,[x29, #-0x50] | `FALL_THROUGH`
<a id="insn-00b60064"></a> `00b60064` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b60068"></a> `00b60068` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00b6006c"></a> `00b6006c` | `08 11 40 f9` | ldr x8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00b60070"></a> `00b60070` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b60074"></a> `00b60074` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00b60078"></a> `00b60078` | `a9 83 5d f8` | ldur x9,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-00b6007c"></a> `00b6007c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00b60080"></a> `00b60080` | `c1 00 00 54` | b.ne 0x00b60098 | `CONDITIONAL_JUMP`
<a id="insn-00b60084"></a> `00b60084` | `fd 7b 54 a9` | ldp x29,x30,[sp, #0x140] | `FALL_THROUGH`
<a id="insn-00b60088"></a> `00b60088` | `f4 4f 53 a9` | ldp x20,x19,[sp, #0x130] | `FALL_THROUGH`
<a id="insn-00b6008c"></a> `00b6008c` | `fc 57 52 a9` | ldp x28,x21,[sp, #0x120] | `FALL_THROUGH`
<a id="insn-00b60090"></a> `00b60090` | `ff 43 05 91` | add sp,sp,#0x150 | `FALL_THROUGH`
<a id="insn-00b60094"></a> `00b60094` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00b60098"></a> `00b60098` | `a6 f2 03 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b5ffcc`](#insn-00b5ffcc) 範囲 `[['00b5ffcc', '00b6004f']]`
  - `CONDITIONAL_JUMP` [`00b6004c`](#insn-00b6004c) → [`00b60074`](#insn-00b60074)
  - `FALL_THROUGH` [`00b6004c`](#insn-00b6004c) → [`00b60050`](#insn-00b60050)
- ブロック [`00b60050`](#insn-00b60050) 範囲 `[['00b60050', '00b60073']]`
  - `FALL_THROUGH` [`00b60070`](#insn-00b60070) → [`00b60074`](#insn-00b60074)
- ブロック [`00b60074`](#insn-00b60074) 範囲 `[['00b60074', '00b60083']]`
  - `CONDITIONAL_JUMP` [`00b60080`](#insn-00b60080) → [`00b60098`](#insn-00b60098)
  - `FALL_THROUGH` [`00b60080`](#insn-00b60080) → [`00b60084`](#insn-00b60084)
- ブロック [`00b60084`](#insn-00b60084) 範囲 `[['00b60084', '00b60097']]`
- ブロック [`00b60098`](#insn-00b60098) 範囲 `[['00b60098', '00b6009b']]`

## 命令位置別の参照

- [`00b5ffd0`](#insn-00b5ffd0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ffd4`](#insn-00b5ffd4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ffd8`](#insn-00b5ffd8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ffe0`](#insn-00b5ffe0) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ffe4`](#insn-00b5ffe4) → `Stack[-0xc0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ffe8`](#insn-00b5ffe8) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ffec`](#insn-00b5ffec) → `Stack[-0x150]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fff0`](#insn-00b5fff0) → `Stack[-0x130]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fff4`](#insn-00b5fff4) → `Stack[-0x110]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fff8`](#insn-00b5fff8) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b60020`](#insn-00b60020) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b60024`](#insn-00b60024) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b60028`](#insn-00b60028) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b6002c`](#insn-00b6002c) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b60038`](#insn-00b60038) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b6004c`](#insn-00b6004c) → [`00b60074`](#insn-00b60074) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b60050`](#insn-00b60050) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b60060`](#insn-00b60060) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b60078`](#insn-00b60078) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b60080`](#insn-00b60080) → [`00b60098`](#insn-00b60098) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b60084`](#insn-00b60084) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b60088`](#insn-00b60088) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b6008c`](#insn-00b6008c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b60098`](#insn-00b60098) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b5ffd0`](#insn-00b5ffd0)

~~~json
{
  "source": "00b5ffd0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ffd4`](#insn-00b5ffd4)

~~~json
{
  "source": "00b5ffd4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ffd8`](#insn-00b5ffd8)

~~~json
{
  "source": "00b5ffd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ffe0`](#insn-00b5ffe0)

~~~json
{
  "source": "00b5ffe0",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ffe4`](#insn-00b5ffe4)

~~~json
{
  "source": "00b5ffe4",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ffe8`](#insn-00b5ffe8)

~~~json
{
  "source": "00b5ffe8",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ffec`](#insn-00b5ffec)

~~~json
{
  "source": "00b5ffec",
  "target": "Stack[-0x150]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fff0`](#insn-00b5fff0)

~~~json
{
  "source": "00b5fff0",
  "target": "Stack[-0x130]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fff4`](#insn-00b5fff4)

~~~json
{
  "source": "00b5fff4",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fff8`](#insn-00b5fff8)

~~~json
{
  "source": "00b5fff8",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b60020`](#insn-00b60020)

~~~json
{
  "source": "00b60020",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b60024`](#insn-00b60024)

~~~json
{
  "source": "00b60024",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b60028`](#insn-00b60028)

~~~json
{
  "source": "00b60028",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b6002c`](#insn-00b6002c)

~~~json
{
  "source": "00b6002c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b60038`](#insn-00b60038)

~~~json
{
  "source": "00b60038",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b6004c`](#insn-00b6004c)

~~~json
{
  "source": "00b6004c",
  "target": "00b60074",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b60050`](#insn-00b60050)

~~~json
{
  "source": "00b60050",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b60060`](#insn-00b60060)

~~~json
{
  "source": "00b60060",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b60078`](#insn-00b60078)

~~~json
{
  "source": "00b60078",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b60080`](#insn-00b60080)

~~~json
{
  "source": "00b60080",
  "target": "00b60098",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b60084`](#insn-00b60084)

~~~json
{
  "source": "00b60084",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b60088`](#insn-00b60088)

~~~json
{
  "source": "00b60088",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b6008c`](#insn-00b6008c)

~~~json
{
  "source": "00b6008c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b60098`](#insn-00b60098)

~~~json
{
  "source": "00b60098",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

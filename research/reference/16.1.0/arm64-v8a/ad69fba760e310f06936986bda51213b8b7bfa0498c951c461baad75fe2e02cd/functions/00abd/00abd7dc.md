# 00abd7dc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00aba4a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00aba4a0.md) · 移動量 `+0x333c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0012.md#compare-509f451b4dd9384ecafacf0042df37ee)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abd7dc",
  "name": "FUN_00abd7dc",
  "size": 164,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "28efde36e8b151f473a93dba8c9e9d5128d45867a43d91b31a11e0683594a448",
  "source_text_sha256": "28efde36e8b151f473a93dba8c9e9d5128d45867a43d91b31a11e0683594a448",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abd7dc",
        "00abd87f"
      ]
    ],
    "bytes_sha256": "b185bb34da624710ee558d6e503d9db31e15084cdef5b674ad0f68d8e7ce8354",
    "instruction_count": 41,
    "instruction_bytes": 164,
    "body_bytes": 164,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00600cc4](../00600/00600cc4.md)
- [0085f800](../0085f/0085f800.md)
- [00ab7104](../00ab7/00ab7104.md)
- [00ab77c8](../00ab7/00ab77c8.md)
- [00ab9324](../00ab9/00ab9324.md)
- [00abad64](../00aba/00abad64.md)
- [00abc4cc](../00abc/00abc4cc.md)
- [00abc764](../00abc/00abc764.md)
- [00abf184](../00abf/00abf184.md)
- [00abf2fc](../00abf/00abf2fc.md)

## 呼び出し先

- [00472de0](../00472/00472de0.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cc50](../00c5c/00c5cc50.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1257 bytes

~~~c

void FUN_00abd7dc(undefined4 *param_1,long param_2,int param_3,int param_4)

{
  void *__src;
  long lVar1;
  undefined4 uVar2;
  size_t __n;
  void *__dest;
  undefined8 uVar3;
  undefined4 *puVar4;
  
  puVar4 = (undefined4 *)(*(long *)(param_2 + (long)param_3 * 0x18) + (long)param_4 * 0x30);
  uVar2 = *puVar4;
  *(undefined8 *)(param_1 + 2) = 0;
  *(undefined8 *)(param_1 + 4) = 0;
  *(undefined8 *)(param_1 + 6) = 0;
  __src = *(void **)(puVar4 + 2);
  lVar1 = *(long *)(puVar4 + 4);
  *param_1 = uVar2;
  __n = lVar1 - (long)__src;
  if (__n != 0) {
                    /* try { // try from 00abd82c to 00bbd837 has its CatchHandler @ 00abd8d0 */
    if ((long)__n < 0) {
                    /* WARNING: Subroutine does not return */
      FUN_00472de0(param_1 + 2);
    }
    __dest = (void *)_Znwm(__n);
                    /* try { // try from 00abd838 to 00bbd93b has its CatchHandler @ 00abd69c */
    *(void **)(param_1 + 2) = __dest;
    *(size_t *)(param_1 + 6) = (long)__dest + __n;
    memcpy(__dest,__src,__n);
    *(size_t *)(param_1 + 4) = (long)__dest + __n;
  }
  uVar3 = *(undefined8 *)(puVar4 + 8);
  *(undefined8 *)((long)param_1 + 0x25) = *(undefined8 *)((long)puVar4 + 0x25);
  *(undefined8 *)(param_1 + 8) = uVar3;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00abd7dc"></a> `00abd7dc` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00abd7e0"></a> `00abd7e0` | `f7 0b 00 f9` | str x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abd7e4"></a> `00abd7e4` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abd7e8"></a> `00abd7e8` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd7ec"></a> `00abd7ec` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00abd7f0"></a> `00abd7f0` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00abd7f4"></a> `00abd7f4` | `08 03 80 52` | mov w8,#0x18 | `FALL_THROUGH`
<a id="insn-00abd7f8"></a> `00abd7f8` | `09 06 80 52` | mov w9,#0x30 | `FALL_THROUGH`
<a id="insn-00abd7fc"></a> `00abd7fc` | `28 7c 28 9b` | smull x8,w1,w8 | `FALL_THROUGH`
<a id="insn-00abd800"></a> `00abd800` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-00abd804"></a> `00abd804` | `08 68 68 f8` | ldr x8,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00abd808"></a> `00abd808` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00abd80c"></a> `00abd80c` | `57 20 29 9b` | smaddl x23,w2,w9,x8 | `FALL_THROUGH`
<a id="insn-00abd810"></a> `00abd810` | `e8 02 40 b9` | ldr w8,[x23] | `FALL_THROUGH`
<a id="insn-00abd814"></a> `00abd814` | `9f 8e 00 f8` | str xzr,[x20, #0x8]! | `FALL_THROUGH`
<a id="insn-00abd818"></a> `00abd818` | `7f 7e 01 a9` | stp xzr,xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00abd81c"></a> `00abd81c` | `f5 a6 40 a9` | ldp x21,x9,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-00abd820"></a> `00abd820` | `68 02 00 b9` | str w8,[x19] | `FALL_THROUGH`
<a id="insn-00abd824"></a> `00abd824` | `36 01 15 eb` | subs x22,x9,x21 | `FALL_THROUGH`
<a id="insn-00abd828"></a> `00abd828` | `60 01 00 54` | b.eq 0x00abd854 | `CONDITIONAL_JUMP`
<a id="insn-00abd82c"></a> `00abd82c` | `76 02 f8 b7` | tbnz x22,#0x3f,0x00abd878 | `CONDITIONAL_JUMP`
<a id="insn-00abd830"></a> `00abd830` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00abd834"></a> `00abd834` | `ab 7c 06 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00abd838"></a> `00abd838` | `14 00 16 8b` | add x20,x0,x22 | `FALL_THROUGH`
<a id="insn-00abd83c"></a> `00abd83c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00abd840"></a> `00abd840` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00abd844"></a> `00abd844` | `60 06 00 f9` | str x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00abd848"></a> `00abd848` | `74 0e 00 f9` | str x20,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00abd84c"></a> `00abd84c` | `01 7d 06 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00abd850"></a> `00abd850` | `74 0a 00 f9` | str x20,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00abd854"></a> `00abd854` | `e8 52 42 f8` | ldur x8,[x23, #0x25] | `FALL_THROUGH`
<a id="insn-00abd858"></a> `00abd858` | `e9 12 40 f9` | ldr x9,[x23, #0x20] | `FALL_THROUGH`
<a id="insn-00abd85c"></a> `00abd85c` | `68 52 02 f8` | stur x8,[x19, #0x25] | `FALL_THROUGH`
<a id="insn-00abd860"></a> `00abd860` | `69 12 00 f9` | str x9,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00abd864"></a> `00abd864` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd868"></a> `00abd868` | `f7 0b 40 f9` | ldr x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abd86c"></a> `00abd86c` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abd870"></a> `00abd870` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00abd874"></a> `00abd874` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00abd878"></a> `00abd878` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abd87c"></a> `00abd87c` | `59 d5 e6 97` | bl 0x00472de0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abd7dc`](#insn-00abd7dc) 範囲 `[['00abd7dc', '00abd82b']]`
  - `CONDITIONAL_JUMP` [`00abd828`](#insn-00abd828) → [`00abd854`](#insn-00abd854)
  - `FALL_THROUGH` [`00abd828`](#insn-00abd828) → [`00abd82c`](#insn-00abd82c)
- ブロック [`00abd82c`](#insn-00abd82c) 範囲 `[['00abd82c', '00abd82f']]`
  - `CONDITIONAL_JUMP` [`00abd82c`](#insn-00abd82c) → [`00abd878`](#insn-00abd878)
  - `FALL_THROUGH` [`00abd82c`](#insn-00abd82c) → [`00abd830`](#insn-00abd830)
- ブロック [`00abd830`](#insn-00abd830) 範囲 `[['00abd830', '00abd837']]`
  - `FALL_THROUGH` [`00abd834`](#insn-00abd834) → [`00abd838`](#insn-00abd838)
- ブロック [`00abd838`](#insn-00abd838) 範囲 `[['00abd838', '00abd853']]`
  - `FALL_THROUGH` [`00abd850`](#insn-00abd850) → [`00abd854`](#insn-00abd854)
- ブロック [`00abd854`](#insn-00abd854) 範囲 `[['00abd854', '00abd877']]`
- ブロック [`00abd878`](#insn-00abd878) 範囲 `[['00abd878', '00abd87f']]`

## 命令位置別の参照

- [`00abd7dc`](#insn-00abd7dc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd7e0`](#insn-00abd7e0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd7e4`](#insn-00abd7e4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd7e8`](#insn-00abd7e8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd828`](#insn-00abd828) → [`00abd854`](#insn-00abd854) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd82c`](#insn-00abd82c) → [`00abd878`](#insn-00abd878) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd834`](#insn-00abd834) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00abd84c`](#insn-00abd84c) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00abd864`](#insn-00abd864) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd868`](#insn-00abd868) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd86c`](#insn-00abd86c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd870`](#insn-00abd870) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd87c`](#insn-00abd87c) → [`00472de0`](../00472/00472de0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00472de0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abd7dc`](#insn-00abd7dc)

~~~json
{
  "source": "00abd7dc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd7e0`](#insn-00abd7e0)

~~~json
{
  "source": "00abd7e0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd7e4`](#insn-00abd7e4)

~~~json
{
  "source": "00abd7e4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd7e8`](#insn-00abd7e8)

~~~json
{
  "source": "00abd7e8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd828`](#insn-00abd828)

~~~json
{
  "source": "00abd828",
  "target": "00abd854",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd82c`](#insn-00abd82c)

~~~json
{
  "source": "00abd82c",
  "target": "00abd878",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd834`](#insn-00abd834)

~~~json
{
  "source": "00abd834",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd84c`](#insn-00abd84c)

~~~json
{
  "source": "00abd84c",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd864`](#insn-00abd864)

~~~json
{
  "source": "00abd864",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd868`](#insn-00abd868)

~~~json
{
  "source": "00abd868",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd86c`](#insn-00abd86c)

~~~json
{
  "source": "00abd86c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd870`](#insn-00abd870)

~~~json
{
  "source": "00abd870",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd87c`](#insn-00abd87c)

~~~json
{
  "source": "00abd87c",
  "target": "00472de0",
  "target_space": "ram",
  "resolution": "function"
}
~~~

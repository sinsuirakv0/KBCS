# 00a8babc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00a88764`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88764.md) · 移動量 `+0x3358`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0022.md#compare-60d08f253612a5de270bc794a243e1e0)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00a8babc",
  "name": "FUN_00a8babc",
  "size": 240,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "2702ee8f464d8d182e3edf2b81ccacb5af5a19cfac2f62e22f2cb443728eeb76",
  "source_text_sha256": "2702ee8f464d8d182e3edf2b81ccacb5af5a19cfac2f62e22f2cb443728eeb76",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00a8babc",
        "00a8bbab"
      ]
    ],
    "bytes_sha256": "a09756382347e8bfe541f6c0082b1bf530a248a2b081d775f6622c8c87c18b0c",
    "instruction_count": 60,
    "instruction_bytes": 240,
    "body_bytes": 240,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a8b7f8](../00a8b/00a8b7f8.md)

## 呼び出し先

- [00678ee8](../00678/00678ee8.md)
- [00a8bbac](../00a8b/00a8bbac.md)
- [00c58bac](../00c58/00c58bac.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cc50](../00c5c/00c5cc50.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1351 bytes

~~~c

void FUN_00a8babc(long *param_1,long param_2,undefined4 *param_3)

{
  long lVar1;
  undefined4 uVar2;
  size_t __n;
  long lVar3;
  void *__dest;
  undefined8 uVar4;
  void *pvVar5;
  undefined8 *puVar6;
  
  lVar3 = _Znwm(0x48);
  uVar2 = *param_3;
  *param_1 = lVar3;
  param_1[1] = param_2 + 8;
  *(undefined1 *)(param_1 + 2) = 0;
  *(undefined4 *)(lVar3 + 0x20) = uVar2;
  pvVar5 = *(void **)(param_3 + 2);
  lVar1 = *(long *)(param_3 + 4);
  puVar6 = (undefined8 *)(lVar3 + 0x28);
  *puVar6 = 0;
  *(undefined8 *)(lVar3 + 0x30) = 0;
  *(undefined8 *)(lVar3 + 0x38) = 0;
  __n = lVar1 - (long)pvVar5;
  if (__n != 0) {
    if (0xaaaaaaaaaaaaaaa < (ulong)(((long)__n >> 3) * -0x5555555555555555)) {
      uVar4 = FUN_00678ee8(puVar6);
      pvVar5 = (void *)*puVar6;
      if (pvVar5 != (void *)0x0) {
        *(void **)(lVar3 + 0x30) = pvVar5;
        _ZdlPv(pvVar5);
      }
      FUN_00a8bbac(param_1);
                    /* WARNING: Subroutine does not return */
      FUN_00c58bac(uVar4);
    }
    __dest = (void *)_Znwm(__n);
    *(void **)(lVar3 + 0x28) = __dest;
    *(void **)(lVar3 + 0x30) = __dest;
    *(size_t *)(lVar3 + 0x38) = (long)__dest + __n;
    memcpy(__dest,pvVar5,__n);
    *(size_t *)(lVar3 + 0x30) = (long)__dest + __n;
  }
  *(undefined4 *)(lVar3 + 0x40) = param_3[8];
  *(undefined1 *)(param_1 + 2) = 1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00a8babc"></a> `00a8babc` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00a8bac0"></a> `00a8bac0` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a8bac4"></a> `00a8bac4` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00a8bac8"></a> `00a8bac8` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00a8bacc"></a> `00a8bacc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00a8bad0"></a> `00a8bad0` | `16 20 00 91` | add x22,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00a8bad4"></a> `00a8bad4` | `00 09 80 52` | mov w0,#0x48 | `FALL_THROUGH`
<a id="insn-00a8bad8"></a> `00a8bad8` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00a8badc"></a> `00a8badc` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00a8bae0"></a> `00a8bae0` | `00 44 07 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00a8bae4"></a> `00a8bae4` | `a8 02 40 b9` | ldr w8,[x21] | `FALL_THROUGH`
<a id="insn-00a8bae8"></a> `00a8bae8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00a8baec"></a> `00a8baec` | `60 5a 00 a9` | stp x0,x22,[x19] | `FALL_THROUGH`
<a id="insn-00a8baf0"></a> `00a8baf0` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00a8baf4"></a> `00a8baf4` | `7f 42 00 39` | strb wzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00a8baf8"></a> `00a8baf8` | `08 20 00 b9` | str w8,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00a8bafc"></a> `00a8bafc` | `b7 a2 40 a9` | ldp x23,x8,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-00a8bb00"></a> `00a8bb00` | `df 8e 02 f8` | str xzr,[x22, #0x28]! | `FALL_THROUGH`
<a id="insn-00a8bb04"></a> `00a8bb04` | `1f 7c 03 a9` | stp xzr,xzr,[x0, #0x30] | `FALL_THROUGH`
<a id="insn-00a8bb08"></a> `00a8bb08` | `18 01 17 eb` | subs x24,x8,x23 | `FALL_THROUGH`
<a id="insn-00a8bb0c"></a> `00a8bb0c` | `60 02 00 54` | b.eq 0x00a8bb58 | `CONDITIONAL_JUMP`
<a id="insn-00a8bb10"></a> `00a8bb10` | `08 ff 43 93` | asr x8,x24,#0x3 | `FALL_THROUGH`
<a id="insn-00a8bb14"></a> `00a8bb14` | `e9 f3 01 b2` | orr x9,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00a8bb18"></a> `00a8bb18` | `69 55 95 f2` | movk x9,#0xaaab | `FALL_THROUGH`
<a id="insn-00a8bb1c"></a> `00a8bb1c` | `08 7d 09 9b` | mul x8,x8,x9 | `FALL_THROUGH`
<a id="insn-00a8bb20"></a> `00a8bb20` | `e9 f3 01 b2` | orr x9,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00a8bb24"></a> `00a8bb24` | `69 55 95 f2` | movk x9,#0xaaab | `FALL_THROUGH`
<a id="insn-00a8bb28"></a> `00a8bb28` | `49 55 e1 f2` | movk x9,#0xaaa, LSL #48 | `FALL_THROUGH`
<a id="insn-00a8bb2c"></a> `00a8bb2c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00a8bb30"></a> `00a8bb30` | `62 02 00 54` | b.cs 0x00a8bb7c | `CONDITIONAL_JUMP`
<a id="insn-00a8bb34"></a> `00a8bb34` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00a8bb38"></a> `00a8bb38` | `ea 43 07 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00a8bb3c"></a> `00a8bb3c` | `16 00 18 8b` | add x22,x0,x24 | `FALL_THROUGH`
<a id="insn-00a8bb40"></a> `00a8bb40` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00a8bb44"></a> `00a8bb44` | `e2 03 18 aa` | mov x2,x24 | `FALL_THROUGH`
<a id="insn-00a8bb48"></a> `00a8bb48` | `80 82 02 a9` | stp x0,x0,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00a8bb4c"></a> `00a8bb4c` | `96 1e 00 f9` | str x22,[x20, #0x38] | `FALL_THROUGH`
<a id="insn-00a8bb50"></a> `00a8bb50` | `40 44 07 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00a8bb54"></a> `00a8bb54` | `96 1a 00 f9` | str x22,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00a8bb58"></a> `00a8bb58` | `a8 22 40 b9` | ldr w8,[x21, #0x20] | `FALL_THROUGH`
<a id="insn-00a8bb5c"></a> `00a8bb5c` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00a8bb60"></a> `00a8bb60` | `88 42 00 b9` | str w8,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00a8bb64"></a> `00a8bb64` | `69 42 00 39` | strb w9,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00a8bb68"></a> `00a8bb68` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00a8bb6c"></a> `00a8bb6c` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00a8bb70"></a> `00a8bb70` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a8bb74"></a> `00a8bb74` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00a8bb78"></a> `00a8bb78` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00a8bb7c"></a> `00a8bb7c` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00a8bb80"></a> `00a8bb80` | `da b4 ef 97` | bl 0x00678ee8 | `UNCONDITIONAL_CALL`
<a id="insn-00a8bb84"></a> `00a8bb84` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00a8bb88"></a> `00a8bb88` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00a8bb8c"></a> `00a8bb8c` | `88 00 00 b4` | cbz x8,0x00a8bb9c | `CONDITIONAL_JUMP`
<a id="insn-00a8bb90"></a> `00a8bb90` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00a8bb94"></a> `00a8bb94` | `88 1a 00 f9` | str x8,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00a8bb98"></a> `00a8bb98` | `da 43 07 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00a8bb9c"></a> `00a8bb9c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a8bba0"></a> `00a8bba0` | `03 00 00 94` | bl 0x00a8bbac | `UNCONDITIONAL_CALL`
<a id="insn-00a8bba4"></a> `00a8bba4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00a8bba8"></a> `00a8bba8` | `01 34 07 94` | bl 0x00c58bac | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00a8babc`](#insn-00a8babc) 範囲 `[['00a8babc', '00a8bb0f']]`
  - `CONDITIONAL_JUMP` [`00a8bb0c`](#insn-00a8bb0c) → [`00a8bb58`](#insn-00a8bb58)
  - `FALL_THROUGH` [`00a8bb0c`](#insn-00a8bb0c) → [`00a8bb10`](#insn-00a8bb10)
- ブロック [`00a8bb10`](#insn-00a8bb10) 範囲 `[['00a8bb10', '00a8bb33']]`
  - `CONDITIONAL_JUMP` [`00a8bb30`](#insn-00a8bb30) → [`00a8bb7c`](#insn-00a8bb7c)
  - `FALL_THROUGH` [`00a8bb30`](#insn-00a8bb30) → [`00a8bb34`](#insn-00a8bb34)
- ブロック [`00a8bb34`](#insn-00a8bb34) 範囲 `[['00a8bb34', '00a8bb57']]`
  - `FALL_THROUGH` [`00a8bb54`](#insn-00a8bb54) → [`00a8bb58`](#insn-00a8bb58)
- ブロック [`00a8bb58`](#insn-00a8bb58) 範囲 `[['00a8bb58', '00a8bb7b']]`
- ブロック [`00a8bb7c`](#insn-00a8bb7c) 範囲 `[['00a8bb7c', '00a8bb8f']]`
  - `CONDITIONAL_JUMP` [`00a8bb8c`](#insn-00a8bb8c) → [`00a8bb9c`](#insn-00a8bb9c)
  - `FALL_THROUGH` [`00a8bb8c`](#insn-00a8bb8c) → [`00a8bb90`](#insn-00a8bb90)
- ブロック [`00a8bb90`](#insn-00a8bb90) 範囲 `[['00a8bb90', '00a8bb9b']]`
  - `FALL_THROUGH` [`00a8bb98`](#insn-00a8bb98) → [`00a8bb9c`](#insn-00a8bb9c)
- ブロック [`00a8bb9c`](#insn-00a8bb9c) 範囲 `[['00a8bb9c', '00a8bbab']]`

## 命令位置別の参照

- [`00a8babc`](#insn-00a8babc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bac0`](#insn-00a8bac0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bac4`](#insn-00a8bac4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bac8`](#insn-00a8bac8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bae0`](#insn-00a8bae0) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00a8bb0c`](#insn-00a8bb0c) → [`00a8bb58`](#insn-00a8bb58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bb30`](#insn-00a8bb30) → [`00a8bb7c`](#insn-00a8bb7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bb38`](#insn-00a8bb38) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00a8bb50`](#insn-00a8bb50) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00a8bb68`](#insn-00a8bb68) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bb6c`](#insn-00a8bb6c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bb70`](#insn-00a8bb70) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bb74`](#insn-00a8bb74) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bb80`](#insn-00a8bb80) → [`00678ee8`](../00678/00678ee8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00678ee8` · 推定シンボル `None` · 推定型 `None`
- [`00a8bb8c`](#insn-00a8bb8c) → [`00a8bb9c`](#insn-00a8bb9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bb98`](#insn-00a8bb98) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00a8bba0`](#insn-00a8bba0) → [`00a8bbac`](00a8bbac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a8bbac` · 推定シンボル `None` · 推定型 `None`
- [`00a8bba8`](#insn-00a8bba8) → [`00c58bac`](../00c58/00c58bac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58bac` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00a8babc`](#insn-00a8babc)

~~~json
{
  "source": "00a8babc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bac0`](#insn-00a8bac0)

~~~json
{
  "source": "00a8bac0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bac4`](#insn-00a8bac4)

~~~json
{
  "source": "00a8bac4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bac8`](#insn-00a8bac8)

~~~json
{
  "source": "00a8bac8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bae0`](#insn-00a8bae0)

~~~json
{
  "source": "00a8bae0",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a8bb0c`](#insn-00a8bb0c)

~~~json
{
  "source": "00a8bb0c",
  "target": "00a8bb58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bb30`](#insn-00a8bb30)

~~~json
{
  "source": "00a8bb30",
  "target": "00a8bb7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bb38`](#insn-00a8bb38)

~~~json
{
  "source": "00a8bb38",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a8bb50`](#insn-00a8bb50)

~~~json
{
  "source": "00a8bb50",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a8bb68`](#insn-00a8bb68)

~~~json
{
  "source": "00a8bb68",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bb6c`](#insn-00a8bb6c)

~~~json
{
  "source": "00a8bb6c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bb70`](#insn-00a8bb70)

~~~json
{
  "source": "00a8bb70",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bb74`](#insn-00a8bb74)

~~~json
{
  "source": "00a8bb74",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bb80`](#insn-00a8bb80)

~~~json
{
  "source": "00a8bb80",
  "target": "00678ee8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a8bb8c`](#insn-00a8bb8c)

~~~json
{
  "source": "00a8bb8c",
  "target": "00a8bb9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bb98`](#insn-00a8bb98)

~~~json
{
  "source": "00a8bb98",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a8bba0`](#insn-00a8bba0)

~~~json
{
  "source": "00a8bba0",
  "target": "00a8bbac",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a8bba8`](#insn-00a8bba8)

~~~json
{
  "source": "00a8bba8",
  "target": "00c58bac",
  "target_space": "ram",
  "resolution": "function"
}
~~~

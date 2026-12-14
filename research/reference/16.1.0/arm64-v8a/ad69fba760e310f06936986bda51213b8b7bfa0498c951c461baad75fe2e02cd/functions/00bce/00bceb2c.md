# 00bceb2c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bcb1f0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb1f0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0073.md#compare-2cf62eb3a864f5b4b659c22def480874)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bceb2c",
  "name": "_ZN8firebase6FutureIbEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE",
  "size": 124,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "898b85df981ba48128b6a400ecc52621c48110dde1b163678ffea9be49e2998a",
  "source_text_sha256": "898b85df981ba48128b6a400ecc52621c48110dde1b163678ffea9be49e2998a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bceb2c",
        "00bceba7"
      ]
    ],
    "bytes_sha256": "52c0509ace60376dbd24bba2a6fca66704e92731618b430e5de2c625dcd1ed37",
    "instruction_count": 31,
    "instruction_bytes": 124,
    "body_bytes": 124,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

- [00c62570](../00c62/00c62570.md)

## 呼び出し先

- [00c5f8c0](../00c5f/00c5f8c0.md)
- [00c5fa40](../00c5f/00c5fa40.md)
- [00c5fa50](../00c5f/00c5fa50.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 629 bytes

~~~c

void _ZN8firebase6FutureIbEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE
               (long param_1,undefined8 param_2,undefined8 param_3)

{
  long lVar1;
  long *plVar2;
  
  _ZN8firebase5MutexC1ENS0_4ModeE(param_1,0);
  *(undefined8 *)(param_1 + 0x28) = param_2;
  lVar1 = param_1 + 0x30;
  _ZN8firebase12FutureHandleC1ERKS0_(lVar1,param_3);
  (**(code **)(**(long **)(param_1 + 0x28) + 0x10))(*(long **)(param_1 + 0x28),lVar1);
  _ZN8firebase12FutureHandle6DetachEv(lVar1);
  plVar2 = *(long **)(param_1 + 0x28);
  if (plVar2 != (long *)0x0) {
    (**(code **)(*plVar2 + 0x58))(plVar2,param_1);
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bceb2c"></a> `00bceb2c` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bceb30"></a> `00bceb30` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bceb34"></a> `00bceb34` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bceb38"></a> `00bceb38` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bceb3c"></a> `00bceb3c` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bceb40"></a> `00bceb40` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bceb44"></a> `00bceb44` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-00bceb48"></a> `00bceb48` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bceb4c"></a> `00bceb4c` | `5d 43 02 94` | bl 0x00c5f8c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bceb50"></a> `00bceb50` | `74 16 00 f9` | str x20,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bceb54"></a> `00bceb54` | `74 c2 00 91` | add x20,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00bceb58"></a> `00bceb58` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bceb5c"></a> `00bceb5c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bceb60"></a> `00bceb60` | `bc 43 02 94` | bl 0x00c5fa50 | `UNCONDITIONAL_CALL`
<a id="insn-00bceb64"></a> `00bceb64` | `60 16 40 f9` | ldr x0,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bceb68"></a> `00bceb68` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bceb6c"></a> `00bceb6c` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00bceb70"></a> `00bceb70` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bceb74"></a> `00bceb74` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bceb78"></a> `00bceb78` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bceb7c"></a> `00bceb7c` | `b1 43 02 94` | bl 0x00c5fa40 | `UNCONDITIONAL_CALL`
<a id="insn-00bceb80"></a> `00bceb80` | `60 16 40 f9` | ldr x0,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bceb84"></a> `00bceb84` | `a0 00 00 b4` | cbz x0,0x00bceb98 | `CONDITIONAL_JUMP`
<a id="insn-00bceb88"></a> `00bceb88` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bceb8c"></a> `00bceb8c` | `08 2d 40 f9` | ldr x8,[x8, #0x58] | `FALL_THROUGH`
<a id="insn-00bceb90"></a> `00bceb90` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bceb94"></a> `00bceb94` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bceb98"></a> `00bceb98` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bceb9c"></a> `00bceb9c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bceba0"></a> `00bceba0` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bceba4"></a> `00bceba4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bceb2c`](#insn-00bceb2c) 範囲 `[['00bceb2c', '00bceb87']]`
  - `CONDITIONAL_JUMP` [`00bceb84`](#insn-00bceb84) → [`00bceb98`](#insn-00bceb98)
  - `FALL_THROUGH` [`00bceb84`](#insn-00bceb84) → [`00bceb88`](#insn-00bceb88)
- ブロック [`00bceb88`](#insn-00bceb88) 範囲 `[['00bceb88', '00bceb97']]`
  - `FALL_THROUGH` [`00bceb94`](#insn-00bceb94) → [`00bceb98`](#insn-00bceb98)
- ブロック [`00bceb98`](#insn-00bceb98) 範囲 `[['00bceb98', '00bceba7']]`

## 命令位置別の参照

- [`00bceb2c`](#insn-00bceb2c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bceb30`](#insn-00bceb30) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bceb34`](#insn-00bceb34) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bceb4c`](#insn-00bceb4c) → [`00c5f8c0`](../00c5f/00c5f8c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8c0` · 推定シンボル `None` · 推定型 `None`
- [`00bceb60`](#insn-00bceb60) → [`00c5fa50`](../00c5f/00c5fa50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa50` · 推定シンボル `None` · 推定型 `None`
- [`00bceb7c`](#insn-00bceb7c) → [`00c5fa40`](../00c5f/00c5fa40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa40` · 推定シンボル `None` · 推定型 `None`
- [`00bceb84`](#insn-00bceb84) → [`00bceb98`](#insn-00bceb98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bceb98`](#insn-00bceb98) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bceb9c`](#insn-00bceb9c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bceb2c`](#insn-00bceb2c)

~~~json
{
  "source": "00bceb2c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bceb30`](#insn-00bceb30)

~~~json
{
  "source": "00bceb30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bceb34`](#insn-00bceb34)

~~~json
{
  "source": "00bceb34",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bceb4c`](#insn-00bceb4c)

~~~json
{
  "source": "00bceb4c",
  "target": "00c5f8c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bceb60`](#insn-00bceb60)

~~~json
{
  "source": "00bceb60",
  "target": "00c5fa50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bceb7c`](#insn-00bceb7c)

~~~json
{
  "source": "00bceb7c",
  "target": "00c5fa40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bceb84`](#insn-00bceb84)

~~~json
{
  "source": "00bceb84",
  "target": "00bceb98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bceb98`](#insn-00bceb98)

~~~json
{
  "source": "00bceb98",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bceb9c`](#insn-00bceb9c)

~~~json
{
  "source": "00bceb9c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

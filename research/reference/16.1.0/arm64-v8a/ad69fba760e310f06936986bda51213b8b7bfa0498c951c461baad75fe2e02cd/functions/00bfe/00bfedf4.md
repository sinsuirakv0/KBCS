# 00bfedf4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfb4b8`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb4b8.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-e31deae094fd1096e8712989e5bdeba8)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfedf4",
  "name": "_ZNSt6__ndk115recursive_mutexC1Ev",
  "size": 164,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b6415e567f456f3b7c82d322923fe0faef7832cfacbc83e4dd289f1715701199",
  "source_text_sha256": "b6415e567f456f3b7c82d322923fe0faef7832cfacbc83e4dd289f1715701199",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfedf4",
        "00bfee97"
      ]
    ],
    "bytes_sha256": "b3c9aee5bfd62a84a68f9ff795df1182645ed36acf89264f56fc43af0e9997f0",
    "instruction_count": 41,
    "instruction_bytes": 164,
    "body_bytes": 164,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5ed10](../00c5e/00c5ed10.md)

## 呼び出し先

- [00c5cd70](../00c5c/00c5cd70.md)
- [00c602e0](../00c60/00c602e0.md)
- [00c60ad0](../00c60/00c60ad0.md)
- [00c60ae0](../00c60/00c60ae0.md)
- [00c60af0](../00c60/00c60af0.md)
- [00c60b00](../00c60/00c60b00.md)

## 関連文字列（未確認候補）

~~~text
"recursive_mutex constructor failed"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 784 bytes

~~~c

void _ZNSt6__ndk115recursive_mutexC1Ev(pthread_mutex_t *param_1)

{
  int iVar1;
  int local_2c;
  pthread_mutexattr_t apStack_28 [2];
  
  local_2c = pthread_mutexattr_init(apStack_28);
  if (local_2c == 0) {
    local_2c = pthread_mutexattr_settype(apStack_28,1);
    if (local_2c == 0) {
      local_2c = pthread_mutex_init(param_1,apStack_28);
      iVar1 = pthread_mutexattr_destroy(apStack_28);
      if (local_2c == 0) {
        if (iVar1 == 0) {
          return;
        }
        pthread_mutex_destroy(param_1);
        local_2c = iVar1;
      }
    }
    else {
      pthread_mutexattr_destroy(apStack_28);
    }
  }
                    /* WARNING: Subroutine does not return */
  _ZNSt6__ndk120__throw_system_errorEiPKc(local_2c,"recursive_mutex constructor failed");
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfedf4"></a> `00bfedf4` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfedf8"></a> `00bfedf8` | `ff c3 00 d1` | sub sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfedfc"></a> `00bfedfc` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfee00"></a> `00bfee00` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfee04"></a> `00bfee04` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfee08"></a> `00bfee08` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfee0c"></a> `00bfee0c` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfee10"></a> `00bfee10` | `38 87 01 94` | bl 0x00c60af0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfee14"></a> `00bfee14` | `40 02 00 35` | cbnz w0,0x00bfee5c | `CONDITIONAL_JUMP`
<a id="insn-00bfee18"></a> `00bfee18` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfee1c"></a> `00bfee1c` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00bfee20"></a> `00bfee20` | `38 87 01 94` | bl 0x00c60b00 | `UNCONDITIONAL_CALL`
<a id="insn-00bfee24"></a> `00bfee24` | `00 02 00 35` | cbnz w0,0x00bfee64 | `CONDITIONAL_JUMP`
<a id="insn-00bfee28"></a> `00bfee28` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfee2c"></a> `00bfee2c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfee30"></a> `00bfee30` | `28 87 01 94` | bl 0x00c60ad0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfee34"></a> `00bfee34` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00bfee38"></a> `00bfee38` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfee3c"></a> `00bfee3c` | `29 87 01 94` | bl 0x00c60ae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfee40"></a> `00bfee40` | `b4 01 00 35` | cbnz w20,0x00bfee74 | `CONDITIONAL_JUMP`
<a id="insn-00bfee44"></a> `00bfee44` | `c0 01 00 35` | cbnz w0,0x00bfee7c | `CONDITIONAL_JUMP`
<a id="insn-00bfee48"></a> `00bfee48` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfee4c"></a> `00bfee4c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfee50"></a> `00bfee50` | `ff c3 00 91` | add sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfee54"></a> `00bfee54` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfee58"></a> `00bfee58` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfee5c"></a> `00bfee5c` | `e0 07 00 b9` | str w0,[sp, #0x4] | `FALL_THROUGH`
<a id="insn-00bfee60"></a> `00bfee60` | `0a 00 00 14` | b 0x00bfee88 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfee64"></a> `00bfee64` | `e0 07 00 b9` | str w0,[sp, #0x4] | `FALL_THROUGH`
<a id="insn-00bfee68"></a> `00bfee68` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfee6c"></a> `00bfee6c` | `1d 87 01 94` | bl 0x00c60ae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfee70"></a> `00bfee70` | `06 00 00 14` | b 0x00bfee88 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfee74"></a> `00bfee74` | `f4 07 00 b9` | str w20,[sp, #0x4] | `FALL_THROUGH`
<a id="insn-00bfee78"></a> `00bfee78` | `04 00 00 14` | b 0x00bfee88 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfee7c"></a> `00bfee7c` | `e0 07 00 b9` | str w0,[sp, #0x4] | `FALL_THROUGH`
<a id="insn-00bfee80"></a> `00bfee80` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfee84"></a> `00bfee84` | `17 85 01 94` | bl 0x00c602e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfee88"></a> `00bfee88` | `e0 07 40 b9` | ldr w0,[sp, #0x4] | `FALL_THROUGH`
<a id="insn-00bfee8c"></a> `00bfee8c` | `41 b5 ff f0` | adrp x1,0x2a9000 | `FALL_THROUGH`
<a id="insn-00bfee90"></a> `00bfee90` | `21 4c 16 91` | add x1,x1,#0x593 | `FALL_THROUGH`
<a id="insn-00bfee94"></a> `00bfee94` | `b7 77 01 94` | bl 0x00c5cd70 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfedf4`](#insn-00bfedf4) 範囲 `[['00bfedf4', '00bfee17']]`
  - `CONDITIONAL_JUMP` [`00bfee14`](#insn-00bfee14) → [`00bfee5c`](#insn-00bfee5c)
  - `FALL_THROUGH` [`00bfee14`](#insn-00bfee14) → [`00bfee18`](#insn-00bfee18)
- ブロック [`00bfee18`](#insn-00bfee18) 範囲 `[['00bfee18', '00bfee27']]`
  - `CONDITIONAL_JUMP` [`00bfee24`](#insn-00bfee24) → [`00bfee64`](#insn-00bfee64)
  - `FALL_THROUGH` [`00bfee24`](#insn-00bfee24) → [`00bfee28`](#insn-00bfee28)
- ブロック [`00bfee28`](#insn-00bfee28) 範囲 `[['00bfee28', '00bfee43']]`
  - `CONDITIONAL_JUMP` [`00bfee40`](#insn-00bfee40) → [`00bfee74`](#insn-00bfee74)
  - `FALL_THROUGH` [`00bfee40`](#insn-00bfee40) → [`00bfee44`](#insn-00bfee44)
- ブロック [`00bfee44`](#insn-00bfee44) 範囲 `[['00bfee44', '00bfee47']]`
  - `CONDITIONAL_JUMP` [`00bfee44`](#insn-00bfee44) → [`00bfee7c`](#insn-00bfee7c)
  - `FALL_THROUGH` [`00bfee44`](#insn-00bfee44) → [`00bfee48`](#insn-00bfee48)
- ブロック [`00bfee48`](#insn-00bfee48) 範囲 `[['00bfee48', '00bfee5b']]`
- ブロック [`00bfee5c`](#insn-00bfee5c) 範囲 `[['00bfee5c', '00bfee63']]`
  - `UNCONDITIONAL_JUMP` [`00bfee60`](#insn-00bfee60) → [`00bfee88`](#insn-00bfee88)
- ブロック [`00bfee64`](#insn-00bfee64) 範囲 `[['00bfee64', '00bfee73']]`
  - `UNCONDITIONAL_JUMP` [`00bfee70`](#insn-00bfee70) → [`00bfee88`](#insn-00bfee88)
- ブロック [`00bfee74`](#insn-00bfee74) 範囲 `[['00bfee74', '00bfee7b']]`
  - `UNCONDITIONAL_JUMP` [`00bfee78`](#insn-00bfee78) → [`00bfee88`](#insn-00bfee88)
- ブロック [`00bfee7c`](#insn-00bfee7c) 範囲 `[['00bfee7c', '00bfee87']]`
  - `FALL_THROUGH` [`00bfee84`](#insn-00bfee84) → [`00bfee88`](#insn-00bfee88)
- ブロック [`00bfee88`](#insn-00bfee88) 範囲 `[['00bfee88', '00bfee97']]`

## 命令位置別の参照

- [`00bfedfc`](#insn-00bfedfc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee00`](#insn-00bfee00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee10`](#insn-00bfee10) → [`00c60af0`](../00c60/00c60af0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60af0` · 推定シンボル `None` · 推定型 `None`
- [`00bfee14`](#insn-00bfee14) → [`00bfee5c`](#insn-00bfee5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee20`](#insn-00bfee20) → [`00c60b00`](../00c60/00c60b00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60b00` · 推定シンボル `None` · 推定型 `None`
- [`00bfee24`](#insn-00bfee24) → [`00bfee64`](#insn-00bfee64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee30`](#insn-00bfee30) → [`00c60ad0`](../00c60/00c60ad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60ad0` · 推定シンボル `None` · 推定型 `None`
- [`00bfee3c`](#insn-00bfee3c) → [`00c60ae0`](../00c60/00c60ae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60ae0` · 推定シンボル `None` · 推定型 `None`
- [`00bfee40`](#insn-00bfee40) → [`00bfee74`](#insn-00bfee74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee44`](#insn-00bfee44) → [`00bfee7c`](#insn-00bfee7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee48`](#insn-00bfee48) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee4c`](#insn-00bfee4c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee5c`](#insn-00bfee5c) → `Stack[-0x2c]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee60`](#insn-00bfee60) → [`00bfee88`](#insn-00bfee88) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee64`](#insn-00bfee64) → `Stack[-0x2c]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee6c`](#insn-00bfee6c) → [`00c60ae0`](../00c60/00c60ae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60ae0` · 推定シンボル `None` · 推定型 `None`
- [`00bfee70`](#insn-00bfee70) → [`00bfee88`](#insn-00bfee88) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee74`](#insn-00bfee74) → `Stack[-0x2c]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee78`](#insn-00bfee78) → [`00bfee88`](#insn-00bfee88) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee7c`](#insn-00bfee7c) → `Stack[-0x2c]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee84`](#insn-00bfee84) → [`00c602e0`](../00c60/00c602e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c602e0` · 推定シンボル `None` · 推定型 `None`
- [`00bfee88`](#insn-00bfee88) → `Stack[-0x2c]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee90`](#insn-00bfee90) → `002a9593`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bfee94`](#insn-00bfee94) → [`00c5cd70`](../00c5c/00c5cd70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd70` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfedfc`](#insn-00bfedfc)

~~~json
{
  "source": "00bfedfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee00`](#insn-00bfee00)

~~~json
{
  "source": "00bfee00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee10`](#insn-00bfee10)

~~~json
{
  "source": "00bfee10",
  "target": "00c60af0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfee14`](#insn-00bfee14)

~~~json
{
  "source": "00bfee14",
  "target": "00bfee5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee20`](#insn-00bfee20)

~~~json
{
  "source": "00bfee20",
  "target": "00c60b00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfee24`](#insn-00bfee24)

~~~json
{
  "source": "00bfee24",
  "target": "00bfee64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee30`](#insn-00bfee30)

~~~json
{
  "source": "00bfee30",
  "target": "00c60ad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfee3c`](#insn-00bfee3c)

~~~json
{
  "source": "00bfee3c",
  "target": "00c60ae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfee40`](#insn-00bfee40)

~~~json
{
  "source": "00bfee40",
  "target": "00bfee74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee44`](#insn-00bfee44)

~~~json
{
  "source": "00bfee44",
  "target": "00bfee7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee48`](#insn-00bfee48)

~~~json
{
  "source": "00bfee48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee4c`](#insn-00bfee4c)

~~~json
{
  "source": "00bfee4c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee5c`](#insn-00bfee5c)

~~~json
{
  "source": "00bfee5c",
  "target": "Stack[-0x2c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee60`](#insn-00bfee60)

~~~json
{
  "source": "00bfee60",
  "target": "00bfee88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee64`](#insn-00bfee64)

~~~json
{
  "source": "00bfee64",
  "target": "Stack[-0x2c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee6c`](#insn-00bfee6c)

~~~json
{
  "source": "00bfee6c",
  "target": "00c60ae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfee70`](#insn-00bfee70)

~~~json
{
  "source": "00bfee70",
  "target": "00bfee88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee74`](#insn-00bfee74)

~~~json
{
  "source": "00bfee74",
  "target": "Stack[-0x2c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee78`](#insn-00bfee78)

~~~json
{
  "source": "00bfee78",
  "target": "00bfee88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee7c`](#insn-00bfee7c)

~~~json
{
  "source": "00bfee7c",
  "target": "Stack[-0x2c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee84`](#insn-00bfee84)

~~~json
{
  "source": "00bfee84",
  "target": "00c602e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfee88`](#insn-00bfee88)

~~~json
{
  "source": "00bfee88",
  "target": "Stack[-0x2c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee90`](#insn-00bfee90)

~~~json
{
  "source": "00bfee90",
  "target": "002a9593",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a9593",
  "offset": 0,
  "size": 35,
  "datatype": "string",
  "bytes": "7265637572736976655f6d7574657820636f6e7374727563746f72206661696c",
  "capture_start": "002a9593",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bfee94`](#insn-00bfee94)

~~~json
{
  "source": "00bfee94",
  "target": "00c5cd70",
  "target_space": "ram",
  "resolution": "function"
}
~~~

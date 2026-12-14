# 00bfef9c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfb660`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb660.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-2dbe4729ff91e3c291f5eedcb70a0e5e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfef9c",
  "name": "_ZNSt6__ndk111timed_mutex4lockEv",
  "size": 140,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7d70b7dcaaeef944381f6fbfbe62dd59a057fe84765eb0022aa17f34dc3b2806",
  "source_text_sha256": "7d70b7dcaaeef944381f6fbfbe62dd59a057fe84765eb0022aa17f34dc3b2806",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfef9c",
        "00bff027"
      ]
    ],
    "bytes_sha256": "29e7f9b42cf2e280dbbcf3077fe8f60bfc29711b0782c5aa679c1cb6ae898634",
    "instruction_count": 35,
    "instruction_bytes": 140,
    "body_bytes": 140,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cd70](../00c5c/00c5cd70.md)
- [00c5d0d0](../00c5d/00c5d0d0.md)
- [00c602f0](../00c60/00c602f0.md)
- [00c60300](../00c60/00c60300.md)

## 関連文字列（未確認候補）

~~~text
"mutex lock failed"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 884 bytes

~~~c

ulong _ZNSt6__ndk111timed_mutex4lockEv(pthread_mutex_t *param_1)

{
  int iVar1;
  uint uVar2;
  ulong uVar3;
  pthread_mutex_t *local_30;
  char local_28;
  
  local_28 = '\x01';
  local_30 = param_1;
  iVar1 = pthread_mutex_lock(param_1);
  if (iVar1 != 0) {
                    /* WARNING: Subroutine does not return */
    _ZNSt6__ndk120__throw_system_errorEiPKc(iVar1,"mutex lock failed");
  }
  if ((*(byte *)((long)param_1 + 0x58) & 1) == 0) {
    *(undefined1 *)((long)param_1 + 0x58) = 1;
  }
  else {
    do {
      uVar3 = _ZNSt6__ndk118condition_variable4waitERNS_11unique_lockINS_5mutexEEE
                        (param_1 + 1,&local_30);
    } while ((*(byte *)((long)param_1 + 0x58) & 1) != 0);
    *(undefined1 *)((long)param_1 + 0x58) = 1;
    if (local_28 == '\0') {
      return uVar3;
    }
  }
  uVar2 = pthread_mutex_unlock(local_30);
  return (ulong)uVar2;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfef9c"></a> `00bfef9c` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfefa0"></a> `00bfefa0` | `ff c3 00 d1` | sub sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfefa4"></a> `00bfefa4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfefa8"></a> `00bfefa8` | `f3 13 00 f9` | str x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfefac"></a> `00bfefac` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfefb0"></a> `00bfefb0` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfefb4"></a> `00bfefb4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfefb8"></a> `00bfefb8` | `e0 03 00 f9` | str x0,[sp] | `FALL_THROUGH`
<a id="insn-00bfefbc"></a> `00bfefbc` | `e8 23 00 39` | strb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfefc0"></a> `00bfefc0` | `cc 84 01 94` | bl 0x00c602f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfefc4"></a> `00bfefc4` | `c0 02 00 35` | cbnz w0,0x00bff01c | `CONDITIONAL_JUMP`
<a id="insn-00bfefc8"></a> `00bfefc8` | `68 62 41 39` | ldrb w8,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00bfefcc"></a> `00bfefcc` | `68 01 00 36` | tbz w8,#0x0,0x00bfeff8 | `CONDITIONAL_JUMP`
<a id="insn-00bfefd0"></a> `00bfefd0` | `60 a2 00 91` | add x0,x19,#0x28 | `FALL_THROUGH`
<a id="insn-00bfefd4"></a> `00bfefd4` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bfefd8"></a> `00bfefd8` | `3e 78 01 94` | bl 0x00c5d0d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfefdc"></a> `00bfefdc` | `68 62 41 39` | ldrb w8,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00bfefe0"></a> `00bfefe0` | `88 ff 07 37` | tbnz w8,#0x0,0x00bfefd0 | `CONDITIONAL_JUMP`
<a id="insn-00bfefe4"></a> `00bfefe4` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfefe8"></a> `00bfefe8` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bfefec"></a> `00bfefec` | `69 62 01 39` | strb w9,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00bfeff0"></a> `00bfeff0` | `88 00 00 35` | cbnz w8,0x00bff000 | `CONDITIONAL_JUMP`
<a id="insn-00bfeff4"></a> `00bfeff4` | `05 00 00 14` | b 0x00bff008 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfeff8"></a> `00bfeff8` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfeffc"></a> `00bfeffc` | `68 62 01 39` | strb w8,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00bff000"></a> `00bff000` | `e0 03 40 f9` | ldr x0,[sp] | `FALL_THROUGH`
<a id="insn-00bff004"></a> `00bff004` | `bf 84 01 94` | bl 0x00c60300 | `UNCONDITIONAL_CALL`
<a id="insn-00bff008"></a> `00bff008` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bff00c"></a> `00bff00c` | `f3 13 40 f9` | ldr x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bff010"></a> `00bff010` | `ff c3 00 91` | add sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bff014"></a> `00bff014` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bff018"></a> `00bff018` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bff01c"></a> `00bff01c` | `81 b5 ff f0` | adrp x1,0x2b2000 | `FALL_THROUGH`
<a id="insn-00bff020"></a> `00bff020` | `21 40 11 91` | add x1,x1,#0x450 | `FALL_THROUGH`
<a id="insn-00bff024"></a> `00bff024` | `53 77 01 94` | bl 0x00c5cd70 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfef9c`](#insn-00bfef9c) 範囲 `[['00bfef9c', '00bfefc7']]`
  - `CONDITIONAL_JUMP` [`00bfefc4`](#insn-00bfefc4) → [`00bff01c`](#insn-00bff01c)
  - `FALL_THROUGH` [`00bfefc4`](#insn-00bfefc4) → [`00bfefc8`](#insn-00bfefc8)
- ブロック [`00bfefc8`](#insn-00bfefc8) 範囲 `[['00bfefc8', '00bfefcf']]`
  - `CONDITIONAL_JUMP` [`00bfefcc`](#insn-00bfefcc) → [`00bfeff8`](#insn-00bfeff8)
  - `FALL_THROUGH` [`00bfefcc`](#insn-00bfefcc) → [`00bfefd0`](#insn-00bfefd0)
- ブロック [`00bfefd0`](#insn-00bfefd0) 範囲 `[['00bfefd0', '00bfefe3']]`
  - `CONDITIONAL_JUMP` [`00bfefe0`](#insn-00bfefe0) → [`00bfefd0`](#insn-00bfefd0)
  - `FALL_THROUGH` [`00bfefe0`](#insn-00bfefe0) → [`00bfefe4`](#insn-00bfefe4)
- ブロック [`00bfefe4`](#insn-00bfefe4) 範囲 `[['00bfefe4', '00bfeff3']]`
  - `CONDITIONAL_JUMP` [`00bfeff0`](#insn-00bfeff0) → [`00bff000`](#insn-00bff000)
  - `FALL_THROUGH` [`00bfeff0`](#insn-00bfeff0) → [`00bfeff4`](#insn-00bfeff4)
- ブロック [`00bfeff4`](#insn-00bfeff4) 範囲 `[['00bfeff4', '00bfeff7']]`
  - `UNCONDITIONAL_JUMP` [`00bfeff4`](#insn-00bfeff4) → [`00bff008`](#insn-00bff008)
- ブロック [`00bfeff8`](#insn-00bfeff8) 範囲 `[['00bfeff8', '00bfefff']]`
  - `FALL_THROUGH` [`00bfeffc`](#insn-00bfeffc) → [`00bff000`](#insn-00bff000)
- ブロック [`00bff000`](#insn-00bff000) 範囲 `[['00bff000', '00bff007']]`
  - `FALL_THROUGH` [`00bff004`](#insn-00bff004) → [`00bff008`](#insn-00bff008)
- ブロック [`00bff008`](#insn-00bff008) 範囲 `[['00bff008', '00bff01b']]`
- ブロック [`00bff01c`](#insn-00bff01c) 範囲 `[['00bff01c', '00bff027']]`

## 命令位置別の参照

- [`00bfefa4`](#insn-00bfefa4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfefa8`](#insn-00bfefa8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfefb8`](#insn-00bfefb8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfefbc`](#insn-00bfefbc) → `Stack[-0x28]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfefc0`](#insn-00bfefc0) → [`00c602f0`](../00c60/00c602f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c602f0` · 推定シンボル `None` · 推定型 `None`
- [`00bfefc4`](#insn-00bfefc4) → [`00bff01c`](#insn-00bff01c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfefcc`](#insn-00bfefcc) → [`00bfeff8`](#insn-00bfeff8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfefd8`](#insn-00bfefd8) → [`00c5d0d0`](../00c5d/00c5d0d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d0d0` · 推定シンボル `None` · 推定型 `None`
- [`00bfefe0`](#insn-00bfefe0) → [`00bfefd0`](#insn-00bfefd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfefe4`](#insn-00bfefe4) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfeff0`](#insn-00bfeff0) → [`00bff000`](#insn-00bff000) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfeff4`](#insn-00bfeff4) → [`00bff008`](#insn-00bff008) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff000`](#insn-00bff000) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff004`](#insn-00bff004) → [`00c60300`](../00c60/00c60300.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60300` · 推定シンボル `None` · 推定型 `None`
- [`00bff008`](#insn-00bff008) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff00c`](#insn-00bff00c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff020`](#insn-00bff020) → `002b2450`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bff024`](#insn-00bff024) → [`00c5cd70`](../00c5c/00c5cd70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd70` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfefa4`](#insn-00bfefa4)

~~~json
{
  "source": "00bfefa4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfefa8`](#insn-00bfefa8)

~~~json
{
  "source": "00bfefa8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfefb8`](#insn-00bfefb8)

~~~json
{
  "source": "00bfefb8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfefbc`](#insn-00bfefbc)

~~~json
{
  "source": "00bfefbc",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfefc0`](#insn-00bfefc0)

~~~json
{
  "source": "00bfefc0",
  "target": "00c602f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfefc4`](#insn-00bfefc4)

~~~json
{
  "source": "00bfefc4",
  "target": "00bff01c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfefcc`](#insn-00bfefcc)

~~~json
{
  "source": "00bfefcc",
  "target": "00bfeff8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfefd8`](#insn-00bfefd8)

~~~json
{
  "source": "00bfefd8",
  "target": "00c5d0d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfefe0`](#insn-00bfefe0)

~~~json
{
  "source": "00bfefe0",
  "target": "00bfefd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfefe4`](#insn-00bfefe4)

~~~json
{
  "source": "00bfefe4",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfeff0`](#insn-00bfeff0)

~~~json
{
  "source": "00bfeff0",
  "target": "00bff000",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfeff4`](#insn-00bfeff4)

~~~json
{
  "source": "00bfeff4",
  "target": "00bff008",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff000`](#insn-00bff000)

~~~json
{
  "source": "00bff000",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff004`](#insn-00bff004)

~~~json
{
  "source": "00bff004",
  "target": "00c60300",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bff008`](#insn-00bff008)

~~~json
{
  "source": "00bff008",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff00c`](#insn-00bff00c)

~~~json
{
  "source": "00bff00c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff020`](#insn-00bff020)

~~~json
{
  "source": "00bff020",
  "target": "002b2450",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b2450",
  "offset": 0,
  "size": 18,
  "datatype": "string",
  "bytes": "6d75746578206c6f636b206661696c656400",
  "capture_start": "002b2450",
  "capture_bytes": 18,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bff024`](#insn-00bff024)

~~~json
{
  "source": "00bff024",
  "target": "00c5cd70",
  "target_space": "ram",
  "resolution": "function"
}
~~~

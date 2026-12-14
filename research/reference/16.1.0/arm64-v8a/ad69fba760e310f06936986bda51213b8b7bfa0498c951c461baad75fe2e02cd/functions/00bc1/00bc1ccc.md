# 00bc1ccc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bbe390`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe390.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0072.md#compare-ac810738699308c3a8a390629f126862)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bc1ccc",
  "name": "_ZN8firebase9messaging21DeleteTokenLastResultEv",
  "size": 168,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "3985eae33b40904bd8bea9b0c09fb09263a718ac3647e7941f828a47b9ae4dc3",
  "source_text_sha256": "3985eae33b40904bd8bea9b0c09fb09263a718ac3647e7941f828a47b9ae4dc3",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bc1ccc",
        "00bc1d73"
      ]
    ],
    "bytes_sha256": "a489f703e215cc06fe37373fdff316aa10e42ed7b1df988906099b5799df4515",
    "instruction_count": 42,
    "instruction_bytes": 168,
    "body_bytes": 168,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5f650](../00c5f/00c5f650.md)
- [00c5f660](../00c5f/00c5f660.md)
- [00c5f830](../00c5f/00c5f830.md)
- [00c5f8c0](../00c5f/00c5f8c0.md)
- [00c5f9a0](../00c5f/00c5f9a0.md)
- [00c5fa60](../00c5f/00c5fa60.md)
- [00c5fc50](../00c5f/00c5fc50.md)
- [00c61ec0](../00c61/00c61ec0.md)

## 関連文字列（未確認候補）

~~~text
"internal::IsInitialized()"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1583 bytes

~~~c

void _ZN8firebase9messaging21DeleteTokenLastResultEv(long param_1)

{
  long lVar1;
  long lVar2;
  
                    /* catch() { ... } // from try @ 00bc1c88 with catch @ 00bc1ce0 */
                    /* catch() { ... } // from try @ 00bc1c6c with catch @ 00bc1ce4 */
                    /* catch() { ... } // from try @ 00bc1a1c with catch @ 00bc1ce8 */
  if (DAT_01156510 == 0) {
    _ZN8firebase9LogAssertEPKcz("internal::IsInitialized()");
    _ZN8firebase5MutexC1ENS0_4ModeE(param_1,0);
    *(undefined8 *)(param_1 + 0x28) = 0;
    _ZN8firebase12FutureHandleC1EmPNS_6detail18FutureApiInterfaceE(param_1 + 0x30,0,0);
  }
  else {
                    /* catch() { ... } // from try @ 00bc1c50 with catch @ 00bc1cec
                       catch() { ... } // from try @ 00bc1ca4 with catch @ 00bc1cec */
    lVar1 = _ZN8firebase9messaging10FutureData3GetEv();
                    /* catch() { ... } // from try @ 00bc1b08 with catch @ 00bc1cf0 */
    _ZN8firebase5Mutex7AcquireEv(lVar1 + 8);
    lVar2 = *(long *)(lVar1 + 0x50);
    _ZN8firebase5Mutex7ReleaseEv(lVar1 + 8);
    _ZN8firebase5MutexC1ENS0_4ModeE(param_1,0);
                    /* catch() { ... } // from try @ 00bc1d74 with catch @ 00bc1d1c */
    *(undefined8 *)(param_1 + 0x28) = 0;
    _ZN8firebase12FutureHandleC2Ev(param_1 + 0x30);
    _ZN8firebase10FutureBaseaSERKS0_(param_1,lVar2 + 0x100);
  }
                    /* try { // try from 00bc1d64 to 00cc1d6b has its CatchHandler @ 00bc1dd4 */
                    /* try { // try from 00bc1d6c to 00cc1d73 has its CatchHandler @ 00bc1dc4 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bc1ccc"></a> `00bc1ccc` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bc1cd0"></a> `00bc1cd0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc1cd4"></a> `00bc1cd4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bc1cd8"></a> `00bc1cd8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bc1cdc"></a> `00bc1cdc` | `a9 2c 00 b0` | adrp x9,0x1156000 | `FALL_THROUGH`
<a id="insn-00bc1ce0"></a> `00bc1ce0` | `29 89 42 f9` | ldr x9,[x9, #0x510] | `FALL_THROUGH`
<a id="insn-00bc1ce4"></a> `00bc1ce4` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bc1ce8"></a> `00bc1ce8` | `89 02 00 b4` | cbz x9,0x00bc1d38 | `CONDITIONAL_JUMP`
<a id="insn-00bc1cec"></a> `00bc1cec` | `75 80 02 94` | bl 0x00c61ec0 | `UNCONDITIONAL_CALL`
<a id="insn-00bc1cf0"></a> `00bc1cf0` | `15 20 00 91` | add x21,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00bc1cf4"></a> `00bc1cf4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bc1cf8"></a> `00bc1cf8` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bc1cfc"></a> `00bc1cfc` | `55 76 02 94` | bl 0x00c5f650 | `UNCONDITIONAL_CALL`
<a id="insn-00bc1d00"></a> `00bc1d00` | `96 2a 40 f9` | ldr x22,[x20, #0x50] | `FALL_THROUGH`
<a id="insn-00bc1d04"></a> `00bc1d04` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bc1d08"></a> `00bc1d08` | `56 76 02 94` | bl 0x00c5f660 | `UNCONDITIONAL_CALL`
<a id="insn-00bc1d0c"></a> `00bc1d0c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bc1d10"></a> `00bc1d10` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bc1d14"></a> `00bc1d14` | `eb 76 02 94` | bl 0x00c5f8c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bc1d18"></a> `00bc1d18` | `74 c2 00 91` | add x20,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00bc1d1c"></a> `00bc1d1c` | `7f 16 00 f9` | str xzr,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bc1d20"></a> `00bc1d20` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc1d24"></a> `00bc1d24` | `4f 77 02 94` | bl 0x00c5fa60 | `UNCONDITIONAL_CALL`
<a id="insn-00bc1d28"></a> `00bc1d28` | `c1 02 04 91` | add x1,x22,#0x100 | `FALL_THROUGH`
<a id="insn-00bc1d2c"></a> `00bc1d2c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bc1d30"></a> `00bc1d30` | `1c 77 02 94` | bl 0x00c5f9a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bc1d34"></a> `00bc1d34` | `0c 00 00 14` | b 0x00bc1d64 | `UNCONDITIONAL_JUMP`
<a id="insn-00bc1d38"></a> `00bc1d38` | `00 b7 ff d0` | adrp x0,0x2a3000 | `FALL_THROUGH`
<a id="insn-00bc1d3c"></a> `00bc1d3c` | `00 9c 15 91` | add x0,x0,#0x567 | `FALL_THROUGH`
<a id="insn-00bc1d40"></a> `00bc1d40` | `c4 77 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bc1d44"></a> `00bc1d44` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bc1d48"></a> `00bc1d48` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bc1d4c"></a> `00bc1d4c` | `dd 76 02 94` | bl 0x00c5f8c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bc1d50"></a> `00bc1d50` | `60 c2 00 91` | add x0,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00bc1d54"></a> `00bc1d54` | `7f 16 00 f9` | str xzr,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bc1d58"></a> `00bc1d58` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-00bc1d5c"></a> `00bc1d5c` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bc1d60"></a> `00bc1d60` | `b4 76 02 94` | bl 0x00c5f830 | `UNCONDITIONAL_CALL`
<a id="insn-00bc1d64"></a> `00bc1d64` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bc1d68"></a> `00bc1d68` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc1d6c"></a> `00bc1d6c` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bc1d70"></a> `00bc1d70` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bc1ccc`](#insn-00bc1ccc) 範囲 `[['00bc1ccc', '00bc1cdf']]`
  - `FALL_THROUGH` [`00bc1cdc`](#insn-00bc1cdc) → [`00bc1ce0`](#insn-00bc1ce0)
- ブロック [`00bc1ce0`](#insn-00bc1ce0) 範囲 `[['00bc1ce0', '00bc1ce3']]`
  - `FALL_THROUGH` [`00bc1ce0`](#insn-00bc1ce0) → [`00bc1ce4`](#insn-00bc1ce4)
- ブロック [`00bc1ce4`](#insn-00bc1ce4) 範囲 `[['00bc1ce4', '00bc1ce7']]`
  - `FALL_THROUGH` [`00bc1ce4`](#insn-00bc1ce4) → [`00bc1ce8`](#insn-00bc1ce8)
- ブロック [`00bc1ce8`](#insn-00bc1ce8) 範囲 `[['00bc1ce8', '00bc1ceb']]`
  - `CONDITIONAL_JUMP` [`00bc1ce8`](#insn-00bc1ce8) → [`00bc1d38`](#insn-00bc1d38)
  - `FALL_THROUGH` [`00bc1ce8`](#insn-00bc1ce8) → [`00bc1cec`](#insn-00bc1cec)
- ブロック [`00bc1cec`](#insn-00bc1cec) 範囲 `[['00bc1cec', '00bc1cef']]`
  - `FALL_THROUGH` [`00bc1cec`](#insn-00bc1cec) → [`00bc1cf0`](#insn-00bc1cf0)
- ブロック [`00bc1cf0`](#insn-00bc1cf0) 範囲 `[['00bc1cf0', '00bc1d1b']]`
  - `FALL_THROUGH` [`00bc1d18`](#insn-00bc1d18) → [`00bc1d1c`](#insn-00bc1d1c)
- ブロック [`00bc1d1c`](#insn-00bc1d1c) 範囲 `[['00bc1d1c', '00bc1d37']]`
  - `UNCONDITIONAL_JUMP` [`00bc1d34`](#insn-00bc1d34) → [`00bc1d64`](#insn-00bc1d64)
- ブロック [`00bc1d38`](#insn-00bc1d38) 範囲 `[['00bc1d38', '00bc1d63']]`
  - `FALL_THROUGH` [`00bc1d60`](#insn-00bc1d60) → [`00bc1d64`](#insn-00bc1d64)
- ブロック [`00bc1d64`](#insn-00bc1d64) 範囲 `[['00bc1d64', '00bc1d6b']]`
  - `FALL_THROUGH` [`00bc1d68`](#insn-00bc1d68) → [`00bc1d6c`](#insn-00bc1d6c)
- ブロック [`00bc1d6c`](#insn-00bc1d6c) 範囲 `[['00bc1d6c', '00bc1d73']]`

## 命令位置別の参照

- [`00bc1ccc`](#insn-00bc1ccc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc1cd0`](#insn-00bc1cd0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc1cd4`](#insn-00bc1cd4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc1ce0`](#insn-00bc1ce0) → `01156510`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc1ce8`](#insn-00bc1ce8) → [`00bc1d38`](#insn-00bc1d38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc1cec`](#insn-00bc1cec) → [`00c61ec0`](../00c61/00c61ec0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61ec0` · 推定シンボル `None` · 推定型 `None`
- [`00bc1cfc`](#insn-00bc1cfc) → [`00c5f650`](../00c5f/00c5f650.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f650` · 推定シンボル `None` · 推定型 `None`
- [`00bc1d08`](#insn-00bc1d08) → [`00c5f660`](../00c5f/00c5f660.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f660` · 推定シンボル `None` · 推定型 `None`
- [`00bc1d14`](#insn-00bc1d14) → [`00c5f8c0`](../00c5f/00c5f8c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8c0` · 推定シンボル `None` · 推定型 `None`
- [`00bc1d24`](#insn-00bc1d24) → [`00c5fa60`](../00c5f/00c5fa60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa60` · 推定シンボル `None` · 推定型 `None`
- [`00bc1d30`](#insn-00bc1d30) → [`00c5f9a0`](../00c5f/00c5f9a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f9a0` · 推定シンボル `None` · 推定型 `None`
- [`00bc1d34`](#insn-00bc1d34) → [`00bc1d64`](#insn-00bc1d64) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc1d3c`](#insn-00bc1d3c) → `002a3567`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bc1d40`](#insn-00bc1d40) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bc1d4c`](#insn-00bc1d4c) → [`00c5f8c0`](../00c5f/00c5f8c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8c0` · 推定シンボル `None` · 推定型 `None`
- [`00bc1d60`](#insn-00bc1d60) → [`00c5f830`](../00c5f/00c5f830.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f830` · 推定シンボル `None` · 推定型 `None`
- [`00bc1d64`](#insn-00bc1d64) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc1d68`](#insn-00bc1d68) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bc1ccc`](#insn-00bc1ccc)

~~~json
{
  "source": "00bc1ccc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc1cd0`](#insn-00bc1cd0)

~~~json
{
  "source": "00bc1cd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc1cd4`](#insn-00bc1cd4)

~~~json
{
  "source": "00bc1cd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc1ce0`](#insn-00bc1ce0)

~~~json
{
  "source": "00bc1ce0",
  "target": "01156510",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156510",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc1ce8`](#insn-00bc1ce8)

~~~json
{
  "source": "00bc1ce8",
  "target": "00bc1d38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc1cec`](#insn-00bc1cec)

~~~json
{
  "source": "00bc1cec",
  "target": "00c61ec0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc1cfc`](#insn-00bc1cfc)

~~~json
{
  "source": "00bc1cfc",
  "target": "00c5f650",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc1d08`](#insn-00bc1d08)

~~~json
{
  "source": "00bc1d08",
  "target": "00c5f660",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc1d14`](#insn-00bc1d14)

~~~json
{
  "source": "00bc1d14",
  "target": "00c5f8c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc1d24`](#insn-00bc1d24)

~~~json
{
  "source": "00bc1d24",
  "target": "00c5fa60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc1d30`](#insn-00bc1d30)

~~~json
{
  "source": "00bc1d30",
  "target": "00c5f9a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc1d34`](#insn-00bc1d34)

~~~json
{
  "source": "00bc1d34",
  "target": "00bc1d64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc1d3c`](#insn-00bc1d3c)

~~~json
{
  "source": "00bc1d3c",
  "target": "002a3567",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a3567",
  "offset": 0,
  "size": 26,
  "datatype": "string",
  "bytes": "696e7465726e616c3a3a4973496e697469616c697a6564282900",
  "capture_start": "002a3567",
  "capture_bytes": 26,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bc1d40`](#insn-00bc1d40)

~~~json
{
  "source": "00bc1d40",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc1d4c`](#insn-00bc1d4c)

~~~json
{
  "source": "00bc1d4c",
  "target": "00c5f8c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc1d60`](#insn-00bc1d60)

~~~json
{
  "source": "00bc1d60",
  "target": "00c5f830",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc1d64`](#insn-00bc1d64)

~~~json
{
  "source": "00bc1d64",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc1d68`](#insn-00bc1d68)

~~~json
{
  "source": "00bc1d68",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00bdac4c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd7310`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7310.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0016.md#compare-2b8c9c451e054d5035369530036a695f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdac4c",
  "name": "_ZN8firebase4auth13playgamescred15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "2edf51a1aa378210b2a5f16d0ef57028b81ffc332972735dd491258146b75d7e",
  "source_text_sha256": "2edf51a1aa378210b2a5f16d0ef57028b81ffc332972735dd491258146b75d7e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdac4c",
        "00bdacb7"
      ]
    ],
    "bytes_sha256": "07d0e278e9f668d86948c58f8dc1bd681e7ee271175e895ba1ec59e09df3bc9b",
    "instruction_count": 27,
    "instruction_bytes": 108,
    "body_bytes": 108,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5fbb0](../00c5f/00c5fbb0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1353 bytes

~~~c

bool _ZN8firebase4auth13playgamescred15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm
               (long *param_1,undefined8 param_2,undefined8 param_3)

{
  bool bVar1;
  int iVar2;
  
                    /* catch() { ... } // from try @ 00bd711c with catch @ 00bdac4c */
                    /* catch() { ... } // from try @ 00bda084 with catch @ 00bdac60 */
  if (DAT_01156ca0 == '\0') {
                    /* catch() { ... } // from try @ 00bd6bcc with catch @ 00bdac70 */
                    /* catch() { ... } // from try @ 00bd6c20 with catch @ 00bdac78
                       catch() { ... } // from try @ 00bd73a0 with catch @ 00bdac78
                       catch() { ... } // from try @ 00bda530 with catch @ 00bdac78 */
                    /* catch() { ... } // from try @ 00bd7938 with catch @ 00bdac7c */
    iVar2 = (**(code **)(*param_1 + 0x6b8))(param_1,DAT_01156c98,param_2,param_3);
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    DAT_01156ca0 = iVar2 == 0;
    bVar1 = (bool)DAT_01156ca0;
  }
  else {
                    /* catch() { ... } // from try @ 00bda060 with catch @ 00bdac68 */
    bVar1 = false;
  }
                    /* catch() { ... } // from try @ 00bd9d84 with catch @ 00bdaca8 */
                    /* catch() { ... } // from try @ 00bd70fc with catch @ 00bdacb0 */
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdac4c"></a> `00bdac4c` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bdac50"></a> `00bdac50` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdac54"></a> `00bdac54` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdac58"></a> `00bdac58` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bdac5c"></a> `00bdac5c` | `f5 2b 00 90` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdac60"></a> `00bdac60` | `a8 82 72 39` | ldrb w8,[x21, #0xca0] | `FALL_THROUGH`
<a id="insn-00bdac64"></a> `00bdac64` | `68 00 00 34` | cbz w8,0x00bdac70 | `CONDITIONAL_JUMP`
<a id="insn-00bdac68"></a> `00bdac68` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00bdac6c"></a> `00bdac6c` | `0f 00 00 14` | b 0x00bdaca8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdac70"></a> `00bdac70` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdac74"></a> `00bdac74` | `e9 2b 00 90` | adrp x9,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdac78"></a> `00bdac78` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00bdac7c"></a> `00bdac7c` | `e2 03 01 aa` | mov x2,x1 | `FALL_THROUGH`
<a id="insn-00bdac80"></a> `00bdac80` | `21 4d 46 f9` | ldr x1,[x9, #0xc98] | `FALL_THROUGH`
<a id="insn-00bdac84"></a> `00bdac84` | `08 5d 43 f9` | ldr x8,[x8, #0x6b8] | `FALL_THROUGH`
<a id="insn-00bdac88"></a> `00bdac88` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdac8c"></a> `00bdac8c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdac90"></a> `00bdac90` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00bdac94"></a> `00bdac94` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdac98"></a> `00bdac98` | `c6 13 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdac9c"></a> `00bdac9c` | `9f 02 00 71` | cmp w20,#0x0 | `FALL_THROUGH`
<a id="insn-00bdaca0"></a> `00bdaca0` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00bdaca4"></a> `00bdaca4` | `a0 82 32 39` | strb w0,[x21, #0xca0] | `FALL_THROUGH`
<a id="insn-00bdaca8"></a> `00bdaca8` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdacac"></a> `00bdacac` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdacb0"></a> `00bdacb0` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bdacb4"></a> `00bdacb4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdac4c`](#insn-00bdac4c) 範囲 `[['00bdac4c', '00bdac5f']]`
  - `FALL_THROUGH` [`00bdac5c`](#insn-00bdac5c) → [`00bdac60`](#insn-00bdac60)
- ブロック [`00bdac60`](#insn-00bdac60) 範囲 `[['00bdac60', '00bdac67']]`
  - `CONDITIONAL_JUMP` [`00bdac64`](#insn-00bdac64) → [`00bdac70`](#insn-00bdac70)
  - `FALL_THROUGH` [`00bdac64`](#insn-00bdac64) → [`00bdac68`](#insn-00bdac68)
- ブロック [`00bdac68`](#insn-00bdac68) 範囲 `[['00bdac68', '00bdac6f']]`
  - `UNCONDITIONAL_JUMP` [`00bdac6c`](#insn-00bdac6c) → [`00bdaca8`](#insn-00bdaca8)
- ブロック [`00bdac70`](#insn-00bdac70) 範囲 `[['00bdac70', '00bdac77']]`
  - `FALL_THROUGH` [`00bdac74`](#insn-00bdac74) → [`00bdac78`](#insn-00bdac78)
- ブロック [`00bdac78`](#insn-00bdac78) 範囲 `[['00bdac78', '00bdac7b']]`
  - `FALL_THROUGH` [`00bdac78`](#insn-00bdac78) → [`00bdac7c`](#insn-00bdac7c)
- ブロック [`00bdac7c`](#insn-00bdac7c) 範囲 `[['00bdac7c', '00bdaca7']]`
  - `FALL_THROUGH` [`00bdaca4`](#insn-00bdaca4) → [`00bdaca8`](#insn-00bdaca8)
- ブロック [`00bdaca8`](#insn-00bdaca8) 範囲 `[['00bdaca8', '00bdacaf']]`
  - `FALL_THROUGH` [`00bdacac`](#insn-00bdacac) → [`00bdacb0`](#insn-00bdacb0)
- ブロック [`00bdacb0`](#insn-00bdacb0) 範囲 `[['00bdacb0', '00bdacb7']]`

## 命令位置別の参照

- [`00bdac4c`](#insn-00bdac4c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdac50`](#insn-00bdac50) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdac54`](#insn-00bdac54) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdac60`](#insn-00bdac60) → `01156ca0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdac64`](#insn-00bdac64) → [`00bdac70`](#insn-00bdac70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdac6c`](#insn-00bdac6c) → [`00bdaca8`](#insn-00bdaca8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdac80`](#insn-00bdac80) → `01156c98`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdac98`](#insn-00bdac98) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bdaca4`](#insn-00bdaca4) → `01156ca0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdaca8`](#insn-00bdaca8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdacac`](#insn-00bdacac) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdac4c`](#insn-00bdac4c)

~~~json
{
  "source": "00bdac4c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdac50`](#insn-00bdac50)

~~~json
{
  "source": "00bdac50",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdac54`](#insn-00bdac54)

~~~json
{
  "source": "00bdac54",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdac60`](#insn-00bdac60)

~~~json
{
  "source": "00bdac60",
  "target": "01156ca0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156ca0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdac64`](#insn-00bdac64)

~~~json
{
  "source": "00bdac64",
  "target": "00bdac70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdac6c`](#insn-00bdac6c)

~~~json
{
  "source": "00bdac6c",
  "target": "00bdaca8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdac80`](#insn-00bdac80)

~~~json
{
  "source": "00bdac80",
  "target": "01156c98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156c98",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdac98`](#insn-00bdac98)

~~~json
{
  "source": "00bdac98",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdaca4`](#insn-00bdaca4)

~~~json
{
  "source": "00bdaca4",
  "target": "01156ca0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156ca0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdaca8`](#insn-00bdaca8)

~~~json
{
  "source": "00bdaca8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdacac`](#insn-00bdacac)

~~~json
{
  "source": "00bdacac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

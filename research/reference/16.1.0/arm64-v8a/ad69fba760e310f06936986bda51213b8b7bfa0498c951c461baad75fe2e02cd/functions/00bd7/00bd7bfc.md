# 00bd7bfc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd42c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd42c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0075.md#compare-884ab0c19127dbd1c6c82c031f45d70e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd7bfc",
  "name": "_ZN8firebase4auth26firebase_network_exception12ReleaseClassEP7_JNIEnv",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "87489e819ac31dcb32443a5effad5ace56d1a7308f0d16558870c327949ec9c5",
  "source_text_sha256": "87489e819ac31dcb32443a5effad5ace56d1a7308f0d16558870c327949ec9c5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd7bfc",
        "00bd7c6b"
      ]
    ],
    "bytes_sha256": "d67d70b2724d067c377efd5ab662e80a41e0ec0613d2a30aecb304c767f3d745",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5fbb0](../00c5f/00c5fbb0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 401 bytes

~~~c

void _ZN8firebase4auth26firebase_network_exception12ReleaseClassEP7_JNIEnv(long *param_1)

{
  if (DAT_01156b98 != 0) {
    if (DAT_01156ba0 != '\0') {
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_01156ba0 = '\0';
    }
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_01156b98);
    DAT_01156b98 = 0;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd7bfc"></a> `00bd7bfc` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bd7c00"></a> `00bd7c00` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd7c04"></a> `00bd7c04` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bd7c08"></a> `00bd7c08` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bd7c0c"></a> `00bd7c0c` | `f4 2b 00 f0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd7c10"></a> `00bd7c10` | `81 ce 45 f9` | ldr x1,[x20, #0xb98] | `FALL_THROUGH`
<a id="insn-00bd7c14"></a> `00bd7c14` | `41 02 00 b4` | cbz x1,0x00bd7c5c | `CONDITIONAL_JUMP`
<a id="insn-00bd7c18"></a> `00bd7c18` | `f5 2b 00 f0` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd7c1c"></a> `00bd7c1c` | `a8 82 6e 39` | ldrb w8,[x21, #0xba0] | `FALL_THROUGH`
<a id="insn-00bd7c20"></a> `00bd7c20` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bd7c24"></a> `00bd7c24` | `c8 00 00 34` | cbz w8,0x00bd7c3c | `CONDITIONAL_JUMP`
<a id="insn-00bd7c28"></a> `00bd7c28` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bd7c2c"></a> `00bd7c2c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd7c30"></a> `00bd7c30` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00bd7c34"></a> `00bd7c34` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd7c38"></a> `00bd7c38` | `bf 82 2e 39` | strb wzr,[x21, #0xba0] | `FALL_THROUGH`
<a id="insn-00bd7c3c"></a> `00bd7c3c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd7c40"></a> `00bd7c40` | `dc 1f 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd7c44"></a> `00bd7c44` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bd7c48"></a> `00bd7c48` | `81 ce 45 f9` | ldr x1,[x20, #0xb98] | `FALL_THROUGH`
<a id="insn-00bd7c4c"></a> `00bd7c4c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd7c50"></a> `00bd7c50` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00bd7c54"></a> `00bd7c54` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd7c58"></a> `00bd7c58` | `9f ce 05 f9` | str xzr,[x20, #0xb98] | `FALL_THROUGH`
<a id="insn-00bd7c5c"></a> `00bd7c5c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bd7c60"></a> `00bd7c60` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd7c64"></a> `00bd7c64` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bd7c68"></a> `00bd7c68` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd7bfc`](#insn-00bd7bfc) 範囲 `[['00bd7bfc', '00bd7c17']]`
  - `CONDITIONAL_JUMP` [`00bd7c14`](#insn-00bd7c14) → [`00bd7c5c`](#insn-00bd7c5c)
  - `FALL_THROUGH` [`00bd7c14`](#insn-00bd7c14) → [`00bd7c18`](#insn-00bd7c18)
- ブロック [`00bd7c18`](#insn-00bd7c18) 範囲 `[['00bd7c18', '00bd7c27']]`
  - `CONDITIONAL_JUMP` [`00bd7c24`](#insn-00bd7c24) → [`00bd7c3c`](#insn-00bd7c3c)
  - `FALL_THROUGH` [`00bd7c24`](#insn-00bd7c24) → [`00bd7c28`](#insn-00bd7c28)
- ブロック [`00bd7c28`](#insn-00bd7c28) 範囲 `[['00bd7c28', '00bd7c3b']]`
  - `FALL_THROUGH` [`00bd7c38`](#insn-00bd7c38) → [`00bd7c3c`](#insn-00bd7c3c)
- ブロック [`00bd7c3c`](#insn-00bd7c3c) 範囲 `[['00bd7c3c', '00bd7c5b']]`
  - `FALL_THROUGH` [`00bd7c58`](#insn-00bd7c58) → [`00bd7c5c`](#insn-00bd7c5c)
- ブロック [`00bd7c5c`](#insn-00bd7c5c) 範囲 `[['00bd7c5c', '00bd7c6b']]`

## 命令位置別の参照

- [`00bd7bfc`](#insn-00bd7bfc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7c00`](#insn-00bd7c00) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7c04`](#insn-00bd7c04) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7c10`](#insn-00bd7c10) → `01156b98`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd7c14`](#insn-00bd7c14) → [`00bd7c5c`](#insn-00bd7c5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7c1c`](#insn-00bd7c1c) → `01156ba0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bd7c24`](#insn-00bd7c24) → [`00bd7c3c`](#insn-00bd7c3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7c38`](#insn-00bd7c38) → `01156ba0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bd7c40`](#insn-00bd7c40) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bd7c48`](#insn-00bd7c48) → `01156b98`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd7c58`](#insn-00bd7c58) → `01156b98`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd7c5c`](#insn-00bd7c5c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7c60`](#insn-00bd7c60) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd7bfc`](#insn-00bd7bfc)

~~~json
{
  "source": "00bd7bfc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7c00`](#insn-00bd7c00)

~~~json
{
  "source": "00bd7c00",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7c04`](#insn-00bd7c04)

~~~json
{
  "source": "00bd7c04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7c10`](#insn-00bd7c10)

~~~json
{
  "source": "00bd7c10",
  "target": "01156b98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156b98",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd7c14`](#insn-00bd7c14)

~~~json
{
  "source": "00bd7c14",
  "target": "00bd7c5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7c1c`](#insn-00bd7c1c)

~~~json
{
  "source": "00bd7c1c",
  "target": "01156ba0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156ba0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd7c24`](#insn-00bd7c24)

~~~json
{
  "source": "00bd7c24",
  "target": "00bd7c3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7c38`](#insn-00bd7c38)

~~~json
{
  "source": "00bd7c38",
  "target": "01156ba0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156ba0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd7c40`](#insn-00bd7c40)

~~~json
{
  "source": "00bd7c40",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd7c48`](#insn-00bd7c48)

~~~json
{
  "source": "00bd7c48",
  "target": "01156b98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156b98",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd7c58`](#insn-00bd7c58)

~~~json
{
  "source": "00bd7c58",
  "target": "01156b98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156b98",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd7c5c`](#insn-00bd7c5c)

~~~json
{
  "source": "00bd7c5c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7c60`](#insn-00bd7c60)

~~~json
{
  "source": "00bd7c60",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

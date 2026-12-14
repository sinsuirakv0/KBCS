# 00bd6edc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd35a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd35a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0075.md#compare-b3ee74e927eb1ba1e9a1f56b0d3dc642)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd6edc",
  "name": "_ZN8firebase4auth31recent_login_required_exception12ReleaseClassEP7_JNIEnv",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1892bc1729461afaa3e9ba0f9146c1ab9c303828fd8d6b35764d0b91893422e7",
  "source_text_sha256": "1892bc1729461afaa3e9ba0f9146c1ab9c303828fd8d6b35764d0b91893422e7",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd6edc",
        "00bd6f4b"
      ]
    ],
    "bytes_sha256": "e5adfe9cc68bb609b3f6a53c8b1b7971594e1b8e408961505f8a8a4dcabd8159",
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

## 疑似コード / UTF-8 406 bytes

~~~c

void _ZN8firebase4auth31recent_login_required_exception12ReleaseClassEP7_JNIEnv(long *param_1)

{
  if (DAT_01156b18 != 0) {
    if (DAT_01156b20 != '\0') {
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_01156b20 = '\0';
    }
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_01156b18);
    DAT_01156b18 = 0;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd6edc"></a> `00bd6edc` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bd6ee0"></a> `00bd6ee0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd6ee4"></a> `00bd6ee4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bd6ee8"></a> `00bd6ee8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bd6eec"></a> `00bd6eec` | `14 2c 00 90` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd6ef0"></a> `00bd6ef0` | `81 8e 45 f9` | ldr x1,[x20, #0xb18] | `FALL_THROUGH`
<a id="insn-00bd6ef4"></a> `00bd6ef4` | `41 02 00 b4` | cbz x1,0x00bd6f3c | `CONDITIONAL_JUMP`
<a id="insn-00bd6ef8"></a> `00bd6ef8` | `15 2c 00 90` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd6efc"></a> `00bd6efc` | `a8 82 6c 39` | ldrb w8,[x21, #0xb20] | `FALL_THROUGH`
<a id="insn-00bd6f00"></a> `00bd6f00` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bd6f04"></a> `00bd6f04` | `c8 00 00 34` | cbz w8,0x00bd6f1c | `CONDITIONAL_JUMP`
<a id="insn-00bd6f08"></a> `00bd6f08` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bd6f0c"></a> `00bd6f0c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd6f10"></a> `00bd6f10` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00bd6f14"></a> `00bd6f14` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd6f18"></a> `00bd6f18` | `bf 82 2c 39` | strb wzr,[x21, #0xb20] | `FALL_THROUGH`
<a id="insn-00bd6f1c"></a> `00bd6f1c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd6f20"></a> `00bd6f20` | `24 23 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd6f24"></a> `00bd6f24` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bd6f28"></a> `00bd6f28` | `81 8e 45 f9` | ldr x1,[x20, #0xb18] | `FALL_THROUGH`
<a id="insn-00bd6f2c"></a> `00bd6f2c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd6f30"></a> `00bd6f30` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00bd6f34"></a> `00bd6f34` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd6f38"></a> `00bd6f38` | `9f 8e 05 f9` | str xzr,[x20, #0xb18] | `FALL_THROUGH`
<a id="insn-00bd6f3c"></a> `00bd6f3c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bd6f40"></a> `00bd6f40` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd6f44"></a> `00bd6f44` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bd6f48"></a> `00bd6f48` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd6edc`](#insn-00bd6edc) 範囲 `[['00bd6edc', '00bd6ef7']]`
  - `CONDITIONAL_JUMP` [`00bd6ef4`](#insn-00bd6ef4) → [`00bd6f3c`](#insn-00bd6f3c)
  - `FALL_THROUGH` [`00bd6ef4`](#insn-00bd6ef4) → [`00bd6ef8`](#insn-00bd6ef8)
- ブロック [`00bd6ef8`](#insn-00bd6ef8) 範囲 `[['00bd6ef8', '00bd6f07']]`
  - `CONDITIONAL_JUMP` [`00bd6f04`](#insn-00bd6f04) → [`00bd6f1c`](#insn-00bd6f1c)
  - `FALL_THROUGH` [`00bd6f04`](#insn-00bd6f04) → [`00bd6f08`](#insn-00bd6f08)
- ブロック [`00bd6f08`](#insn-00bd6f08) 範囲 `[['00bd6f08', '00bd6f1b']]`
  - `FALL_THROUGH` [`00bd6f18`](#insn-00bd6f18) → [`00bd6f1c`](#insn-00bd6f1c)
- ブロック [`00bd6f1c`](#insn-00bd6f1c) 範囲 `[['00bd6f1c', '00bd6f3b']]`
  - `FALL_THROUGH` [`00bd6f38`](#insn-00bd6f38) → [`00bd6f3c`](#insn-00bd6f3c)
- ブロック [`00bd6f3c`](#insn-00bd6f3c) 範囲 `[['00bd6f3c', '00bd6f4b']]`

## 命令位置別の参照

- [`00bd6edc`](#insn-00bd6edc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6ee0`](#insn-00bd6ee0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6ee4`](#insn-00bd6ee4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6ef0`](#insn-00bd6ef0) → `01156b18`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd6ef4`](#insn-00bd6ef4) → [`00bd6f3c`](#insn-00bd6f3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6efc`](#insn-00bd6efc) → `01156b20`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bd6f04`](#insn-00bd6f04) → [`00bd6f1c`](#insn-00bd6f1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6f18`](#insn-00bd6f18) → `01156b20`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bd6f20`](#insn-00bd6f20) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bd6f28`](#insn-00bd6f28) → `01156b18`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd6f38`](#insn-00bd6f38) → `01156b18`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd6f3c`](#insn-00bd6f3c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6f40`](#insn-00bd6f40) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd6edc`](#insn-00bd6edc)

~~~json
{
  "source": "00bd6edc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6ee0`](#insn-00bd6ee0)

~~~json
{
  "source": "00bd6ee0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6ee4`](#insn-00bd6ee4)

~~~json
{
  "source": "00bd6ee4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6ef0`](#insn-00bd6ef0)

~~~json
{
  "source": "00bd6ef0",
  "target": "01156b18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156b18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd6ef4`](#insn-00bd6ef4)

~~~json
{
  "source": "00bd6ef4",
  "target": "00bd6f3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6efc`](#insn-00bd6efc)

~~~json
{
  "source": "00bd6efc",
  "target": "01156b20",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156b20",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd6f04`](#insn-00bd6f04)

~~~json
{
  "source": "00bd6f04",
  "target": "00bd6f1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6f18`](#insn-00bd6f18)

~~~json
{
  "source": "00bd6f18",
  "target": "01156b20",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156b20",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd6f20`](#insn-00bd6f20)

~~~json
{
  "source": "00bd6f20",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd6f28`](#insn-00bd6f28)

~~~json
{
  "source": "00bd6f28",
  "target": "01156b18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156b18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd6f38`](#insn-00bd6f38)

~~~json
{
  "source": "00bd6f38",
  "target": "01156b18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156b18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd6f3c`](#insn-00bd6f3c)

~~~json
{
  "source": "00bd6f3c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6f40`](#insn-00bd6f40)

~~~json
{
  "source": "00bd6f40",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

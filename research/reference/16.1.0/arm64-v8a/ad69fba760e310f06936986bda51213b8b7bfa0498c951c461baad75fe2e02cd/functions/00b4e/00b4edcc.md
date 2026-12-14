# 00b4edcc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b4b490`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b490.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0064.md#compare-c066d14a83bb6ba05a3d88c4eed2dbdd)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4edcc",
  "name": "_ZN8firebase4util12double_class12ReleaseClassEP7_JNIEnv",
  "size": 160,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "801fc89e9e24869ebe71afd216055af5d7cbe1c38580fe9a4143b1c3f1bd0cb9",
  "source_text_sha256": "801fc89e9e24869ebe71afd216055af5d7cbe1c38580fe9a4143b1c3f1bd0cb9",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b4edcc",
        "00b4ee6b"
      ]
    ],
    "bytes_sha256": "24e62f7daa1c20b205118f0328ef5eb475b7b5153d20c290a365b55b6ace37d0",
    "instruction_count": 40,
    "instruction_bytes": 160,
    "body_bytes": 160,
    "indirect": 5,
    "unresolved": 5
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 513 bytes

~~~c

void _ZN8firebase4util12double_class12ReleaseClassEP7_JNIEnv(long *param_1)

{
  char cVar1;
  
  if (DAT_01155bf0 != 0) {
    if (DAT_01155bf8 != '\0') {
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_01155bf8 = '\0';
    }
    cVar1 = (**(code **)(*param_1 + 0x720))(param_1);
    if (cVar1 != '\0') {
      (**(code **)(*param_1 + 0x80))(param_1);
      (**(code **)(*param_1 + 0x88))(param_1);
    }
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_01155bf0);
    DAT_01155bf0 = 0;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4edcc"></a> `00b4edcc` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00b4edd0"></a> `00b4edd0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4edd4"></a> `00b4edd4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b4edd8"></a> `00b4edd8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b4eddc"></a> `00b4eddc` | `34 30 00 f0` | adrp x20,0x1155000 | `FALL_THROUGH`
<a id="insn-00b4ede0"></a> `00b4ede0` | `81 fa 45 f9` | ldr x1,[x20, #0xbf0] | `FALL_THROUGH`
<a id="insn-00b4ede4"></a> `00b4ede4` | `c1 03 00 b4` | cbz x1,0x00b4ee5c | `CONDITIONAL_JUMP`
<a id="insn-00b4ede8"></a> `00b4ede8` | `35 30 00 f0` | adrp x21,0x1155000 | `FALL_THROUGH`
<a id="insn-00b4edec"></a> `00b4edec` | `a8 e2 6f 39` | ldrb w8,[x21, #0xbf8] | `FALL_THROUGH`
<a id="insn-00b4edf0"></a> `00b4edf0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b4edf4"></a> `00b4edf4` | `c8 00 00 34` | cbz w8,0x00b4ee0c | `CONDITIONAL_JUMP`
<a id="insn-00b4edf8"></a> `00b4edf8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b4edfc"></a> `00b4edfc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4ee00"></a> `00b4ee00` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00b4ee04"></a> `00b4ee04` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4ee08"></a> `00b4ee08` | `bf e2 2f 39` | strb wzr,[x21, #0xbf8] | `FALL_THROUGH`
<a id="insn-00b4ee0c"></a> `00b4ee0c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b4ee10"></a> `00b4ee10` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4ee14"></a> `00b4ee14` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00b4ee18"></a> `00b4ee18` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4ee1c"></a> `00b4ee1c` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00b4ee20"></a> `00b4ee20` | `20 01 00 54` | b.eq 0x00b4ee44 | `CONDITIONAL_JUMP`
<a id="insn-00b4ee24"></a> `00b4ee24` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b4ee28"></a> `00b4ee28` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4ee2c"></a> `00b4ee2c` | `08 41 40 f9` | ldr x8,[x8, #0x80] | `FALL_THROUGH`
<a id="insn-00b4ee30"></a> `00b4ee30` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4ee34"></a> `00b4ee34` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b4ee38"></a> `00b4ee38` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4ee3c"></a> `00b4ee3c` | `08 45 40 f9` | ldr x8,[x8, #0x88] | `FALL_THROUGH`
<a id="insn-00b4ee40"></a> `00b4ee40` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4ee44"></a> `00b4ee44` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b4ee48"></a> `00b4ee48` | `81 fa 45 f9` | ldr x1,[x20, #0xbf0] | `FALL_THROUGH`
<a id="insn-00b4ee4c"></a> `00b4ee4c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4ee50"></a> `00b4ee50` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00b4ee54"></a> `00b4ee54` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4ee58"></a> `00b4ee58` | `9f fa 05 f9` | str xzr,[x20, #0xbf0] | `FALL_THROUGH`
<a id="insn-00b4ee5c"></a> `00b4ee5c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b4ee60"></a> `00b4ee60` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4ee64"></a> `00b4ee64` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b4ee68"></a> `00b4ee68` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4edcc`](#insn-00b4edcc) 範囲 `[['00b4edcc', '00b4ede7']]`
  - `CONDITIONAL_JUMP` [`00b4ede4`](#insn-00b4ede4) → [`00b4ee5c`](#insn-00b4ee5c)
  - `FALL_THROUGH` [`00b4ede4`](#insn-00b4ede4) → [`00b4ede8`](#insn-00b4ede8)
- ブロック [`00b4ede8`](#insn-00b4ede8) 範囲 `[['00b4ede8', '00b4edf7']]`
  - `CONDITIONAL_JUMP` [`00b4edf4`](#insn-00b4edf4) → [`00b4ee0c`](#insn-00b4ee0c)
  - `FALL_THROUGH` [`00b4edf4`](#insn-00b4edf4) → [`00b4edf8`](#insn-00b4edf8)
- ブロック [`00b4edf8`](#insn-00b4edf8) 範囲 `[['00b4edf8', '00b4ee0b']]`
  - `FALL_THROUGH` [`00b4ee08`](#insn-00b4ee08) → [`00b4ee0c`](#insn-00b4ee0c)
- ブロック [`00b4ee0c`](#insn-00b4ee0c) 範囲 `[['00b4ee0c', '00b4ee23']]`
  - `CONDITIONAL_JUMP` [`00b4ee20`](#insn-00b4ee20) → [`00b4ee44`](#insn-00b4ee44)
  - `FALL_THROUGH` [`00b4ee20`](#insn-00b4ee20) → [`00b4ee24`](#insn-00b4ee24)
- ブロック [`00b4ee24`](#insn-00b4ee24) 範囲 `[['00b4ee24', '00b4ee43']]`
  - `FALL_THROUGH` [`00b4ee40`](#insn-00b4ee40) → [`00b4ee44`](#insn-00b4ee44)
- ブロック [`00b4ee44`](#insn-00b4ee44) 範囲 `[['00b4ee44', '00b4ee5b']]`
  - `FALL_THROUGH` [`00b4ee58`](#insn-00b4ee58) → [`00b4ee5c`](#insn-00b4ee5c)
- ブロック [`00b4ee5c`](#insn-00b4ee5c) 範囲 `[['00b4ee5c', '00b4ee6b']]`

## 命令位置別の参照

- [`00b4edcc`](#insn-00b4edcc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4edd0`](#insn-00b4edd0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4edd4`](#insn-00b4edd4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4ede0`](#insn-00b4ede0) → `01155bf0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4ede4`](#insn-00b4ede4) → [`00b4ee5c`](#insn-00b4ee5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4edec`](#insn-00b4edec) → `01155bf8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b4edf4`](#insn-00b4edf4) → [`00b4ee0c`](#insn-00b4ee0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4ee08`](#insn-00b4ee08) → `01155bf8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b4ee20`](#insn-00b4ee20) → [`00b4ee44`](#insn-00b4ee44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4ee48`](#insn-00b4ee48) → `01155bf0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4ee58`](#insn-00b4ee58) → `01155bf0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4ee5c`](#insn-00b4ee5c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4ee60`](#insn-00b4ee60) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4edcc`](#insn-00b4edcc)

~~~json
{
  "source": "00b4edcc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4edd0`](#insn-00b4edd0)

~~~json
{
  "source": "00b4edd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4edd4`](#insn-00b4edd4)

~~~json
{
  "source": "00b4edd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4ede0`](#insn-00b4ede0)

~~~json
{
  "source": "00b4ede0",
  "target": "01155bf0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155bf0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4ede4`](#insn-00b4ede4)

~~~json
{
  "source": "00b4ede4",
  "target": "00b4ee5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4edec`](#insn-00b4edec)

~~~json
{
  "source": "00b4edec",
  "target": "01155bf8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155bf8",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4edf4`](#insn-00b4edf4)

~~~json
{
  "source": "00b4edf4",
  "target": "00b4ee0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4ee08`](#insn-00b4ee08)

~~~json
{
  "source": "00b4ee08",
  "target": "01155bf8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155bf8",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4ee20`](#insn-00b4ee20)

~~~json
{
  "source": "00b4ee20",
  "target": "00b4ee44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4ee48`](#insn-00b4ee48)

~~~json
{
  "source": "00b4ee48",
  "target": "01155bf0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155bf0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4ee58`](#insn-00b4ee58)

~~~json
{
  "source": "00b4ee58",
  "target": "01155bf0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155bf0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4ee5c`](#insn-00b4ee5c)

~~~json
{
  "source": "00b4ee5c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4ee60`](#insn-00b4ee60)

~~~json
{
  "source": "00b4ee60",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

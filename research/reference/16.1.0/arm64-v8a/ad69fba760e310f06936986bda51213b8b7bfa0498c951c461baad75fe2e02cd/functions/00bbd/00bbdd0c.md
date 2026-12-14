# 00bbdd0c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bba3d0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba3d0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0072.md#compare-78879d52d079c53b880de86996ff1350)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbdd0c",
  "name": "_ZN8firebase9messaging27registration_intent_service15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "33f788dee67924223af526d9ff879ebcefb5aebf8774bcfdcc3b168badc9ee33",
  "source_text_sha256": "33f788dee67924223af526d9ff879ebcefb5aebf8774bcfdcc3b168badc9ee33",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbdd0c",
        "00bbdd77"
      ]
    ],
    "bytes_sha256": "faa1412976e8d4bbd881b987861393c1049bc7e68814ed06626c8ed8bcf8a447",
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

## 疑似コード / UTF-8 508 bytes

~~~c

bool _ZN8firebase9messaging27registration_intent_service15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm
               (long *param_1,undefined8 param_2,undefined8 param_3)

{
  bool bVar1;
  int iVar2;
  
  if (DAT_011564d0 == '\0') {
    iVar2 = (**(code **)(*param_1 + 0x6b8))(param_1,DAT_011564c8,param_2,param_3);
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    DAT_011564d0 = iVar2 == 0;
    bVar1 = (bool)DAT_011564d0;
  }
  else {
    bVar1 = false;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbdd0c"></a> `00bbdd0c` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bbdd10"></a> `00bbdd10` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbdd14"></a> `00bbdd14` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbdd18"></a> `00bbdd18` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bbdd1c"></a> `00bbdd1c` | `d5 2c 00 b0` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbdd20"></a> `00bbdd20` | `a8 42 53 39` | ldrb w8,[x21, #0x4d0] | `FALL_THROUGH`
<a id="insn-00bbdd24"></a> `00bbdd24` | `68 00 00 34` | cbz w8,0x00bbdd30 | `CONDITIONAL_JUMP`
<a id="insn-00bbdd28"></a> `00bbdd28` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00bbdd2c"></a> `00bbdd2c` | `0f 00 00 14` | b 0x00bbdd68 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbdd30"></a> `00bbdd30` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bbdd34"></a> `00bbdd34` | `c9 2c 00 b0` | adrp x9,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbdd38"></a> `00bbdd38` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00bbdd3c"></a> `00bbdd3c` | `e2 03 01 aa` | mov x2,x1 | `FALL_THROUGH`
<a id="insn-00bbdd40"></a> `00bbdd40` | `21 65 42 f9` | ldr x1,[x9, #0x4c8] | `FALL_THROUGH`
<a id="insn-00bbdd44"></a> `00bbdd44` | `08 5d 43 f9` | ldr x8,[x8, #0x6b8] | `FALL_THROUGH`
<a id="insn-00bbdd48"></a> `00bbdd48` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbdd4c"></a> `00bbdd4c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bbdd50"></a> `00bbdd50` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00bbdd54"></a> `00bbdd54` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbdd58"></a> `00bbdd58` | `96 87 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdd5c"></a> `00bbdd5c` | `9f 02 00 71` | cmp w20,#0x0 | `FALL_THROUGH`
<a id="insn-00bbdd60"></a> `00bbdd60` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00bbdd64"></a> `00bbdd64` | `a0 42 13 39` | strb w0,[x21, #0x4d0] | `FALL_THROUGH`
<a id="insn-00bbdd68"></a> `00bbdd68` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbdd6c"></a> `00bbdd6c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbdd70"></a> `00bbdd70` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bbdd74"></a> `00bbdd74` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbdd0c`](#insn-00bbdd0c) 範囲 `[['00bbdd0c', '00bbdd27']]`
  - `CONDITIONAL_JUMP` [`00bbdd24`](#insn-00bbdd24) → [`00bbdd30`](#insn-00bbdd30)
  - `FALL_THROUGH` [`00bbdd24`](#insn-00bbdd24) → [`00bbdd28`](#insn-00bbdd28)
- ブロック [`00bbdd28`](#insn-00bbdd28) 範囲 `[['00bbdd28', '00bbdd2f']]`
  - `UNCONDITIONAL_JUMP` [`00bbdd2c`](#insn-00bbdd2c) → [`00bbdd68`](#insn-00bbdd68)
- ブロック [`00bbdd30`](#insn-00bbdd30) 範囲 `[['00bbdd30', '00bbdd67']]`
  - `FALL_THROUGH` [`00bbdd64`](#insn-00bbdd64) → [`00bbdd68`](#insn-00bbdd68)
- ブロック [`00bbdd68`](#insn-00bbdd68) 範囲 `[['00bbdd68', '00bbdd77']]`

## 命令位置別の参照

- [`00bbdd0c`](#insn-00bbdd0c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdd10`](#insn-00bbdd10) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdd14`](#insn-00bbdd14) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdd20`](#insn-00bbdd20) → `011564d0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bbdd24`](#insn-00bbdd24) → [`00bbdd30`](#insn-00bbdd30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdd2c`](#insn-00bbdd2c) → [`00bbdd68`](#insn-00bbdd68) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdd40`](#insn-00bbdd40) → `011564c8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbdd58`](#insn-00bbdd58) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdd64`](#insn-00bbdd64) → `011564d0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bbdd68`](#insn-00bbdd68) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdd6c`](#insn-00bbdd6c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbdd0c`](#insn-00bbdd0c)

~~~json
{
  "source": "00bbdd0c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdd10`](#insn-00bbdd10)

~~~json
{
  "source": "00bbdd10",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdd14`](#insn-00bbdd14)

~~~json
{
  "source": "00bbdd14",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdd20`](#insn-00bbdd20)

~~~json
{
  "source": "00bbdd20",
  "target": "011564d0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011564d0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbdd24`](#insn-00bbdd24)

~~~json
{
  "source": "00bbdd24",
  "target": "00bbdd30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdd2c`](#insn-00bbdd2c)

~~~json
{
  "source": "00bbdd2c",
  "target": "00bbdd68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdd40`](#insn-00bbdd40)

~~~json
{
  "source": "00bbdd40",
  "target": "011564c8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011564c8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbdd58`](#insn-00bbdd58)

~~~json
{
  "source": "00bbdd58",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdd64`](#insn-00bbdd64)

~~~json
{
  "source": "00bbdd64",
  "target": "011564d0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011564d0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbdd68`](#insn-00bbdd68)

~~~json
{
  "source": "00bbdd68",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdd6c`](#insn-00bbdd6c)

~~~json
{
  "source": "00bbdd6c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

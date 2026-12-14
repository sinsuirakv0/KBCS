# 00bccad4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bc9198`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9198.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0073.md#compare-81bf3229862a48c3a3010e38839d9672)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bccad4",
  "name": "_ZN8firebase13remote_config8internal20RemoteConfigInternal17GetConfigSettingsEv",
  "size": 232,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "62ad7eca9a647647da28c60a83dc5c8581a9f36545bff33dbad246f9ecb73b46",
  "source_text_sha256": "62ad7eca9a647647da28c60a83dc5c8581a9f36545bff33dbad246f9ecb73b46",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bccad4",
        "00bccbbb"
      ]
    ],
    "bytes_sha256": "43b8eb10b2a0edba7dcce7b5d6dd0492195555051f680bc10ad18334b0ce51fa",
    "instruction_count": 58,
    "instruction_bytes": 232,
    "body_bytes": 232,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

- [00c623a0](../00c62/00c623a0.md)

## 呼び出し先

- [00499dd4](../00499/00499dd4.md)
- [00591b3c](../00591/00591b3c.md)
- [00c5fbb0](../00c5f/00c5fbb0.md)
- [00c5fcd0](../00c5f/00c5fcd0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 951 bytes

~~~c

undefined1  [16]
_ZN8firebase13remote_config8internal20RemoteConfigInternal17GetConfigSettingsEv(undefined8 *param_1)

{
  long *plVar1;
  undefined8 uVar2;
  undefined8 uVar3;
  long lVar4;
  long lVar5;
  undefined1 auVar6 [16];
  
  plVar1 = (long *)_ZNK8firebase3App9GetJNIEnvEv(*param_1);
  uVar2 = FUN_00499dd4(plVar1,param_1[0x33],DAT_011566b0);
  _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar1);
  uVar3 = FUN_00499dd4(plVar1,uVar2,DAT_01156738);
  _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar1);
  lVar4 = FUN_00591b3c(plVar1,uVar3,DAT_01156758);
  _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar1);
  lVar5 = FUN_00591b3c(plVar1,uVar3,DAT_01156760);
  _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar1);
  (**(code **)(*plVar1 + 0xb8))(plVar1,uVar2);
  (**(code **)(*plVar1 + 0xb8))(plVar1,uVar3);
  auVar6._8_8_ = lVar5 * 1000;
  auVar6._0_8_ = lVar4 * 1000;
  return auVar6;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bccad4"></a> `00bccad4` | `f8 5f bc a9` | stp x24,x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bccad8"></a> `00bccad8` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bccadc"></a> `00bccadc` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bccae0"></a> `00bccae0` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bccae4"></a> `00bccae4` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bccae8"></a> `00bccae8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bccaec"></a> `00bccaec` | `00 00 40 f9` | ldr x0,[x0] | `FALL_THROUGH`
<a id="insn-00bccaf0"></a> `00bccaf0` | `78 4c 02 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bccaf4"></a> `00bccaf4` | `48 2c 00 d0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bccaf8"></a> `00bccaf8` | `61 ce 40 f9` | ldr x1,[x19, #0x198] | `FALL_THROUGH`
<a id="insn-00bccafc"></a> `00bccafc` | `02 59 43 f9` | ldr x2,[x8, #0x6b0] | `FALL_THROUGH`
<a id="insn-00bccb00"></a> `00bccb00` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bccb04"></a> `00bccb04` | `b4 34 e3 97` | bl 0x00499dd4 | `UNCONDITIONAL_CALL`
<a id="insn-00bccb08"></a> `00bccb08` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bccb0c"></a> `00bccb0c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bccb10"></a> `00bccb10` | `28 4c 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bccb14"></a> `00bccb14` | `48 2c 00 d0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bccb18"></a> `00bccb18` | `02 9d 43 f9` | ldr x2,[x8, #0x738] | `FALL_THROUGH`
<a id="insn-00bccb1c"></a> `00bccb1c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bccb20"></a> `00bccb20` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bccb24"></a> `00bccb24` | `ac 34 e3 97` | bl 0x00499dd4 | `UNCONDITIONAL_CALL`
<a id="insn-00bccb28"></a> `00bccb28` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bccb2c"></a> `00bccb2c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bccb30"></a> `00bccb30` | `20 4c 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bccb34"></a> `00bccb34` | `57 2c 00 d0` | adrp x23,0x1156000 | `FALL_THROUGH`
<a id="insn-00bccb38"></a> `00bccb38` | `f7 62 1d 91` | add x23,x23,#0x758 | `FALL_THROUGH`
<a id="insn-00bccb3c"></a> `00bccb3c` | `e2 02 40 f9` | ldr x2,[x23] | `FALL_THROUGH`
<a id="insn-00bccb40"></a> `00bccb40` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bccb44"></a> `00bccb44` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bccb48"></a> `00bccb48` | `fd 13 e7 97` | bl 0x00591b3c | `UNCONDITIONAL_CALL`
<a id="insn-00bccb4c"></a> `00bccb4c` | `18 7d 80 52` | mov w24,#0x3e8 | `FALL_THROUGH`
<a id="insn-00bccb50"></a> `00bccb50` | `16 7c 18 9b` | mul x22,x0,x24 | `FALL_THROUGH`
<a id="insn-00bccb54"></a> `00bccb54` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bccb58"></a> `00bccb58` | `16 4c 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bccb5c"></a> `00bccb5c` | `e2 06 40 f9` | ldr x2,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-00bccb60"></a> `00bccb60` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bccb64"></a> `00bccb64` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bccb68"></a> `00bccb68` | `f5 13 e7 97` | bl 0x00591b3c | `UNCONDITIONAL_CALL`
<a id="insn-00bccb6c"></a> `00bccb6c` | `17 7c 18 9b` | mul x23,x0,x24 | `FALL_THROUGH`
<a id="insn-00bccb70"></a> `00bccb70` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bccb74"></a> `00bccb74` | `0f 4c 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bccb78"></a> `00bccb78` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bccb7c"></a> `00bccb7c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bccb80"></a> `00bccb80` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bccb84"></a> `00bccb84` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bccb88"></a> `00bccb88` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bccb8c"></a> `00bccb8c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bccb90"></a> `00bccb90` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bccb94"></a> `00bccb94` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bccb98"></a> `00bccb98` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bccb9c"></a> `00bccb9c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bccba0"></a> `00bccba0` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bccba4"></a> `00bccba4` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bccba8"></a> `00bccba8` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bccbac"></a> `00bccbac` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bccbb0"></a> `00bccbb0` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bccbb4"></a> `00bccbb4` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bccbb8"></a> `00bccbb8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bccad4`](#insn-00bccad4) 範囲 `[['00bccad4', '00bccbbb']]`

## 命令位置別の参照

- [`00bccad4`](#insn-00bccad4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccad8`](#insn-00bccad8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccadc`](#insn-00bccadc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccae0`](#insn-00bccae0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccaf0`](#insn-00bccaf0) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00bccafc`](#insn-00bccafc) → `011566b0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bccb04`](#insn-00bccb04) → [`00499dd4`](../00499/00499dd4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00499dd4` · 推定シンボル `None` · 推定型 `None`
- [`00bccb10`](#insn-00bccb10) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bccb18`](#insn-00bccb18) → `01156738`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bccb24`](#insn-00bccb24) → [`00499dd4`](../00499/00499dd4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00499dd4` · 推定シンボル `None` · 推定型 `None`
- [`00bccb30`](#insn-00bccb30) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bccb3c`](#insn-00bccb3c) → `01156758`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bccb48`](#insn-00bccb48) → [`00591b3c`](../00591/00591b3c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00591b3c` · 推定シンボル `None` · 推定型 `None`
- [`00bccb58`](#insn-00bccb58) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bccb5c`](#insn-00bccb5c) → `01156760`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bccb68`](#insn-00bccb68) → [`00591b3c`](../00591/00591b3c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00591b3c` · 推定シンボル `None` · 推定型 `None`
- [`00bccb74`](#insn-00bccb74) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bccba4`](#insn-00bccba4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccba8`](#insn-00bccba8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccbac`](#insn-00bccbac) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bccad4`](#insn-00bccad4)

~~~json
{
  "source": "00bccad4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccad8`](#insn-00bccad8)

~~~json
{
  "source": "00bccad8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccadc`](#insn-00bccadc)

~~~json
{
  "source": "00bccadc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccae0`](#insn-00bccae0)

~~~json
{
  "source": "00bccae0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccaf0`](#insn-00bccaf0)

~~~json
{
  "source": "00bccaf0",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccafc`](#insn-00bccafc)

~~~json
{
  "source": "00bccafc",
  "target": "011566b0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011566b0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bccb04`](#insn-00bccb04)

~~~json
{
  "source": "00bccb04",
  "target": "00499dd4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccb10`](#insn-00bccb10)

~~~json
{
  "source": "00bccb10",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccb18`](#insn-00bccb18)

~~~json
{
  "source": "00bccb18",
  "target": "01156738",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156738",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bccb24`](#insn-00bccb24)

~~~json
{
  "source": "00bccb24",
  "target": "00499dd4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccb30`](#insn-00bccb30)

~~~json
{
  "source": "00bccb30",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccb3c`](#insn-00bccb3c)

~~~json
{
  "source": "00bccb3c",
  "target": "01156758",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156758",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bccb48`](#insn-00bccb48)

~~~json
{
  "source": "00bccb48",
  "target": "00591b3c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccb58`](#insn-00bccb58)

~~~json
{
  "source": "00bccb58",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccb5c`](#insn-00bccb5c)

~~~json
{
  "source": "00bccb5c",
  "target": "01156760",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156760",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bccb68`](#insn-00bccb68)

~~~json
{
  "source": "00bccb68",
  "target": "00591b3c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccb74`](#insn-00bccb74)

~~~json
{
  "source": "00bccb74",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccba4`](#insn-00bccba4)

~~~json
{
  "source": "00bccba4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccba8`](#insn-00bccba8)

~~~json
{
  "source": "00bccba8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccbac`](#insn-00bccbac)

~~~json
{
  "source": "00bccbac",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00bccbbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bc9280`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9280.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0073.md#compare-03532f4280dcc590c4a745e86bb7f6ad)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bccbbc",
  "name": "_ZN8firebase13remote_config8internal20RemoteConfigInternal10GetBooleanEPKcPNS0_9ValueInfoE",
  "size": 244,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a70d33e2b1fda915b60c87d0234772c89364cee8de231925264c79fd1aff1994",
  "source_text_sha256": "a70d33e2b1fda915b60c87d0234772c89364cee8de231925264c79fd1aff1994",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bccbbc",
        "00bcccaf"
      ]
    ],
    "bytes_sha256": "26314ecb1eef7ddc213814a96307f20161c48abe772f5c5fd94e7c945d7b54d8",
    "instruction_count": 61,
    "instruction_bytes": 244,
    "body_bytes": 244,
    "indirect": 4,
    "unresolved": 4
  }
}
~~~

## 呼び出し元

- [00c62310](../00c62/00c62310.md)

## 呼び出し先

- [00499fe8](../00499/00499fe8.md)
- [00bcccb0](../00bcc/00bcccb0.md)
- [00c5f8f0](../00c5f/00c5f8f0.md)
- [00c5fcd0](../00c5f/00c5fcd0.md)

## 関連文字列（未確認候補）

~~~text
"Remote Config: Failed to retrieve %s value from key %s"
"boolean"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 952 bytes

~~~c

bool _ZN8firebase13remote_config8internal20RemoteConfigInternal10GetBooleanEPKcPNS0_9ValueInfoE
               (undefined8 *param_1,undefined8 param_2,long param_3)

{
  bool bVar1;
  char cVar2;
  char cVar3;
  long *plVar4;
  long lVar5;
  
  plVar4 = (long *)_ZNK8firebase3App9GetJNIEnvEv(*param_1);
  lVar5 = FUN_00bcccb0(plVar4,param_1[0x33],param_2,param_3);
  bVar1 = false;
  if (lVar5 != 0) {
    cVar2 = FUN_00499fe8(plVar4,lVar5,DAT_01156700);
    cVar3 = (**(code **)(*plVar4 + 0x720))(plVar4);
    bVar1 = cVar3 == '\0';
    if (!bVar1) {
      (**(code **)(*plVar4 + 0x80))(plVar4);
      (**(code **)(*plVar4 + 0x88))(plVar4);
      _ZN8firebase8LogErrorEPKcz
                ("Remote Config: Failed to retrieve %s value from key %s","boolean",param_2);
    }
    (**(code **)(*plVar4 + 0xb8))(plVar4,lVar5);
    if (param_3 != 0) {
      *(bool *)(param_3 + 4) = bVar1;
    }
    bVar1 = cVar2 != '\0' && bVar1;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bccbbc"></a> `00bccbbc` | `f7 0f 1c f8` | str x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bccbc0"></a> `00bccbc0` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bccbc4"></a> `00bccbc4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bccbc8"></a> `00bccbc8` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bccbcc"></a> `00bccbcc` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bccbd0"></a> `00bccbd0` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bccbd4"></a> `00bccbd4` | `00 00 40 f9` | ldr x0,[x0] | `FALL_THROUGH`
<a id="insn-00bccbd8"></a> `00bccbd8` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00bccbdc"></a> `00bccbdc` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-00bccbe0"></a> `00bccbe0` | `3c 4c 02 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bccbe4"></a> `00bccbe4` | `81 ce 40 f9` | ldr x1,[x20, #0x198] | `FALL_THROUGH`
<a id="insn-00bccbe8"></a> `00bccbe8` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00bccbec"></a> `00bccbec` | `e3 03 13 aa` | mov x3,x19 | `FALL_THROUGH`
<a id="insn-00bccbf0"></a> `00bccbf0` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bccbf4"></a> `00bccbf4` | `2f 00 00 94` | bl 0x00bcccb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bccbf8"></a> `00bccbf8` | `20 05 00 b4` | cbz x0,0x00bccc9c | `CONDITIONAL_JUMP`
<a id="insn-00bccbfc"></a> `00bccbfc` | `48 2c 00 d0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bccc00"></a> `00bccc00` | `02 81 43 f9` | ldr x2,[x8, #0x700] | `FALL_THROUGH`
<a id="insn-00bccc04"></a> `00bccc04` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bccc08"></a> `00bccc08` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bccc0c"></a> `00bccc0c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bccc10"></a> `00bccc10` | `f6 34 e3 97` | bl 0x00499fe8 | `UNCONDITIONAL_CALL`
<a id="insn-00bccc14"></a> `00bccc14` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bccc18"></a> `00bccc18` | `f7 03 00 2a` | mov w23,w0 | `FALL_THROUGH`
<a id="insn-00bccc1c"></a> `00bccc1c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bccc20"></a> `00bccc20` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00bccc24"></a> `00bccc24` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bccc28"></a> `00bccc28` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bccc2c"></a> `00bccc2c` | `20 02 00 54` | b.eq 0x00bccc70 | `CONDITIONAL_JUMP`
<a id="insn-00bccc30"></a> `00bccc30` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bccc34"></a> `00bccc34` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bccc38"></a> `00bccc38` | `08 41 40 f9` | ldr x8,[x8, #0x80] | `FALL_THROUGH`
<a id="insn-00bccc3c"></a> `00bccc3c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bccc40"></a> `00bccc40` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bccc44"></a> `00bccc44` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bccc48"></a> `00bccc48` | `08 45 40 f9` | ldr x8,[x8, #0x88] | `FALL_THROUGH`
<a id="insn-00bccc4c"></a> `00bccc4c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bccc50"></a> `00bccc50` | `a0 b6 ff b0` | adrp x0,0x2a1000 | `FALL_THROUGH`
<a id="insn-00bccc54"></a> `00bccc54` | `e1 b6 ff f0` | adrp x1,0x2ab000 | `FALL_THROUGH`
<a id="insn-00bccc58"></a> `00bccc58` | `00 24 25 91` | add x0,x0,#0x949 | `FALL_THROUGH`
<a id="insn-00bccc5c"></a> `00bccc5c` | `21 14 16 91` | add x1,x1,#0x585 | `FALL_THROUGH`
<a id="insn-00bccc60"></a> `00bccc60` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00bccc64"></a> `00bccc64` | `23 4b 02 94` | bl 0x00c5f8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bccc68"></a> `00bccc68` | `f6 03 1f 2a` | mov w22,wzr | `FALL_THROUGH`
<a id="insn-00bccc6c"></a> `00bccc6c` | `02 00 00 14` | b 0x00bccc74 | `UNCONDITIONAL_JUMP`
<a id="insn-00bccc70"></a> `00bccc70` | `36 00 80 52` | mov w22,#0x1 | `FALL_THROUGH`
<a id="insn-00bccc74"></a> `00bccc74` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bccc78"></a> `00bccc78` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bccc7c"></a> `00bccc7c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bccc80"></a> `00bccc80` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bccc84"></a> `00bccc84` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bccc88"></a> `00bccc88` | `53 00 00 b4` | cbz x19,0x00bccc90 | `CONDITIONAL_JUMP`
<a id="insn-00bccc8c"></a> `00bccc8c` | `76 12 00 39` | strb w22,[x19, #0x4] | `FALL_THROUGH`
<a id="insn-00bccc90"></a> `00bccc90` | `ff 1e 00 72` | tst w23,#0xff | `FALL_THROUGH`
<a id="insn-00bccc94"></a> `00bccc94` | `e8 07 9f 1a` | cset w8,ne | `FALL_THROUGH`
<a id="insn-00bccc98"></a> `00bccc98` | `00 01 16 0a` | and w0,w8,w22 | `FALL_THROUGH`
<a id="insn-00bccc9c"></a> `00bccc9c` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bccca0"></a> `00bccca0` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bccca4"></a> `00bccca4` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bccca8"></a> `00bccca8` | `f7 07 44 f8` | ldr x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bcccac"></a> `00bcccac` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bccbbc`](#insn-00bccbbc) 範囲 `[['00bccbbc', '00bccbfb']]`
  - `CONDITIONAL_JUMP` [`00bccbf8`](#insn-00bccbf8) → [`00bccc9c`](#insn-00bccc9c)
  - `FALL_THROUGH` [`00bccbf8`](#insn-00bccbf8) → [`00bccbfc`](#insn-00bccbfc)
- ブロック [`00bccbfc`](#insn-00bccbfc) 範囲 `[['00bccbfc', '00bccc2f']]`
  - `CONDITIONAL_JUMP` [`00bccc2c`](#insn-00bccc2c) → [`00bccc70`](#insn-00bccc70)
  - `FALL_THROUGH` [`00bccc2c`](#insn-00bccc2c) → [`00bccc30`](#insn-00bccc30)
- ブロック [`00bccc30`](#insn-00bccc30) 範囲 `[['00bccc30', '00bccc6f']]`
  - `UNCONDITIONAL_JUMP` [`00bccc6c`](#insn-00bccc6c) → [`00bccc74`](#insn-00bccc74)
- ブロック [`00bccc70`](#insn-00bccc70) 範囲 `[['00bccc70', '00bccc73']]`
  - `FALL_THROUGH` [`00bccc70`](#insn-00bccc70) → [`00bccc74`](#insn-00bccc74)
- ブロック [`00bccc74`](#insn-00bccc74) 範囲 `[['00bccc74', '00bccc8b']]`
  - `CONDITIONAL_JUMP` [`00bccc88`](#insn-00bccc88) → [`00bccc90`](#insn-00bccc90)
  - `FALL_THROUGH` [`00bccc88`](#insn-00bccc88) → [`00bccc8c`](#insn-00bccc8c)
- ブロック [`00bccc8c`](#insn-00bccc8c) 範囲 `[['00bccc8c', '00bccc8f']]`
  - `FALL_THROUGH` [`00bccc8c`](#insn-00bccc8c) → [`00bccc90`](#insn-00bccc90)
- ブロック [`00bccc90`](#insn-00bccc90) 範囲 `[['00bccc90', '00bccc9b']]`
  - `FALL_THROUGH` [`00bccc98`](#insn-00bccc98) → [`00bccc9c`](#insn-00bccc9c)
- ブロック [`00bccc9c`](#insn-00bccc9c) 範囲 `[['00bccc9c', '00bcccaf']]`

## 命令位置別の参照

- [`00bccbbc`](#insn-00bccbbc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccbc0`](#insn-00bccbc0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccbc4`](#insn-00bccbc4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccbc8`](#insn-00bccbc8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccbe0`](#insn-00bccbe0) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00bccbf4`](#insn-00bccbf4) → [`00bcccb0`](00bcccb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bcccb0` · 推定シンボル `None` · 推定型 `None`
- [`00bccbf8`](#insn-00bccbf8) → [`00bccc9c`](#insn-00bccc9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccc00`](#insn-00bccc00) → `01156700`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bccc10`](#insn-00bccc10) → [`00499fe8`](../00499/00499fe8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00499fe8` · 推定シンボル `None` · 推定型 `None`
- [`00bccc2c`](#insn-00bccc2c) → [`00bccc70`](#insn-00bccc70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccc58`](#insn-00bccc58) → `002a1949`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bccc5c`](#insn-00bccc5c) → `002ab585`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bccc64`](#insn-00bccc64) → [`00c5f8f0`](../00c5f/00c5f8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bccc6c`](#insn-00bccc6c) → [`00bccc74`](#insn-00bccc74) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccc88`](#insn-00bccc88) → [`00bccc90`](#insn-00bccc90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccc9c`](#insn-00bccc9c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccca0`](#insn-00bccca0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccca4`](#insn-00bccca4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bccbbc`](#insn-00bccbbc)

~~~json
{
  "source": "00bccbbc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccbc0`](#insn-00bccbc0)

~~~json
{
  "source": "00bccbc0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccbc4`](#insn-00bccbc4)

~~~json
{
  "source": "00bccbc4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccbc8`](#insn-00bccbc8)

~~~json
{
  "source": "00bccbc8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccbe0`](#insn-00bccbe0)

~~~json
{
  "source": "00bccbe0",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccbf4`](#insn-00bccbf4)

~~~json
{
  "source": "00bccbf4",
  "target": "00bcccb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccbf8`](#insn-00bccbf8)

~~~json
{
  "source": "00bccbf8",
  "target": "00bccc9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccc00`](#insn-00bccc00)

~~~json
{
  "source": "00bccc00",
  "target": "01156700",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156700",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bccc10`](#insn-00bccc10)

~~~json
{
  "source": "00bccc10",
  "target": "00499fe8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccc2c`](#insn-00bccc2c)

~~~json
{
  "source": "00bccc2c",
  "target": "00bccc70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccc58`](#insn-00bccc58)

~~~json
{
  "source": "00bccc58",
  "target": "002a1949",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a1949",
  "offset": 0,
  "size": 55,
  "datatype": "string",
  "bytes": "52656d6f746520436f6e6669673a204661696c656420746f2072657472696576",
  "capture_start": "002a1949",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bccc5c`](#insn-00bccc5c)

~~~json
{
  "source": "00bccc5c",
  "target": "002ab585",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ab585",
  "offset": 0,
  "size": 8,
  "datatype": "string",
  "bytes": "626f6f6c65616e00",
  "capture_start": "002ab585",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bccc64`](#insn-00bccc64)

~~~json
{
  "source": "00bccc64",
  "target": "00c5f8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccc6c`](#insn-00bccc6c)

~~~json
{
  "source": "00bccc6c",
  "target": "00bccc74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccc88`](#insn-00bccc88)

~~~json
{
  "source": "00bccc88",
  "target": "00bccc90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccc9c`](#insn-00bccc9c)

~~~json
{
  "source": "00bccc9c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccca0`](#insn-00bccca0)

~~~json
{
  "source": "00bccca0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccca4`](#insn-00bccca4)

~~~json
{
  "source": "00bccca4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

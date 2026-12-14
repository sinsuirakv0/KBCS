# 00bbdb4c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bba210`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba210.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-c79413f8bc6f2c0ce0bf0e3168362bc2)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbdb4c",
  "name": "_ZN8firebase9messaging18firebase_messaging13CacheFieldIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "3f5db70564a25aef4a23d787f48c7197972c27b99addb2485aa76a57593ae4ae",
  "source_text_sha256": "3f5db70564a25aef4a23d787f48c7197972c27b99addb2485aa76a57593ae4ae",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbdb4c",
        "00bbdbbb"
      ]
    ],
    "bytes_sha256": "89ce99e4173bb2d2c987197cf333d8afbf1b5d30782bb3891205200c4c900fcd",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5fb40](../00c5f/00c5fb40.md)
- [00c5fb60](../00c5f/00c5fb60.md)

## 関連文字列（未確認候補）

~~~text
"%PG%com/google/firebase/messaging/FirebaseMessaging"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 687 bytes

~~~c

void _ZN8firebase9messaging18firebase_messaging13CacheFieldIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01156458 == 0) {
    DAT_01156458 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/messaging/FirebaseMessaging",0)
    ;
  }
  _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc
            (param_1,DAT_01156458,&DAT_0030fd08,1,&DAT_011564c0,
             "com/google/firebase/messaging/FirebaseMessaging");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbdb4c"></a> `00bbdb4c` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bbdb50"></a> `00bbdb50` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbdb54"></a> `00bbdb54` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbdb58"></a> `00bbdb58` | `d4 2c 00 b0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbdb5c"></a> `00bbdb5c` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bbdb60"></a> `00bbdb60` | `81 2e 42 f9` | ldr x1,[x20, #0x458] | `FALL_THROUGH`
<a id="insn-00bbdb64"></a> `00bbdb64` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbdb68"></a> `00bbdb68` | `41 01 00 b5` | cbnz x1,0x00bbdb90 | `CONDITIONAL_JUMP`
<a id="insn-00bbdb6c"></a> `00bbdb6c` | `e3 b7 ff d0` | adrp x3,0x2bb000 | `FALL_THROUGH`
<a id="insn-00bbdb70"></a> `00bbdb70` | `63 60 2e 91` | add x3,x3,#0xb98 | `FALL_THROUGH`
<a id="insn-00bbdb74"></a> `00bbdb74` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbdb78"></a> `00bbdb78` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bbdb7c"></a> `00bbdb7c` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bbdb80"></a> `00bbdb80` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bbdb84"></a> `00bbdb84` | `f7 87 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdb88"></a> `00bbdb88` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bbdb8c"></a> `00bbdb8c` | `80 2e 02 f9` | str x0,[x20, #0x458] | `FALL_THROUGH`
<a id="insn-00bbdb90"></a> `00bbdb90` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbdb94"></a> `00bbdb94` | `82 ba ff d0` | adrp x2,0x30f000 | `FALL_THROUGH`
<a id="insn-00bbdb98"></a> `00bbdb98` | `c4 2c 00 b0` | adrp x4,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbdb9c"></a> `00bbdb9c` | `e5 b7 ff d0` | adrp x5,0x2bb000 | `FALL_THROUGH`
<a id="insn-00bbdba0"></a> `00bbdba0` | `42 20 34 91` | add x2,x2,#0xd08 | `FALL_THROUGH`
<a id="insn-00bbdba4"></a> `00bbdba4` | `84 00 13 91` | add x4,x4,#0x4c0 | `FALL_THROUGH`
<a id="insn-00bbdba8"></a> `00bbdba8` | `a5 60 2e 91` | add x5,x5,#0xb98 | `FALL_THROUGH`
<a id="insn-00bbdbac"></a> `00bbdbac` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bbdbb0"></a> `00bbdbb0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbdbb4"></a> `00bbdbb4` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbdbb8"></a> `00bbdbb8` | `e2 87 02 14` | b 0x00c5fb40 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbdb4c`](#insn-00bbdb4c) 範囲 `[['00bbdb4c', '00bbdb6b']]`
  - `CONDITIONAL_JUMP` [`00bbdb68`](#insn-00bbdb68) → [`00bbdb90`](#insn-00bbdb90)
  - `FALL_THROUGH` [`00bbdb68`](#insn-00bbdb68) → [`00bbdb6c`](#insn-00bbdb6c)
- ブロック [`00bbdb6c`](#insn-00bbdb6c) 範囲 `[['00bbdb6c', '00bbdb8f']]`
  - `FALL_THROUGH` [`00bbdb8c`](#insn-00bbdb8c) → [`00bbdb90`](#insn-00bbdb90)
- ブロック [`00bbdb90`](#insn-00bbdb90) 範囲 `[['00bbdb90', '00bbdbbb']]`

## 命令位置別の参照

- [`00bbdb4c`](#insn-00bbdb4c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdb50`](#insn-00bbdb50) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdb60`](#insn-00bbdb60) → `01156458`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbdb68`](#insn-00bbdb68) → [`00bbdb90`](#insn-00bbdb90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdb70`](#insn-00bbdb70) → `002bbb98`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbdb84`](#insn-00bbdb84) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bbdb8c`](#insn-00bbdb8c) → `01156458`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbdb90`](#insn-00bbdb90) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdba0`](#insn-00bbdba0) → `0030fd08`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdba4`](#insn-00bbdba4) → `011564c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdba8`](#insn-00bbdba8) → `002bbb98`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbdbb8`](#insn-00bbdbb8) → [`00c5fb40`](../00c5f/00c5fb40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb40` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbdb4c`](#insn-00bbdb4c)

~~~json
{
  "source": "00bbdb4c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdb50`](#insn-00bbdb50)

~~~json
{
  "source": "00bbdb50",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdb60`](#insn-00bbdb60)

~~~json
{
  "source": "00bbdb60",
  "target": "01156458",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156458",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbdb68`](#insn-00bbdb68)

~~~json
{
  "source": "00bbdb68",
  "target": "00bbdb90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdb70`](#insn-00bbdb70)

~~~json
{
  "source": "00bbdb70",
  "target": "002bbb98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bbb94",
  "offset": 4,
  "size": 52,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f6d6573736167696e",
  "capture_start": "002bbb94",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bbdb84`](#insn-00bbdb84)

~~~json
{
  "source": "00bbdb84",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdb8c`](#insn-00bbdb8c)

~~~json
{
  "source": "00bbdb8c",
  "target": "01156458",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156458",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbdb90`](#insn-00bbdb90)

~~~json
{
  "source": "00bbdb90",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdba0`](#insn-00bbdba0)

~~~json
{
  "source": "00bbdba0",
  "target": "0030fd08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdba4`](#insn-00bbdba4)

~~~json
{
  "source": "00bbdba4",
  "target": "011564c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdba8`](#insn-00bbdba8)

~~~json
{
  "source": "00bbdba8",
  "target": "002bbb98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bbb94",
  "offset": 4,
  "size": 52,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f6d6573736167696e",
  "capture_start": "002bbb94",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bbdbb8`](#insn-00bbdbb8)

~~~json
{
  "source": "00bbdbb8",
  "target": "00c5fb40",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00bdd1ec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd98b0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd98b0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0077.md#compare-a4906b5c579355a1e844a9610f7df2c2)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdd1ec",
  "name": "_ZN8firebase4auth15phonecredential13CacheFieldIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e6e68b52a0558afac94a1ab68268f1672050ce9a4801af962edf76b86886fb04",
  "source_text_sha256": "e6e68b52a0558afac94a1ab68268f1672050ce9a4801af962edf76b86886fb04",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdd1ec",
        "00bdd25b"
      ]
    ],
    "bytes_sha256": "95e990f101340b2e3547a48ba516d1b9d7817186ae7eb29cb5338a8bf9875e20",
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
"%PG%com/google/firebase/auth/PhoneAuthCredential"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 862 bytes

~~~c

void _ZN8firebase4auth15phonecredential13CacheFieldIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
                    /* try { // try from 00bdd208 to 00cdd213 has its CatchHandler @ 00be3638 */
  if (DAT_01156e88 == 0) {
                    /* try { // try from 00bdd214 to 00cdd40b has its CatchHandler @ 00bdb560 */
    DAT_01156e88 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/PhoneAuthCredential",0);
  }
  _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc
            (param_1,DAT_01156e88,&DAT_003116b0,1,&DAT_01156ea0,
             "com/google/firebase/auth/PhoneAuthCredential");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdd1ec"></a> `00bdd1ec` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdd1f0"></a> `00bdd1f0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdd1f4"></a> `00bdd1f4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdd1f8"></a> `00bdd1f8` | `d4 2b 00 b0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdd1fc"></a> `00bdd1fc` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bdd200"></a> `00bdd200` | `81 46 47 f9` | ldr x1,[x20, #0xe88] | `FALL_THROUGH`
<a id="insn-00bdd204"></a> `00bdd204` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdd208"></a> `00bdd208` | `41 01 00 b5` | cbnz x1,0x00bdd230 | `CONDITIONAL_JUMP`
<a id="insn-00bdd20c"></a> `00bdd20c` | `c3 b6 ff b0` | adrp x3,0x2b6000 | `FALL_THROUGH`
<a id="insn-00bdd210"></a> `00bdd210` | `63 f0 2a 91` | add x3,x3,#0xabc | `FALL_THROUGH`
<a id="insn-00bdd214"></a> `00bdd214` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdd218"></a> `00bdd218` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bdd21c"></a> `00bdd21c` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdd220"></a> `00bdd220` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdd224"></a> `00bdd224` | `4f 0a 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdd228"></a> `00bdd228` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bdd22c"></a> `00bdd22c` | `80 46 07 f9` | str x0,[x20, #0xe88] | `FALL_THROUGH`
<a id="insn-00bdd230"></a> `00bdd230` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdd234"></a> `00bdd234` | `a2 b9 ff 90` | adrp x2,0x311000 | `FALL_THROUGH`
<a id="insn-00bdd238"></a> `00bdd238` | `c4 2b 00 b0` | adrp x4,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdd23c"></a> `00bdd23c` | `c5 b6 ff b0` | adrp x5,0x2b6000 | `FALL_THROUGH`
<a id="insn-00bdd240"></a> `00bdd240` | `42 c0 1a 91` | add x2,x2,#0x6b0 | `FALL_THROUGH`
<a id="insn-00bdd244"></a> `00bdd244` | `84 80 3a 91` | add x4,x4,#0xea0 | `FALL_THROUGH`
<a id="insn-00bdd248"></a> `00bdd248` | `a5 f0 2a 91` | add x5,x5,#0xabc | `FALL_THROUGH`
<a id="insn-00bdd24c"></a> `00bdd24c` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bdd250"></a> `00bdd250` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdd254"></a> `00bdd254` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdd258"></a> `00bdd258` | `3a 0a 02 14` | b 0x00c5fb40 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdd1ec`](#insn-00bdd1ec) 範囲 `[['00bdd1ec', '00bdd207']]`
  - `FALL_THROUGH` [`00bdd204`](#insn-00bdd204) → [`00bdd208`](#insn-00bdd208)
- ブロック [`00bdd208`](#insn-00bdd208) 範囲 `[['00bdd208', '00bdd20b']]`
  - `CONDITIONAL_JUMP` [`00bdd208`](#insn-00bdd208) → [`00bdd230`](#insn-00bdd230)
  - `FALL_THROUGH` [`00bdd208`](#insn-00bdd208) → [`00bdd20c`](#insn-00bdd20c)
- ブロック [`00bdd20c`](#insn-00bdd20c) 範囲 `[['00bdd20c', '00bdd213']]`
  - `FALL_THROUGH` [`00bdd210`](#insn-00bdd210) → [`00bdd214`](#insn-00bdd214)
- ブロック [`00bdd214`](#insn-00bdd214) 範囲 `[['00bdd214', '00bdd22f']]`
  - `FALL_THROUGH` [`00bdd22c`](#insn-00bdd22c) → [`00bdd230`](#insn-00bdd230)
- ブロック [`00bdd230`](#insn-00bdd230) 範囲 `[['00bdd230', '00bdd25b']]`

## 命令位置別の参照

- [`00bdd1ec`](#insn-00bdd1ec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd1f0`](#insn-00bdd1f0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd200`](#insn-00bdd200) → `01156e88`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdd208`](#insn-00bdd208) → [`00bdd230`](#insn-00bdd230) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd210`](#insn-00bdd210) → `002b6abc`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdd224`](#insn-00bdd224) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdd22c`](#insn-00bdd22c) → `01156e88`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdd230`](#insn-00bdd230) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd240`](#insn-00bdd240) → `003116b0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd244`](#insn-00bdd244) → `01156ea0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd248`](#insn-00bdd248) → `002b6abc`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdd258`](#insn-00bdd258) → [`00c5fb40`](../00c5f/00c5fb40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb40` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdd1ec`](#insn-00bdd1ec)

~~~json
{
  "source": "00bdd1ec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd1f0`](#insn-00bdd1f0)

~~~json
{
  "source": "00bdd1f0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd200`](#insn-00bdd200)

~~~json
{
  "source": "00bdd200",
  "target": "01156e88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdd208`](#insn-00bdd208)

~~~json
{
  "source": "00bdd208",
  "target": "00bdd230",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd210`](#insn-00bdd210)

~~~json
{
  "source": "00bdd210",
  "target": "002b6abc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b6ab8",
  "offset": 4,
  "size": 49,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f50686f",
  "capture_start": "002b6ab8",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdd224`](#insn-00bdd224)

~~~json
{
  "source": "00bdd224",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdd22c`](#insn-00bdd22c)

~~~json
{
  "source": "00bdd22c",
  "target": "01156e88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdd230`](#insn-00bdd230)

~~~json
{
  "source": "00bdd230",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd240`](#insn-00bdd240)

~~~json
{
  "source": "00bdd240",
  "target": "003116b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd244`](#insn-00bdd244)

~~~json
{
  "source": "00bdd244",
  "target": "01156ea0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd248`](#insn-00bdd248)

~~~json
{
  "source": "00bdd248",
  "target": "002b6abc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b6ab8",
  "offset": 4,
  "size": 49,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f50686f",
  "capture_start": "002b6ab8",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdd258`](#insn-00bdd258)

~~~json
{
  "source": "00bdd258",
  "target": "00c5fb40",
  "target_space": "ram",
  "resolution": "function"
}
~~~

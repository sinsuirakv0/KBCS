# 00bdabb8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd727c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd727c.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0016.md#compare-b832b93dcca5719e8e39b0d641759c68)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdabb8",
  "name": "_ZN8firebase4auth13playgamescred10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4b61bc4e391400fbb56825c06a4ee3b95f4299b96fc61800ed7d244170b549e6",
  "source_text_sha256": "4b61bc4e391400fbb56825c06a4ee3b95f4299b96fc61800ed7d244170b549e6",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdabb8",
        "00bdabfb"
      ]
    ],
    "bytes_sha256": "cdac23edb2b914cec419eff1fcfa0d6c99cdaabddbce7c64dde66e4713834912",
    "instruction_count": 17,
    "instruction_bytes": 68,
    "body_bytes": 68,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5fb60](../00c5f/00c5fb60.md)

## 関連文字列（未確認候補）

~~~text
"%PG%com/google/firebase/auth/PlayGamesAuthProvider"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1148 bytes

~~~c

long _ZN8firebase4auth13playgamescred10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE
               (undefined8 param_1,undefined8 param_2,undefined4 param_3)

{
                    /* catch() { ... } // from try @ 00bd86f4 with catch @ 00bdabb8 */
                    /* catch() { ... } // from try @ 00bd8670 with catch @ 00bdabc0 */
                    /* catch() { ... } // from try @ 00bd85ec with catch @ 00bdabc8 */
  if (DAT_01156c98 == 0) {
                    /* catch() { ... } // from try @ 00bd8560 with catch @ 00bdabd0 */
                    /* catch() { ... } // from try @ 00bd716c with catch @ 00bdabd8 */
                    /* catch() { ... } // from try @ 00bd7154 with catch @ 00bdabdc */
    DAT_01156c98 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/PlayGamesAuthProvider",
                              param_3);
  }
                    /* catch() { ... } // from try @ 00bd7ca8 with catch @ 00bdabf0 */
  return DAT_01156c98;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdabb8"></a> `00bdabb8` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdabbc"></a> `00bdabbc` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdabc0"></a> `00bdabc0` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdabc4"></a> `00bdabc4` | `f3 2b 00 90` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdabc8"></a> `00bdabc8` | `68 4e 46 f9` | ldr x8,[x19, #0xc98] | `FALL_THROUGH`
<a id="insn-00bdabcc"></a> `00bdabcc` | `08 01 00 b5` | cbnz x8,0x00bdabec | `CONDITIONAL_JUMP`
<a id="insn-00bdabd0"></a> `00bdabd0` | `c3 b6 ff d0` | adrp x3,0x2b4000 | `FALL_THROUGH`
<a id="insn-00bdabd4"></a> `00bdabd4` | `e4 03 02 2a` | mov w4,w2 | `FALL_THROUGH`
<a id="insn-00bdabd8"></a> `00bdabd8` | `63 94 14 91` | add x3,x3,#0x525 | `FALL_THROUGH`
<a id="insn-00bdabdc"></a> `00bdabdc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdabe0"></a> `00bdabe0` | `e0 13 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdabe4"></a> `00bdabe4` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bdabe8"></a> `00bdabe8` | `60 4e 06 f9` | str x0,[x19, #0xc98] | `FALL_THROUGH`
<a id="insn-00bdabec"></a> `00bdabec` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdabf0"></a> `00bdabf0` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bdabf4"></a> `00bdabf4` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdabf8"></a> `00bdabf8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdabb8`](#insn-00bdabb8) 範囲 `[['00bdabb8', '00bdabbf']]`
  - `FALL_THROUGH` [`00bdabbc`](#insn-00bdabbc) → [`00bdabc0`](#insn-00bdabc0)
- ブロック [`00bdabc0`](#insn-00bdabc0) 範囲 `[['00bdabc0', '00bdabc7']]`
  - `FALL_THROUGH` [`00bdabc4`](#insn-00bdabc4) → [`00bdabc8`](#insn-00bdabc8)
- ブロック [`00bdabc8`](#insn-00bdabc8) 範囲 `[['00bdabc8', '00bdabcf']]`
  - `CONDITIONAL_JUMP` [`00bdabcc`](#insn-00bdabcc) → [`00bdabec`](#insn-00bdabec)
  - `FALL_THROUGH` [`00bdabcc`](#insn-00bdabcc) → [`00bdabd0`](#insn-00bdabd0)
- ブロック [`00bdabd0`](#insn-00bdabd0) 範囲 `[['00bdabd0', '00bdabd7']]`
  - `FALL_THROUGH` [`00bdabd4`](#insn-00bdabd4) → [`00bdabd8`](#insn-00bdabd8)
- ブロック [`00bdabd8`](#insn-00bdabd8) 範囲 `[['00bdabd8', '00bdabdb']]`
  - `FALL_THROUGH` [`00bdabd8`](#insn-00bdabd8) → [`00bdabdc`](#insn-00bdabdc)
- ブロック [`00bdabdc`](#insn-00bdabdc) 範囲 `[['00bdabdc', '00bdabeb']]`
  - `FALL_THROUGH` [`00bdabe8`](#insn-00bdabe8) → [`00bdabec`](#insn-00bdabec)
- ブロック [`00bdabec`](#insn-00bdabec) 範囲 `[['00bdabec', '00bdabef']]`
  - `FALL_THROUGH` [`00bdabec`](#insn-00bdabec) → [`00bdabf0`](#insn-00bdabf0)
- ブロック [`00bdabf0`](#insn-00bdabf0) 範囲 `[['00bdabf0', '00bdabfb']]`

## 命令位置別の参照

- [`00bdabb8`](#insn-00bdabb8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdabbc`](#insn-00bdabbc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdabc8`](#insn-00bdabc8) → `01156c98`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdabcc`](#insn-00bdabcc) → [`00bdabec`](#insn-00bdabec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdabd8`](#insn-00bdabd8) → `002b4525`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdabe0`](#insn-00bdabe0) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdabe8`](#insn-00bdabe8) → `01156c98`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdabec`](#insn-00bdabec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdabb8`](#insn-00bdabb8)

~~~json
{
  "source": "00bdabb8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdabbc`](#insn-00bdabbc)

~~~json
{
  "source": "00bdabbc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdabc8`](#insn-00bdabc8)

~~~json
{
  "source": "00bdabc8",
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
- 参照命令 [`00bdabcc`](#insn-00bdabcc)

~~~json
{
  "source": "00bdabcc",
  "target": "00bdabec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdabd8`](#insn-00bdabd8)

~~~json
{
  "source": "00bdabd8",
  "target": "002b4525",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b4521",
  "offset": 4,
  "size": 51,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f506c61",
  "capture_start": "002b4521",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdabe0`](#insn-00bdabe0)

~~~json
{
  "source": "00bdabe0",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdabe8`](#insn-00bdabe8)

~~~json
{
  "source": "00bdabe8",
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
- 参照命令 [`00bdabec`](#insn-00bdabec)

~~~json
{
  "source": "00bdabec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

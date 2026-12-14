# 00bdacb8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd737c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd737c.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0016.md#compare-28409e29b74b0f389cb19be2490fae79)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdacb8",
  "name": "_ZN8firebase4auth13playgamescred12ReleaseClassEP7_JNIEnv",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9d41d1f1c6aae60c4d2c354465b0f11479560891ffa0374022d5a0ff6dcc00e2",
  "source_text_sha256": "9d41d1f1c6aae60c4d2c354465b0f11479560891ffa0374022d5a0ff6dcc00e2",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdacb8",
        "00bdad27"
      ]
    ],
    "bytes_sha256": "3f2ef59248c6ff03b439562ff08edf635d144b24d73ca8d7f89439e3966327f5",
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

## 疑似コード / UTF-8 1345 bytes

~~~c

void _ZN8firebase4auth13playgamescred12ReleaseClassEP7_JNIEnv(long *param_1)

{
                    /* catch() { ... } // from try @ 00bd70e4 with catch @ 00bdacbc */
                    /* catch() { ... } // from try @ 00bda210 with catch @ 00bdacd0 */
  if (DAT_01156c98 != 0) {
                    /* catch() { ... } // from try @ 00bda1f0 with catch @ 00bdacd8 */
                    /* catch() { ... } // from try @ 00bda1e0 with catch @ 00bdace0 */
    if (DAT_01156ca0 != '\0') {
                    /* catch() { ... } // from try @ 00bd9efc with catch @ 00bdace8 */
                    /* catch() { ... } // from try @ 00bd9ed8 with catch @ 00bdacf0 */
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_01156ca0 = '\0';
    }
                    /* catch() { ... } // from try @ 00bd9d70 with catch @ 00bdacf8 */
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
                    /* catch() { ... } // from try @ 00bd9d5c with catch @ 00bdad00 */
                    /* catch() { ... } // from try @ 00bd9d3c with catch @ 00bdad08 */
                    /* catch() { ... } // from try @ 00bd9d2c with catch @ 00bdad10 */
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_01156c98);
    DAT_01156c98 = 0;
  }
                    /* catch() { ... } // from try @ 00bd5be4 with catch @ 00bdad18 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdacb8"></a> `00bdacb8` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bdacbc"></a> `00bdacbc` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdacc0"></a> `00bdacc0` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdacc4"></a> `00bdacc4` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bdacc8"></a> `00bdacc8` | `f4 2b 00 90` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdaccc"></a> `00bdaccc` | `81 4e 46 f9` | ldr x1,[x20, #0xc98] | `FALL_THROUGH`
<a id="insn-00bdacd0"></a> `00bdacd0` | `41 02 00 b4` | cbz x1,0x00bdad18 | `CONDITIONAL_JUMP`
<a id="insn-00bdacd4"></a> `00bdacd4` | `f5 2b 00 90` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdacd8"></a> `00bdacd8` | `a8 82 72 39` | ldrb w8,[x21, #0xca0] | `FALL_THROUGH`
<a id="insn-00bdacdc"></a> `00bdacdc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdace0"></a> `00bdace0` | `c8 00 00 34` | cbz w8,0x00bdacf8 | `CONDITIONAL_JUMP`
<a id="insn-00bdace4"></a> `00bdace4` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdace8"></a> `00bdace8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdacec"></a> `00bdacec` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00bdacf0"></a> `00bdacf0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdacf4"></a> `00bdacf4` | `bf 82 32 39` | strb wzr,[x21, #0xca0] | `FALL_THROUGH`
<a id="insn-00bdacf8"></a> `00bdacf8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdacfc"></a> `00bdacfc` | `ad 13 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdad00"></a> `00bdad00` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdad04"></a> `00bdad04` | `81 4e 46 f9` | ldr x1,[x20, #0xc98] | `FALL_THROUGH`
<a id="insn-00bdad08"></a> `00bdad08` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdad0c"></a> `00bdad0c` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00bdad10"></a> `00bdad10` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdad14"></a> `00bdad14` | `9f 4e 06 f9` | str xzr,[x20, #0xc98] | `FALL_THROUGH`
<a id="insn-00bdad18"></a> `00bdad18` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdad1c"></a> `00bdad1c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdad20"></a> `00bdad20` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bdad24"></a> `00bdad24` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdacb8`](#insn-00bdacb8) 範囲 `[['00bdacb8', '00bdacbb']]`
  - `FALL_THROUGH` [`00bdacb8`](#insn-00bdacb8) → [`00bdacbc`](#insn-00bdacbc)
- ブロック [`00bdacbc`](#insn-00bdacbc) 範囲 `[['00bdacbc', '00bdaccf']]`
  - `FALL_THROUGH` [`00bdaccc`](#insn-00bdaccc) → [`00bdacd0`](#insn-00bdacd0)
- ブロック [`00bdacd0`](#insn-00bdacd0) 範囲 `[['00bdacd0', '00bdacd3']]`
  - `CONDITIONAL_JUMP` [`00bdacd0`](#insn-00bdacd0) → [`00bdad18`](#insn-00bdad18)
  - `FALL_THROUGH` [`00bdacd0`](#insn-00bdacd0) → [`00bdacd4`](#insn-00bdacd4)
- ブロック [`00bdacd4`](#insn-00bdacd4) 範囲 `[['00bdacd4', '00bdacd7']]`
  - `FALL_THROUGH` [`00bdacd4`](#insn-00bdacd4) → [`00bdacd8`](#insn-00bdacd8)
- ブロック [`00bdacd8`](#insn-00bdacd8) 範囲 `[['00bdacd8', '00bdacdf']]`
  - `FALL_THROUGH` [`00bdacdc`](#insn-00bdacdc) → [`00bdace0`](#insn-00bdace0)
- ブロック [`00bdace0`](#insn-00bdace0) 範囲 `[['00bdace0', '00bdace3']]`
  - `CONDITIONAL_JUMP` [`00bdace0`](#insn-00bdace0) → [`00bdacf8`](#insn-00bdacf8)
  - `FALL_THROUGH` [`00bdace0`](#insn-00bdace0) → [`00bdace4`](#insn-00bdace4)
- ブロック [`00bdace4`](#insn-00bdace4) 範囲 `[['00bdace4', '00bdace7']]`
  - `FALL_THROUGH` [`00bdace4`](#insn-00bdace4) → [`00bdace8`](#insn-00bdace8)
- ブロック [`00bdace8`](#insn-00bdace8) 範囲 `[['00bdace8', '00bdacef']]`
  - `FALL_THROUGH` [`00bdacec`](#insn-00bdacec) → [`00bdacf0`](#insn-00bdacf0)
- ブロック [`00bdacf0`](#insn-00bdacf0) 範囲 `[['00bdacf0', '00bdacf7']]`
  - `FALL_THROUGH` [`00bdacf4`](#insn-00bdacf4) → [`00bdacf8`](#insn-00bdacf8)
- ブロック [`00bdacf8`](#insn-00bdacf8) 範囲 `[['00bdacf8', '00bdacff']]`
  - `FALL_THROUGH` [`00bdacfc`](#insn-00bdacfc) → [`00bdad00`](#insn-00bdad00)
- ブロック [`00bdad00`](#insn-00bdad00) 範囲 `[['00bdad00', '00bdad07']]`
  - `FALL_THROUGH` [`00bdad04`](#insn-00bdad04) → [`00bdad08`](#insn-00bdad08)
- ブロック [`00bdad08`](#insn-00bdad08) 範囲 `[['00bdad08', '00bdad0f']]`
  - `FALL_THROUGH` [`00bdad0c`](#insn-00bdad0c) → [`00bdad10`](#insn-00bdad10)
- ブロック [`00bdad10`](#insn-00bdad10) 範囲 `[['00bdad10', '00bdad17']]`
  - `FALL_THROUGH` [`00bdad14`](#insn-00bdad14) → [`00bdad18`](#insn-00bdad18)
- ブロック [`00bdad18`](#insn-00bdad18) 範囲 `[['00bdad18', '00bdad27']]`

## 命令位置別の参照

- [`00bdacb8`](#insn-00bdacb8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdacbc`](#insn-00bdacbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdacc0`](#insn-00bdacc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaccc`](#insn-00bdaccc) → `01156c98`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdacd0`](#insn-00bdacd0) → [`00bdad18`](#insn-00bdad18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdacd8`](#insn-00bdacd8) → `01156ca0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdace0`](#insn-00bdace0) → [`00bdacf8`](#insn-00bdacf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdacf4`](#insn-00bdacf4) → `01156ca0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdacfc`](#insn-00bdacfc) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bdad04`](#insn-00bdad04) → `01156c98`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdad14`](#insn-00bdad14) → `01156c98`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdad18`](#insn-00bdad18) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdad1c`](#insn-00bdad1c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdacb8`](#insn-00bdacb8)

~~~json
{
  "source": "00bdacb8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdacbc`](#insn-00bdacbc)

~~~json
{
  "source": "00bdacbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdacc0`](#insn-00bdacc0)

~~~json
{
  "source": "00bdacc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaccc`](#insn-00bdaccc)

~~~json
{
  "source": "00bdaccc",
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
- 参照命令 [`00bdacd0`](#insn-00bdacd0)

~~~json
{
  "source": "00bdacd0",
  "target": "00bdad18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdacd8`](#insn-00bdacd8)

~~~json
{
  "source": "00bdacd8",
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
- 参照命令 [`00bdace0`](#insn-00bdace0)

~~~json
{
  "source": "00bdace0",
  "target": "00bdacf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdacf4`](#insn-00bdacf4)

~~~json
{
  "source": "00bdacf4",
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
- 参照命令 [`00bdacfc`](#insn-00bdacfc)

~~~json
{
  "source": "00bdacfc",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdad04`](#insn-00bdad04)

~~~json
{
  "source": "00bdad04",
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
- 参照命令 [`00bdad14`](#insn-00bdad14)

~~~json
{
  "source": "00bdad14",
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
- 参照命令 [`00bdad18`](#insn-00bdad18)

~~~json
{
  "source": "00bdad18",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdad1c`](#insn-00bdad1c)

~~~json
{
  "source": "00bdad1c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

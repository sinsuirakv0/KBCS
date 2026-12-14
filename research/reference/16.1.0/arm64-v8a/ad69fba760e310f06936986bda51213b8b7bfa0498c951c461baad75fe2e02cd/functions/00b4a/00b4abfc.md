# 00b4abfc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b472c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b472c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0063.md#compare-870a4a2927f3725e2511dd1b1415c5e8)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4abfc",
  "name": "_ZN8firebase4util3log12ReleaseClassEP7_JNIEnv",
  "size": 160,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4a771821a82a8a0544109858219702a2f36609dc9c5b5971b8a89f6f28f5ba2b",
  "source_text_sha256": "4a771821a82a8a0544109858219702a2f36609dc9c5b5971b8a89f6f28f5ba2b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b4abfc",
        "00b4ac9b"
      ]
    ],
    "bytes_sha256": "bd9887d1214658f02b263caa4887a3d5aa36763b614454deec3c962167d4256d",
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

## 疑似コード / UTF-8 794 bytes

~~~c

void _ZN8firebase4util3log12ReleaseClassEP7_JNIEnv(long *param_1)

{
  char cVar1;
  
                    /* try { // try from 00b4ac08 to 00c4ac0f has its CatchHandler @ 00b4acc0 */
  if (DAT_01155888 != 0) {
    if (DAT_01155890 != '\0') {
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_01155890 = '\0';
    }
    cVar1 = (**(code **)(*param_1 + 0x720))(param_1);
    if (cVar1 != '\0') {
      (**(code **)(*param_1 + 0x80))(param_1);
      (**(code **)(*param_1 + 0x88))(param_1);
    }
                    /* try { // try from 00b4ac80 to 00c4ac87 has its CatchHandler @ 00b4aca8 */
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_01155888);
                    /* try { // try from 00b4ac88 to 00c4acdb has its CatchHandler @ 00b4aba8 */
    DAT_01155888 = 0;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4abfc"></a> `00b4abfc` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00b4ac00"></a> `00b4ac00` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4ac04"></a> `00b4ac04` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b4ac08"></a> `00b4ac08` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b4ac0c"></a> `00b4ac0c` | `54 30 00 f0` | adrp x20,0x1155000 | `FALL_THROUGH`
<a id="insn-00b4ac10"></a> `00b4ac10` | `81 46 44 f9` | ldr x1,[x20, #0x888] | `FALL_THROUGH`
<a id="insn-00b4ac14"></a> `00b4ac14` | `c1 03 00 b4` | cbz x1,0x00b4ac8c | `CONDITIONAL_JUMP`
<a id="insn-00b4ac18"></a> `00b4ac18` | `55 30 00 f0` | adrp x21,0x1155000 | `FALL_THROUGH`
<a id="insn-00b4ac1c"></a> `00b4ac1c` | `a8 42 62 39` | ldrb w8,[x21, #0x890] | `FALL_THROUGH`
<a id="insn-00b4ac20"></a> `00b4ac20` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b4ac24"></a> `00b4ac24` | `c8 00 00 34` | cbz w8,0x00b4ac3c | `CONDITIONAL_JUMP`
<a id="insn-00b4ac28"></a> `00b4ac28` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b4ac2c"></a> `00b4ac2c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4ac30"></a> `00b4ac30` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00b4ac34"></a> `00b4ac34` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4ac38"></a> `00b4ac38` | `bf 42 22 39` | strb wzr,[x21, #0x890] | `FALL_THROUGH`
<a id="insn-00b4ac3c"></a> `00b4ac3c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b4ac40"></a> `00b4ac40` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4ac44"></a> `00b4ac44` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00b4ac48"></a> `00b4ac48` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4ac4c"></a> `00b4ac4c` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00b4ac50"></a> `00b4ac50` | `20 01 00 54` | b.eq 0x00b4ac74 | `CONDITIONAL_JUMP`
<a id="insn-00b4ac54"></a> `00b4ac54` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b4ac58"></a> `00b4ac58` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4ac5c"></a> `00b4ac5c` | `08 41 40 f9` | ldr x8,[x8, #0x80] | `FALL_THROUGH`
<a id="insn-00b4ac60"></a> `00b4ac60` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4ac64"></a> `00b4ac64` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b4ac68"></a> `00b4ac68` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4ac6c"></a> `00b4ac6c` | `08 45 40 f9` | ldr x8,[x8, #0x88] | `FALL_THROUGH`
<a id="insn-00b4ac70"></a> `00b4ac70` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4ac74"></a> `00b4ac74` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b4ac78"></a> `00b4ac78` | `81 46 44 f9` | ldr x1,[x20, #0x888] | `FALL_THROUGH`
<a id="insn-00b4ac7c"></a> `00b4ac7c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4ac80"></a> `00b4ac80` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00b4ac84"></a> `00b4ac84` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4ac88"></a> `00b4ac88` | `9f 46 04 f9` | str xzr,[x20, #0x888] | `FALL_THROUGH`
<a id="insn-00b4ac8c"></a> `00b4ac8c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b4ac90"></a> `00b4ac90` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4ac94"></a> `00b4ac94` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b4ac98"></a> `00b4ac98` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4abfc`](#insn-00b4abfc) 範囲 `[['00b4abfc', '00b4ac07']]`
  - `FALL_THROUGH` [`00b4ac04`](#insn-00b4ac04) → [`00b4ac08`](#insn-00b4ac08)
- ブロック [`00b4ac08`](#insn-00b4ac08) 範囲 `[['00b4ac08', '00b4ac17']]`
  - `CONDITIONAL_JUMP` [`00b4ac14`](#insn-00b4ac14) → [`00b4ac8c`](#insn-00b4ac8c)
  - `FALL_THROUGH` [`00b4ac14`](#insn-00b4ac14) → [`00b4ac18`](#insn-00b4ac18)
- ブロック [`00b4ac18`](#insn-00b4ac18) 範囲 `[['00b4ac18', '00b4ac27']]`
  - `CONDITIONAL_JUMP` [`00b4ac24`](#insn-00b4ac24) → [`00b4ac3c`](#insn-00b4ac3c)
  - `FALL_THROUGH` [`00b4ac24`](#insn-00b4ac24) → [`00b4ac28`](#insn-00b4ac28)
- ブロック [`00b4ac28`](#insn-00b4ac28) 範囲 `[['00b4ac28', '00b4ac3b']]`
  - `FALL_THROUGH` [`00b4ac38`](#insn-00b4ac38) → [`00b4ac3c`](#insn-00b4ac3c)
- ブロック [`00b4ac3c`](#insn-00b4ac3c) 範囲 `[['00b4ac3c', '00b4ac53']]`
  - `CONDITIONAL_JUMP` [`00b4ac50`](#insn-00b4ac50) → [`00b4ac74`](#insn-00b4ac74)
  - `FALL_THROUGH` [`00b4ac50`](#insn-00b4ac50) → [`00b4ac54`](#insn-00b4ac54)
- ブロック [`00b4ac54`](#insn-00b4ac54) 範囲 `[['00b4ac54', '00b4ac73']]`
  - `FALL_THROUGH` [`00b4ac70`](#insn-00b4ac70) → [`00b4ac74`](#insn-00b4ac74)
- ブロック [`00b4ac74`](#insn-00b4ac74) 範囲 `[['00b4ac74', '00b4ac7f']]`
  - `FALL_THROUGH` [`00b4ac7c`](#insn-00b4ac7c) → [`00b4ac80`](#insn-00b4ac80)
- ブロック [`00b4ac80`](#insn-00b4ac80) 範囲 `[['00b4ac80', '00b4ac87']]`
  - `FALL_THROUGH` [`00b4ac84`](#insn-00b4ac84) → [`00b4ac88`](#insn-00b4ac88)
- ブロック [`00b4ac88`](#insn-00b4ac88) 範囲 `[['00b4ac88', '00b4ac8b']]`
  - `FALL_THROUGH` [`00b4ac88`](#insn-00b4ac88) → [`00b4ac8c`](#insn-00b4ac8c)
- ブロック [`00b4ac8c`](#insn-00b4ac8c) 範囲 `[['00b4ac8c', '00b4ac9b']]`

## 命令位置別の参照

- [`00b4abfc`](#insn-00b4abfc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4ac00`](#insn-00b4ac00) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4ac04`](#insn-00b4ac04) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4ac10`](#insn-00b4ac10) → `01155888`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4ac14`](#insn-00b4ac14) → [`00b4ac8c`](#insn-00b4ac8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4ac1c`](#insn-00b4ac1c) → `01155890`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b4ac24`](#insn-00b4ac24) → [`00b4ac3c`](#insn-00b4ac3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4ac38`](#insn-00b4ac38) → `01155890`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b4ac50`](#insn-00b4ac50) → [`00b4ac74`](#insn-00b4ac74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4ac78`](#insn-00b4ac78) → `01155888`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4ac88`](#insn-00b4ac88) → `01155888`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4ac8c`](#insn-00b4ac8c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4ac90`](#insn-00b4ac90) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4abfc`](#insn-00b4abfc)

~~~json
{
  "source": "00b4abfc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4ac00`](#insn-00b4ac00)

~~~json
{
  "source": "00b4ac00",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4ac04`](#insn-00b4ac04)

~~~json
{
  "source": "00b4ac04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4ac10`](#insn-00b4ac10)

~~~json
{
  "source": "00b4ac10",
  "target": "01155888",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155888",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4ac14`](#insn-00b4ac14)

~~~json
{
  "source": "00b4ac14",
  "target": "00b4ac8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4ac1c`](#insn-00b4ac1c)

~~~json
{
  "source": "00b4ac1c",
  "target": "01155890",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155890",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4ac24`](#insn-00b4ac24)

~~~json
{
  "source": "00b4ac24",
  "target": "00b4ac3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4ac38`](#insn-00b4ac38)

~~~json
{
  "source": "00b4ac38",
  "target": "01155890",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155890",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4ac50`](#insn-00b4ac50)

~~~json
{
  "source": "00b4ac50",
  "target": "00b4ac74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4ac78`](#insn-00b4ac78)

~~~json
{
  "source": "00b4ac78",
  "target": "01155888",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155888",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4ac88`](#insn-00b4ac88)

~~~json
{
  "source": "00b4ac88",
  "target": "01155888",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155888",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4ac8c`](#insn-00b4ac8c)

~~~json
{
  "source": "00b4ac8c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4ac90`](#insn-00b4ac90)

~~~json
{
  "source": "00b4ac90",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00b4cedc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b495a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b495a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0064.md#compare-0eb26579c8aa21c1cf1eac4fdeb12b57)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4cedc",
  "name": "_ZN8firebase4util6bundle19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16ClassRequirementE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "fc5174691400a07bd7e5352907217d2f731c254c74d0df0c8dd394ceaa774f88",
  "source_text_sha256": "fc5174691400a07bd7e5352907217d2f731c254c74d0df0c8dd394ceaa774f88",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b4cedc",
        "00b4cf1b"
      ]
    ],
    "bytes_sha256": "24fae3f14e728ffa83196c7af7f56653640dcb797c911cabec7f7f1888a274c6",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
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
"android/os/Bundle"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 448 bytes

~~~c

long _ZN8firebase4util6bundle19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16ClassRequirementE
               (void)

{
  if (DAT_01155a58 == 0) {
    DAT_01155a58 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
  return DAT_01155a58;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4cedc"></a> `00b4cedc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00b4cee0"></a> `00b4cee0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4cee4"></a> `00b4cee4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b4cee8"></a> `00b4cee8` | `53 30 00 b0` | adrp x19,0x1155000 | `FALL_THROUGH`
<a id="insn-00b4ceec"></a> `00b4ceec` | `68 2e 45 f9` | ldr x8,[x19, #0xa58] | `FALL_THROUGH`
<a id="insn-00b4cef0"></a> `00b4cef0` | `e8 00 00 b5` | cbnz x8,0x00b4cf0c | `CONDITIONAL_JUMP`
<a id="insn-00b4cef4"></a> `00b4cef4` | `e4 03 03 2a` | mov w4,w3 | `FALL_THROUGH`
<a id="insn-00b4cef8"></a> `00b4cef8` | `63 bb ff d0` | adrp x3,0x2ba000 | `FALL_THROUGH`
<a id="insn-00b4cefc"></a> `00b4cefc` | `63 d8 1a 91` | add x3,x3,#0x6b6 | `FALL_THROUGH`
<a id="insn-00b4cf00"></a> `00b4cf00` | `18 4b 04 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00b4cf04"></a> `00b4cf04` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00b4cf08"></a> `00b4cf08` | `60 2e 05 f9` | str x0,[x19, #0xa58] | `FALL_THROUGH`
<a id="insn-00b4cf0c"></a> `00b4cf0c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4cf10"></a> `00b4cf10` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00b4cf14"></a> `00b4cf14` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b4cf18"></a> `00b4cf18` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4cedc`](#insn-00b4cedc) 範囲 `[['00b4cedc', '00b4cef3']]`
  - `CONDITIONAL_JUMP` [`00b4cef0`](#insn-00b4cef0) → [`00b4cf0c`](#insn-00b4cf0c)
  - `FALL_THROUGH` [`00b4cef0`](#insn-00b4cef0) → [`00b4cef4`](#insn-00b4cef4)
- ブロック [`00b4cef4`](#insn-00b4cef4) 範囲 `[['00b4cef4', '00b4cf0b']]`
  - `FALL_THROUGH` [`00b4cf08`](#insn-00b4cf08) → [`00b4cf0c`](#insn-00b4cf0c)
- ブロック [`00b4cf0c`](#insn-00b4cf0c) 範囲 `[['00b4cf0c', '00b4cf1b']]`

## 命令位置別の参照

- [`00b4cedc`](#insn-00b4cedc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4cee0`](#insn-00b4cee0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4ceec`](#insn-00b4ceec) → `01155a58`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4cef0`](#insn-00b4cef0) → [`00b4cf0c`](#insn-00b4cf0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4cefc`](#insn-00b4cefc) → `002ba6b6`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b4cf00`](#insn-00b4cf00) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00b4cf08`](#insn-00b4cf08) → `01155a58`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4cf0c`](#insn-00b4cf0c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4cedc`](#insn-00b4cedc)

~~~json
{
  "source": "00b4cedc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4cee0`](#insn-00b4cee0)

~~~json
{
  "source": "00b4cee0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4ceec`](#insn-00b4ceec)

~~~json
{
  "source": "00b4ceec",
  "target": "01155a58",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155a58",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4cef0`](#insn-00b4cef0)

~~~json
{
  "source": "00b4cef0",
  "target": "00b4cf0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4cefc`](#insn-00b4cefc)

~~~json
{
  "source": "00b4cefc",
  "target": "002ba6b6",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ba6b6",
  "offset": 0,
  "size": 18,
  "datatype": "string",
  "bytes": "616e64726f69642f6f732f42756e646c6500",
  "capture_start": "002ba6b6",
  "capture_bytes": 18,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b4cf00`](#insn-00b4cf00)

~~~json
{
  "source": "00b4cf00",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b4cf08`](#insn-00b4cf08)

~~~json
{
  "source": "00b4cf08",
  "target": "01155a58",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155a58",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4cf0c`](#insn-00b4cf0c)

~~~json
{
  "source": "00b4cf0c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

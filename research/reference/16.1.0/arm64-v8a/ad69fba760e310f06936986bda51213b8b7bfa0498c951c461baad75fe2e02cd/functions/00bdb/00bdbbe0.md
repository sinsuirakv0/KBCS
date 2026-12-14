# 00bdbbe0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd82a4`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd82a4.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0076.md#compare-c408c9610cecfd20902c8cf24c710c13)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdbbe0",
  "name": "_ZN8firebase4auth17phoneauthprovider19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c72b4649b256e3a74c9f1e0ea4f9cb57b15545bf5546e86f59e058bef25f7451",
  "source_text_sha256": "c72b4649b256e3a74c9f1e0ea4f9cb57b15545bf5546e86f59e058bef25f7451",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdbbe0",
        "00bdbc1f"
      ]
    ],
    "bytes_sha256": "fcf0c4b8147b3ab924cac56720bf53b561b492952d553b56557a3ea74ff4419f",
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
"%PG%com/google/firebase/auth/PhoneAuthProvider"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 437 bytes

~~~c

long _ZN8firebase4auth17phoneauthprovider19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE
               (void)

{
  if (DAT_01156d80 == 0) {
    DAT_01156d80 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
  return DAT_01156d80;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdbbe0"></a> `00bdbbe0` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdbbe4"></a> `00bdbbe4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbbe8"></a> `00bdbbe8` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdbbec"></a> `00bdbbec` | `d3 2b 00 f0` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdbbf0"></a> `00bdbbf0` | `68 c2 46 f9` | ldr x8,[x19, #0xd80] | `FALL_THROUGH`
<a id="insn-00bdbbf4"></a> `00bdbbf4` | `e8 00 00 b5` | cbnz x8,0x00bdbc10 | `CONDITIONAL_JUMP`
<a id="insn-00bdbbf8"></a> `00bdbbf8` | `23 b6 ff f0` | adrp x3,0x2a2000 | `FALL_THROUGH`
<a id="insn-00bdbbfc"></a> `00bdbbfc` | `63 f0 26 91` | add x3,x3,#0x9bc | `FALL_THROUGH`
<a id="insn-00bdbc00"></a> `00bdbc00` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdbc04"></a> `00bdbc04` | `d7 0f 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbc08"></a> `00bdbc08` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bdbc0c"></a> `00bdbc0c` | `60 c2 06 f9` | str x0,[x19, #0xd80] | `FALL_THROUGH`
<a id="insn-00bdbc10"></a> `00bdbc10` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbc14"></a> `00bdbc14` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bdbc18"></a> `00bdbc18` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdbc1c"></a> `00bdbc1c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdbbe0`](#insn-00bdbbe0) 範囲 `[['00bdbbe0', '00bdbbf7']]`
  - `CONDITIONAL_JUMP` [`00bdbbf4`](#insn-00bdbbf4) → [`00bdbc10`](#insn-00bdbc10)
  - `FALL_THROUGH` [`00bdbbf4`](#insn-00bdbbf4) → [`00bdbbf8`](#insn-00bdbbf8)
- ブロック [`00bdbbf8`](#insn-00bdbbf8) 範囲 `[['00bdbbf8', '00bdbc0f']]`
  - `FALL_THROUGH` [`00bdbc0c`](#insn-00bdbc0c) → [`00bdbc10`](#insn-00bdbc10)
- ブロック [`00bdbc10`](#insn-00bdbc10) 範囲 `[['00bdbc10', '00bdbc1f']]`

## 命令位置別の参照

- [`00bdbbe0`](#insn-00bdbbe0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbbe4`](#insn-00bdbbe4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbbf0`](#insn-00bdbbf0) → `01156d80`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbbf4`](#insn-00bdbbf4) → [`00bdbc10`](#insn-00bdbc10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbbfc`](#insn-00bdbbfc) → `002a29bc`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdbc04`](#insn-00bdbc04) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdbc0c`](#insn-00bdbc0c) → `01156d80`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbc10`](#insn-00bdbc10) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdbbe0`](#insn-00bdbbe0)

~~~json
{
  "source": "00bdbbe0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbbe4`](#insn-00bdbbe4)

~~~json
{
  "source": "00bdbbe4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbbf0`](#insn-00bdbbf0)

~~~json
{
  "source": "00bdbbf0",
  "target": "01156d80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156d80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbbf4`](#insn-00bdbbf4)

~~~json
{
  "source": "00bdbbf4",
  "target": "00bdbc10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbbfc`](#insn-00bdbbfc)

~~~json
{
  "source": "00bdbbfc",
  "target": "002a29bc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a29b8",
  "offset": 4,
  "size": 47,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f50686f",
  "capture_start": "002a29b8",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdbc04`](#insn-00bdbc04)

~~~json
{
  "source": "00bdbc04",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbc0c`](#insn-00bdbc0c)

~~~json
{
  "source": "00bdbc0c",
  "target": "01156d80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156d80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbc10`](#insn-00bdbc10)

~~~json
{
  "source": "00bdbc10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 008ddfec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `008db808`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db808.md) · 移動量 `+0x27e4`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/machine_only_observed-0014.md#compare-ca095d8e64e3827d7a3cc58ff6a08bad)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008ddfec",
  "name": "FUN_008ddfec",
  "size": 24,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "3066d68ef68fd3da1db3d71265bbe9a8f23512e9ba8111b486febf817ae59f17",
  "source_text_sha256": "3066d68ef68fd3da1db3d71265bbe9a8f23512e9ba8111b486febf817ae59f17",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008ddfec",
        "008de003"
      ]
    ],
    "bytes_sha256": "b6d3bac7c220b097d91c9dfea7b01efbbb3e5874ca42a85dc4678ed8b8610a57",
    "instruction_count": 6,
    "instruction_bytes": 24,
    "body_bytes": 24,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [008bccc4](../008bc/008bccc4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 155 bytes

~~~c

void FUN_008ddfec(undefined8 param_1,undefined8 *param_2,int *param_3)

{
  if (*param_3 == 2) {
    FUN_008bccc4(*param_2);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008ddfec"></a> `008ddfec` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-008ddff0"></a> `008ddff0` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-008ddff4"></a> `008ddff4` | `61 00 00 54` | b.ne 0x008de000 | `CONDITIONAL_JUMP`
<a id="insn-008ddff8"></a> `008ddff8` | `20 00 40 f9` | ldr x0,[x1] | `FALL_THROUGH`
<a id="insn-008ddffc"></a> `008ddffc` | `32 7b ff 17` | b 0x008bccc4 | `CALL_TERMINATOR`
<a id="insn-008de000"></a> `008de000` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008ddfec`](#insn-008ddfec) 範囲 `[['008ddfec', '008ddff7']]`
  - `CONDITIONAL_JUMP` [`008ddff4`](#insn-008ddff4) → [`008de000`](#insn-008de000)
  - `FALL_THROUGH` [`008ddff4`](#insn-008ddff4) → [`008ddff8`](#insn-008ddff8)
- ブロック [`008ddff8`](#insn-008ddff8) 範囲 `[['008ddff8', '008ddfff']]`
- ブロック [`008de000`](#insn-008de000) 範囲 `[['008de000', '008de003']]`

## 命令位置別の参照

- [`008ddff4`](#insn-008ddff4) → [`008de000`](#insn-008de000) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ddffc`](#insn-008ddffc) → [`008bccc4`](../008bc/008bccc4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bccc4` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008ddff4`](#insn-008ddff4)

~~~json
{
  "source": "008ddff4",
  "target": "008de000",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ddffc`](#insn-008ddffc)

~~~json
{
  "source": "008ddffc",
  "target": "008bccc4",
  "target_space": "ram",
  "resolution": "function"
}
~~~

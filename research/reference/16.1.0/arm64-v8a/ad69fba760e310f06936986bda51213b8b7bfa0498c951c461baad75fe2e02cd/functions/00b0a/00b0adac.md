# 00b0adac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0139.md#review-1c12de57d4b633534042fa51fa7badce)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b0adac",
  "name": "FUN_00b0adac",
  "size": 136,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "67e2b3ed477abe4223d96df0dd252463c37f6bfe4db361ced1f33a233c8653c5",
  "source_text_sha256": "67e2b3ed477abe4223d96df0dd252463c37f6bfe4db361ced1f33a233c8653c5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b0adac",
        "00b0ae33"
      ]
    ],
    "bytes_sha256": "ad0c80a74c33d72a20b2c633aad8e8e2408c02c9c756260507e011c8907dd1fa",
    "instruction_count": 34,
    "instruction_bytes": 136,
    "body_bytes": 136,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a5382c](../00a53/00a5382c.md)

## 呼び出し先

- [005e9a38](../005e9/005e9a38.md)
- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 476 bytes

~~~c

undefined4 FUN_00b0adac(int param_1,int param_2,int param_3)

{
  undefined4 *puVar1;
  long lVar2;
  ulong uVar3;
  
  lVar2 = FUN_00854db4();
  uVar3 = FUN_005e9a38(lVar2 + (long)param_1 * 0x1f0 + 0x2770);
  lVar2 = FUN_00854db4();
  puVar1 = (undefined4 *)((long)&uleb128_0025508c + lVar2 + ((long)param_2 + 2) * 0x1d4);
  if ((uVar3 & 1) != 0) {
    puVar1 = (undefined4 *)(lVar2 + ((long)param_2 + 2) * 0x7b0 + (long)param_3 * 0x1ec + 0xa77a4);
  }
  return *puVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b0adac"></a> `00b0adac` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00b0adb0"></a> `00b0adb0` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b0adb4"></a> `00b0adb4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b0adb8"></a> `00b0adb8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00b0adbc"></a> `00b0adbc` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00b0adc0"></a> `00b0adc0` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00b0adc4"></a> `00b0adc4` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00b0adc8"></a> `00b0adc8` | `fb 27 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00b0adcc"></a> `00b0adcc` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00b0add0"></a> `00b0add0` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00b0add4"></a> `00b0add4` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00b0add8"></a> `00b0add8` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00b0addc"></a> `00b0addc` | `17 7b eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00b0ade0"></a> `00b0ade0` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00b0ade4"></a> `00b0ade4` | `f4 27 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00b0ade8"></a> `00b0ade8` | `88 7e 40 93` | sxtw x8,w20 | `FALL_THROUGH`
<a id="insn-00b0adec"></a> `00b0adec` | `09 f6 80 52` | mov w9,#0x7b0 | `FALL_THROUGH`
<a id="insn-00b0adf0"></a> `00b0adf0` | `8a 3a 80 52` | mov w10,#0x1d4 | `FALL_THROUGH`
<a id="insn-00b0adf4"></a> `00b0adf4` | `bf 02 00 72` | tst w21,#0x1 | `FALL_THROUGH`
<a id="insn-00b0adf8"></a> `00b0adf8` | `08 09 00 91` | add x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00b0adfc"></a> `00b0adfc` | `09 01 09 9b` | madd x9,x8,x9,x0 | `FALL_THROUGH`
<a id="insn-00b0ae00"></a> `00b0ae00` | `08 01 0a 9b` | madd x8,x8,x10,x0 | `FALL_THROUGH`
<a id="insn-00b0ae04"></a> `00b0ae04` | `8a 3d 80 52` | mov w10,#0x1ec | `FALL_THROUGH`
<a id="insn-00b0ae08"></a> `00b0ae08` | `69 26 2a 9b` | smaddl x9,w19,w10,x9 | `FALL_THROUGH`
<a id="insn-00b0ae0c"></a> `00b0ae0c` | `29 9d 42 91` | add x9,x9,#0xa7, LSL #12 | `FALL_THROUGH`
<a id="insn-00b0ae10"></a> `00b0ae10` | `08 55 49 91` | add x8,x8,#0x255, LSL #12 | `FALL_THROUGH`
<a id="insn-00b0ae14"></a> `00b0ae14` | `29 91 1e 91` | add x9,x9,#0x7a4 | `FALL_THROUGH`
<a id="insn-00b0ae18"></a> `00b0ae18` | `08 31 02 91` | add x8,x8,#0x8c | `FALL_THROUGH`
<a id="insn-00b0ae1c"></a> `00b0ae1c` | `08 01 89 9a` | csel x8,x8,x9,eq | `FALL_THROUGH`
<a id="insn-00b0ae20"></a> `00b0ae20` | `00 01 40 b9` | ldr w0,[x8] | `FALL_THROUGH`
<a id="insn-00b0ae24"></a> `00b0ae24` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b0ae28"></a> `00b0ae28` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b0ae2c"></a> `00b0ae2c` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b0ae30"></a> `00b0ae30` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b0adac`](#insn-00b0adac) 範囲 `[['00b0adac', '00b0ae33']]`

## 命令位置別の参照

- [`00b0adac`](#insn-00b0adac) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0adb0`](#insn-00b0adb0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0adb4`](#insn-00b0adb4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0adc8`](#insn-00b0adc8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00b0addc`](#insn-00b0addc) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00b0ade4`](#insn-00b0ade4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00b0ae20`](#insn-00b0ae20) → `0025508c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `uleb128`
- [`00b0ae24`](#insn-00b0ae24) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ae28`](#insn-00b0ae28) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ae2c`](#insn-00b0ae2c) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b0adac`](#insn-00b0adac)

~~~json
{
  "source": "00b0adac",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0adb0`](#insn-00b0adb0)

~~~json
{
  "source": "00b0adb0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0adb4`](#insn-00b0adb4)

~~~json
{
  "source": "00b0adb4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0adc8`](#insn-00b0adc8)

~~~json
{
  "source": "00b0adc8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0addc`](#insn-00b0addc)

~~~json
{
  "source": "00b0addc",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0ade4`](#insn-00b0ade4)

~~~json
{
  "source": "00b0ade4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0ae20`](#insn-00b0ae20)

~~~json
{
  "source": "00b0ae20",
  "target": "0025508c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0025508c",
  "offset": 0,
  "size": 2,
  "datatype": "uleb128",
  "bytes": "e402",
  "capture_start": "0025508c",
  "capture_bytes": 2,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b0ae24`](#insn-00b0ae24)

~~~json
{
  "source": "00b0ae24",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ae28`](#insn-00b0ae28)

~~~json
{
  "source": "00b0ae28",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ae2c`](#insn-00b0ae2c)

~~~json
{
  "source": "00b0ae2c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

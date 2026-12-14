# 00bcddc4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bca488`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca488.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0006.md#compare-34abce17e2289b4398025ef434ba9478)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcddc4",
  "name": "_ZNK8firebase13remote_config8internal20RemoteConfigInternal7GetInfoEv",
  "size": 128,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a1d4d77ff5a0e7904655ba25fe0c9dc981db5bd282b926144389e77e25307662",
  "source_text_sha256": "a1d4d77ff5a0e7904655ba25fe0c9dc981db5bd282b926144389e77e25307662",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcddc4",
        "00bcde43"
      ]
    ],
    "bytes_sha256": "7b615020beb5d6e1577fc0bd814b6023c3a5afc831d13c9b56853070e3abca80",
    "instruction_count": 32,
    "instruction_bytes": 128,
    "body_bytes": 128,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00c624f0](../00c62/00c624f0.md)

## 呼び出し先

- [00499dd4](../00499/00499dd4.md)
- [00bc9cac](../00bc9/00bc9cac.md)
- [00c5fbb0](../00c5f/00c5fbb0.md)
- [00c5fcd0](../00c5f/00c5fcd0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 787 bytes

~~~c

void _ZNK8firebase13remote_config8internal20RemoteConfigInternal7GetInfoEv
               (long param_1,undefined8 *param_2)

{
  undefined8 uVar1;
  long *plVar2;
  undefined8 uVar3;
  ulong uVar4;
  
  plVar2 = (long *)_ZNK8firebase3App9GetJNIEnvEv(*param_2);
  uVar1 = DAT_011566b0;
  *(undefined8 *)(param_1 + 0x10) = param_2[0x3f];
  uVar3 = FUN_00499dd4(plVar2,param_2[0x33],uVar1);
  uVar4 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar2);
  uVar1 = 0;
  if ((uVar4 & 1) == 0) {
    uVar1 = uVar3;
  }
  FUN_00bc9cac(plVar2,uVar1,param_1);
                    /* WARNING: Could not recover jumptable at 0x00bcde40. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (**(code **)(*plVar2 + 0xb8))(plVar2,uVar1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcddc4"></a> `00bcddc4` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bcddc8"></a> `00bcddc8` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcddcc"></a> `00bcddcc` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcddd0"></a> `00bcddd0` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcddd4"></a> `00bcddd4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcddd8"></a> `00bcddd8` | `00 00 40 f9` | ldr x0,[x0] | `FALL_THROUGH`
<a id="insn-00bcdddc"></a> `00bcdddc` | `f4 03 08 aa` | mov x20,x8 | `FALL_THROUGH`
<a id="insn-00bcdde0"></a> `00bcdde0` | `bc 47 02 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcdde4"></a> `00bcdde4` | `68 fe 40 f9` | ldr x8,[x19, #0x1f8] | `FALL_THROUGH`
<a id="insn-00bcdde8"></a> `00bcdde8` | `49 2c 00 b0` | adrp x9,0x1156000 | `FALL_THROUGH`
<a id="insn-00bcddec"></a> `00bcddec` | `22 59 43 f9` | ldr x2,[x9, #0x6b0] | `FALL_THROUGH`
<a id="insn-00bcddf0"></a> `00bcddf0` | `88 0a 00 f9` | str x8,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00bcddf4"></a> `00bcddf4` | `61 ce 40 f9` | ldr x1,[x19, #0x198] | `FALL_THROUGH`
<a id="insn-00bcddf8"></a> `00bcddf8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcddfc"></a> `00bcddfc` | `f6 2f e3 97` | bl 0x00499dd4 | `UNCONDITIONAL_CALL`
<a id="insn-00bcde00"></a> `00bcde00` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bcde04"></a> `00bcde04` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcde08"></a> `00bcde08` | `6a 47 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcde0c"></a> `00bcde0c` | `1f 00 00 72` | tst w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bcde10"></a> `00bcde10` | `f5 13 95 9a` | csel x21,xzr,x21,ne | `FALL_THROUGH`
<a id="insn-00bcde14"></a> `00bcde14` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcde18"></a> `00bcde18` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bcde1c"></a> `00bcde1c` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00bcde20"></a> `00bcde20` | `a3 ef ff 97` | bl 0x00bc9cac | `UNCONDITIONAL_CALL`
<a id="insn-00bcde24"></a> `00bcde24` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bcde28"></a> `00bcde28` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcde2c"></a> `00bcde2c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcde30"></a> `00bcde30` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcde34"></a> `00bcde34` | `02 5d 40 f9` | ldr x2,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bcde38"></a> `00bcde38` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bcde3c"></a> `00bcde3c` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bcde40"></a> `00bcde40` | `40 00 1f d6` | br x2 | `COMPUTED_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bcddc4`](#insn-00bcddc4) 範囲 `[['00bcddc4', '00bcde43']]`

## 命令位置別の参照

- [`00bcddc4`](#insn-00bcddc4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcddc8`](#insn-00bcddc8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcddcc`](#insn-00bcddcc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdde0`](#insn-00bcdde0) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00bcddec`](#insn-00bcddec) → `011566b0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcddfc`](#insn-00bcddfc) → [`00499dd4`](../00499/00499dd4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00499dd4` · 推定シンボル `None` · 推定型 `None`
- [`00bcde08`](#insn-00bcde08) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bcde20`](#insn-00bcde20) → [`00bc9cac`](../00bc9/00bc9cac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bc9cac` · 推定シンボル `None` · 推定型 `None`
- [`00bcde2c`](#insn-00bcde2c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcde30`](#insn-00bcde30) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcddc4`](#insn-00bcddc4)

~~~json
{
  "source": "00bcddc4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcddc8`](#insn-00bcddc8)

~~~json
{
  "source": "00bcddc8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcddcc`](#insn-00bcddcc)

~~~json
{
  "source": "00bcddcc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdde0`](#insn-00bcdde0)

~~~json
{
  "source": "00bcdde0",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcddec`](#insn-00bcddec)

~~~json
{
  "source": "00bcddec",
  "target": "011566b0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011566b0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcddfc`](#insn-00bcddfc)

~~~json
{
  "source": "00bcddfc",
  "target": "00499dd4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcde08`](#insn-00bcde08)

~~~json
{
  "source": "00bcde08",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcde20`](#insn-00bcde20)

~~~json
{
  "source": "00bcde20",
  "target": "00bc9cac",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcde2c`](#insn-00bcde2c)

~~~json
{
  "source": "00bcde2c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcde30`](#insn-00bcde30)

~~~json
{
  "source": "00bcde30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

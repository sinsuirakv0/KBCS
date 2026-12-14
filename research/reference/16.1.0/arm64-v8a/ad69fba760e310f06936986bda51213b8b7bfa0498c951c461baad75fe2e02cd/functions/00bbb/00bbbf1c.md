# 00bbbf1c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb85e0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb85e0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0024.md#compare-8b0225f20f65d6d85926800eab9e8b9a)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbbf1c",
  "name": "_ZN8firebase9messaging20PollableListenerImpl21PollRegistrationTokenEPNSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE",
  "size": 160,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0fa85e5c5da89fcc0d60eba14acfb0c7b1fb3f3ce16511a32b4153629b60ba7b",
  "source_text_sha256": "0fa85e5c5da89fcc0d60eba14acfb0c7b1fb3f3ce16511a32b4153629b60ba7b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbbf1c",
        "00bbbfbb"
      ]
    ],
    "bytes_sha256": "f2bbf508fb75fb9932fa4024d0ab09cb421e4aa49946054da4095b1870a9c0e6",
    "instruction_count": 40,
    "instruction_bytes": 160,
    "body_bytes": 160,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c61f90](../00c61/00c61f90.md)

## 呼び出し先

- [00c5f650](../00c5f/00c5f650.md)
- [00c5f660](../00c5f/00c5f660.md)
- [00c5fd00](../00c5f/00c5fd00.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1146 bytes

~~~c

undefined4
_ZN8firebase9messaging20PollableListenerImpl21PollRegistrationTokenEPNSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
          (long param_1,byte *param_2)

{
  ulong uVar1;
  long lVar2;
  byte bVar3;
  undefined4 uVar4;
  byte *pbVar5;
  
  _ZN8firebase5Mutex7AcquireEv();
  pbVar5 = (byte *)(param_1 + 0x28);
  bVar3 = *pbVar5;
  if ((bVar3 & 1) == 0) {
    if (bVar3 >> 1 == 0) {
LAB_00bbbf88:
      uVar4 = 0;
      goto LAB_00bbbfa0;
    }
  }
  else if (*(long *)(param_1 + 0x30) == 0) goto LAB_00bbbf88;
  if (pbVar5 != param_2) {
    uVar1 = *(ulong *)(param_1 + 0x30);
    lVar2 = *(long *)(param_1 + 0x38);
    if ((bVar3 & 1) == 0) {
      lVar2 = param_1 + 0x29;
      uVar1 = (ulong)(bVar3 >> 1);
    }
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
              (param_2,lVar2,uVar1);
    bVar3 = *pbVar5;
  }
  if ((bVar3 & 1) == 0) {
    pbVar5[0] = 0;
    pbVar5[1] = 0;
  }
  else {
    **(undefined1 **)(param_1 + 0x38) = 0;
    *(undefined8 *)(param_1 + 0x30) = 0;
  }
  uVar4 = 1;
LAB_00bbbfa0:
  _ZN8firebase5Mutex7ReleaseEv(param_1);
  return uVar4;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbbf1c"></a> `00bbbf1c` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bbbf20"></a> `00bbbf20` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbbf24"></a> `00bbbf24` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbbf28"></a> `00bbbf28` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bbbf2c"></a> `00bbbf2c` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bbbf30"></a> `00bbbf30` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbbf34"></a> `00bbbf34` | `c7 8d 02 94` | bl 0x00c5f650 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbf38"></a> `00bbbf38` | `f5 03 13 aa` | mov x21,x19 | `FALL_THROUGH`
<a id="insn-00bbbf3c"></a> `00bbbf3c` | `a8 8e 42 38` | ldrb w8,[x21, #0x28]! | `FALL_THROUGH`
<a id="insn-00bbbf40"></a> `00bbbf40` | `08 02 00 37` | tbnz w8,#0x0,0x00bbbf80 | `CONDITIONAL_JUMP`
<a id="insn-00bbbf44"></a> `00bbbf44` | `09 fd 41 d3` | lsr x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbbf48"></a> `00bbbf48` | `09 02 00 b4` | cbz x9,0x00bbbf88 | `CONDITIONAL_JUMP`
<a id="insn-00bbbf4c"></a> `00bbbf4c` | `bf 02 14 eb` | cmp x21,x20 | `FALL_THROUGH`
<a id="insn-00bbbf50"></a> `00bbbf50` | `20 01 00 54` | b.eq 0x00bbbf74 | `CONDITIONAL_JUMP`
<a id="insn-00bbbf54"></a> `00bbbf54` | `6a 26 43 a9` | ldp x10,x9,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00bbbf58"></a> `00bbbf58` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbbf5c"></a> `00bbbf5c` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbbf60"></a> `00bbbf60` | `21 15 95 9a` | csinc x1,x9,x21,ne | `FALL_THROUGH`
<a id="insn-00bbbf64"></a> `00bbbf64` | `62 01 8a 9a` | csel x2,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bbbf68"></a> `00bbbf68` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbbf6c"></a> `00bbbf6c` | `65 8f 02 94` | bl 0x00c5fd00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbf70"></a> `00bbbf70` | `a8 02 40 39` | ldrb w8,[x21] | `FALL_THROUGH`
<a id="insn-00bbbf74"></a> `00bbbf74` | `e8 00 00 37` | tbnz w8,#0x0,0x00bbbf90 | `CONDITIONAL_JUMP`
<a id="insn-00bbbf78"></a> `00bbbf78` | `bf 02 00 79` | strh wzr,[x21] | `FALL_THROUGH`
<a id="insn-00bbbf7c"></a> `00bbbf7c` | `08 00 00 14` | b 0x00bbbf9c | `UNCONDITIONAL_JUMP`
<a id="insn-00bbbf80"></a> `00bbbf80` | `69 1a 40 f9` | ldr x9,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00bbbf84"></a> `00bbbf84` | `49 fe ff b5` | cbnz x9,0x00bbbf4c | `CONDITIONAL_JUMP`
<a id="insn-00bbbf88"></a> `00bbbf88` | `f4 03 1f 2a` | mov w20,wzr | `FALL_THROUGH`
<a id="insn-00bbbf8c"></a> `00bbbf8c` | `05 00 00 14` | b 0x00bbbfa0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbbf90"></a> `00bbbf90` | `68 1e 40 f9` | ldr x8,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00bbbf94"></a> `00bbbf94` | `1f 01 00 39` | strb wzr,[x8] | `FALL_THROUGH`
<a id="insn-00bbbf98"></a> `00bbbf98` | `7f 1a 00 f9` | str xzr,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00bbbf9c"></a> `00bbbf9c` | `34 00 80 52` | mov w20,#0x1 | `FALL_THROUGH`
<a id="insn-00bbbfa0"></a> `00bbbfa0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbbfa4"></a> `00bbbfa4` | `af 8d 02 94` | bl 0x00c5f660 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbfa8"></a> `00bbbfa8` | `e0 03 14 2a` | mov w0,w20 | `FALL_THROUGH`
<a id="insn-00bbbfac"></a> `00bbbfac` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbbfb0"></a> `00bbbfb0` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbbfb4"></a> `00bbbfb4` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bbbfb8"></a> `00bbbfb8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbbf1c`](#insn-00bbbf1c) 範囲 `[['00bbbf1c', '00bbbf43']]`
  - `CONDITIONAL_JUMP` [`00bbbf40`](#insn-00bbbf40) → [`00bbbf80`](#insn-00bbbf80)
  - `FALL_THROUGH` [`00bbbf40`](#insn-00bbbf40) → [`00bbbf44`](#insn-00bbbf44)
- ブロック [`00bbbf44`](#insn-00bbbf44) 範囲 `[['00bbbf44', '00bbbf4b']]`
  - `CONDITIONAL_JUMP` [`00bbbf48`](#insn-00bbbf48) → [`00bbbf88`](#insn-00bbbf88)
  - `FALL_THROUGH` [`00bbbf48`](#insn-00bbbf48) → [`00bbbf4c`](#insn-00bbbf4c)
- ブロック [`00bbbf4c`](#insn-00bbbf4c) 範囲 `[['00bbbf4c', '00bbbf53']]`
  - `CONDITIONAL_JUMP` [`00bbbf50`](#insn-00bbbf50) → [`00bbbf74`](#insn-00bbbf74)
  - `FALL_THROUGH` [`00bbbf50`](#insn-00bbbf50) → [`00bbbf54`](#insn-00bbbf54)
- ブロック [`00bbbf54`](#insn-00bbbf54) 範囲 `[['00bbbf54', '00bbbf73']]`
  - `FALL_THROUGH` [`00bbbf70`](#insn-00bbbf70) → [`00bbbf74`](#insn-00bbbf74)
- ブロック [`00bbbf74`](#insn-00bbbf74) 範囲 `[['00bbbf74', '00bbbf77']]`
  - `CONDITIONAL_JUMP` [`00bbbf74`](#insn-00bbbf74) → [`00bbbf90`](#insn-00bbbf90)
  - `FALL_THROUGH` [`00bbbf74`](#insn-00bbbf74) → [`00bbbf78`](#insn-00bbbf78)
- ブロック [`00bbbf78`](#insn-00bbbf78) 範囲 `[['00bbbf78', '00bbbf7f']]`
  - `UNCONDITIONAL_JUMP` [`00bbbf7c`](#insn-00bbbf7c) → [`00bbbf9c`](#insn-00bbbf9c)
- ブロック [`00bbbf80`](#insn-00bbbf80) 範囲 `[['00bbbf80', '00bbbf87']]`
  - `CONDITIONAL_JUMP` [`00bbbf84`](#insn-00bbbf84) → [`00bbbf4c`](#insn-00bbbf4c)
  - `FALL_THROUGH` [`00bbbf84`](#insn-00bbbf84) → [`00bbbf88`](#insn-00bbbf88)
- ブロック [`00bbbf88`](#insn-00bbbf88) 範囲 `[['00bbbf88', '00bbbf8f']]`
  - `UNCONDITIONAL_JUMP` [`00bbbf8c`](#insn-00bbbf8c) → [`00bbbfa0`](#insn-00bbbfa0)
- ブロック [`00bbbf90`](#insn-00bbbf90) 範囲 `[['00bbbf90', '00bbbf9b']]`
  - `FALL_THROUGH` [`00bbbf98`](#insn-00bbbf98) → [`00bbbf9c`](#insn-00bbbf9c)
- ブロック [`00bbbf9c`](#insn-00bbbf9c) 範囲 `[['00bbbf9c', '00bbbf9f']]`
  - `FALL_THROUGH` [`00bbbf9c`](#insn-00bbbf9c) → [`00bbbfa0`](#insn-00bbbfa0)
- ブロック [`00bbbfa0`](#insn-00bbbfa0) 範囲 `[['00bbbfa0', '00bbbfbb']]`

## 命令位置別の参照

- [`00bbbf1c`](#insn-00bbbf1c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbf20`](#insn-00bbbf20) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbf24`](#insn-00bbbf24) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbf34`](#insn-00bbbf34) → [`00c5f650`](../00c5f/00c5f650.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f650` · 推定シンボル `None` · 推定型 `None`
- [`00bbbf40`](#insn-00bbbf40) → [`00bbbf80`](#insn-00bbbf80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbf48`](#insn-00bbbf48) → [`00bbbf88`](#insn-00bbbf88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbf50`](#insn-00bbbf50) → [`00bbbf74`](#insn-00bbbf74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbf6c`](#insn-00bbbf6c) → [`00c5fd00`](../00c5f/00c5fd00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fd00` · 推定シンボル `None` · 推定型 `None`
- [`00bbbf74`](#insn-00bbbf74) → [`00bbbf90`](#insn-00bbbf90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbf7c`](#insn-00bbbf7c) → [`00bbbf9c`](#insn-00bbbf9c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbf84`](#insn-00bbbf84) → [`00bbbf4c`](#insn-00bbbf4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbf8c`](#insn-00bbbf8c) → [`00bbbfa0`](#insn-00bbbfa0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbfa4`](#insn-00bbbfa4) → [`00c5f660`](../00c5f/00c5f660.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f660` · 推定シンボル `None` · 推定型 `None`
- [`00bbbfac`](#insn-00bbbfac) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbfb0`](#insn-00bbbfb0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbbf1c`](#insn-00bbbf1c)

~~~json
{
  "source": "00bbbf1c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbf20`](#insn-00bbbf20)

~~~json
{
  "source": "00bbbf20",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbf24`](#insn-00bbbf24)

~~~json
{
  "source": "00bbbf24",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbf34`](#insn-00bbbf34)

~~~json
{
  "source": "00bbbf34",
  "target": "00c5f650",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbf40`](#insn-00bbbf40)

~~~json
{
  "source": "00bbbf40",
  "target": "00bbbf80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbf48`](#insn-00bbbf48)

~~~json
{
  "source": "00bbbf48",
  "target": "00bbbf88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbf50`](#insn-00bbbf50)

~~~json
{
  "source": "00bbbf50",
  "target": "00bbbf74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbf6c`](#insn-00bbbf6c)

~~~json
{
  "source": "00bbbf6c",
  "target": "00c5fd00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbf74`](#insn-00bbbf74)

~~~json
{
  "source": "00bbbf74",
  "target": "00bbbf90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbf7c`](#insn-00bbbf7c)

~~~json
{
  "source": "00bbbf7c",
  "target": "00bbbf9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbf84`](#insn-00bbbf84)

~~~json
{
  "source": "00bbbf84",
  "target": "00bbbf4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbf8c`](#insn-00bbbf8c)

~~~json
{
  "source": "00bbbf8c",
  "target": "00bbbfa0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbfa4`](#insn-00bbbfa4)

~~~json
{
  "source": "00bbbfa4",
  "target": "00c5f660",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbfac`](#insn-00bbbfac)

~~~json
{
  "source": "00bbbfac",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbfb0`](#insn-00bbbfb0)

~~~json
{
  "source": "00bbbfb0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

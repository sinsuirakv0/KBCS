# 00bffca4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfc368`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc368.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0026.md#compare-c3d8d8119be62aa893348f376d596e09)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bffca4",
  "name": "_ZNSt6__ndk18ios_base5imbueERKNS_6localeE",
  "size": 124,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d9e5bb60ea2e2c4bc05be3b4c65291d3c76f4ff04febc80bad695972007c688c",
  "source_text_sha256": "d9e5bb60ea2e2c4bc05be3b4c65291d3c76f4ff04febc80bad695972007c688c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bffca4",
        "00bffd1f"
      ]
    ],
    "bytes_sha256": "5b768c9039d6c4ef26e29257baae48b04c7c03c6a87af0b69f212c8492acbfae",
    "instruction_count": 31,
    "instruction_bytes": 124,
    "body_bytes": 124,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5f420](../00c5f/00c5f420.md)
- [00c62f30](../00c62/00c62f30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 536 bytes

~~~c

void _ZNSt6__ndk18ios_base5imbueERKNS_6localeE(undefined8 param_1,long param_2,undefined8 param_3)

{
  long lVar1;
  
  _ZNSt6__ndk16localeC1ERKS0_(param_1,param_2 + 0x30);
  _ZNSt6__ndk16localeaSERKS0_(param_2 + 0x30,param_3);
  if (*(long *)(param_2 + 0x48) != 0) {
    lVar1 = *(long *)(param_2 + 0x48) + -1;
    do {
      (**(code **)(*(long *)(param_2 + 0x38) + lVar1 * 8))
                (1,param_2,*(undefined4 *)(*(long *)(param_2 + 0x40) + lVar1 * 4));
      lVar1 = lVar1 + -1;
    } while (lVar1 != -1);
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bffca4"></a> `00bffca4` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bffca8"></a> `00bffca8` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bffcac"></a> `00bffcac` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bffcb0"></a> `00bffcb0` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bffcb4"></a> `00bffcb4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bffcb8"></a> `00bffcb8` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00bffcbc"></a> `00bffcbc` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bffcc0"></a> `00bffcc0` | `01 c0 00 91` | add x1,x0,#0x30 | `FALL_THROUGH`
<a id="insn-00bffcc4"></a> `00bffcc4` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bffcc8"></a> `00bffcc8` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bffccc"></a> `00bffccc` | `d5 7d 01 94` | bl 0x00c5f420 | `UNCONDITIONAL_CALL`
<a id="insn-00bffcd0"></a> `00bffcd0` | `80 c2 00 91` | add x0,x20,#0x30 | `FALL_THROUGH`
<a id="insn-00bffcd4"></a> `00bffcd4` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bffcd8"></a> `00bffcd8` | `96 8c 01 94` | bl 0x00c62f30 | `UNCONDITIONAL_CALL`
<a id="insn-00bffcdc"></a> `00bffcdc` | `88 26 40 f9` | ldr x8,[x20, #0x48] | `FALL_THROUGH`
<a id="insn-00bffce0"></a> `00bffce0` | `68 01 00 b4` | cbz x8,0x00bffd0c | `CONDITIONAL_JUMP`
<a id="insn-00bffce4"></a> `00bffce4` | `15 05 00 d1` | sub x21,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bffce8"></a> `00bffce8` | `88 a6 43 a9` | ldp x8,x9,[x20, #0x38] | `FALL_THROUGH`
<a id="insn-00bffcec"></a> `00bffcec` | `08 79 75 f8` | ldr x8,[x8, x21, LSL #0x3] | `FALL_THROUGH`
<a id="insn-00bffcf0"></a> `00bffcf0` | `22 79 75 b8` | ldr w2,[x9, x21, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00bffcf4"></a> `00bffcf4` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bffcf8"></a> `00bffcf8` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bffcfc"></a> `00bffcfc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bffd00"></a> `00bffd00` | `b5 06 00 d1` | sub x21,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00bffd04"></a> `00bffd04` | `bf 06 00 b1` | cmn x21,#0x1 | `FALL_THROUGH`
<a id="insn-00bffd08"></a> `00bffd08` | `01 ff ff 54` | b.ne 0x00bffce8 | `CONDITIONAL_JUMP`
<a id="insn-00bffd0c"></a> `00bffd0c` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bffd10"></a> `00bffd10` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bffd14"></a> `00bffd14` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bffd18"></a> `00bffd18` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bffd1c"></a> `00bffd1c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bffca4`](#insn-00bffca4) 範囲 `[['00bffca4', '00bffce3']]`
  - `CONDITIONAL_JUMP` [`00bffce0`](#insn-00bffce0) → [`00bffd0c`](#insn-00bffd0c)
  - `FALL_THROUGH` [`00bffce0`](#insn-00bffce0) → [`00bffce4`](#insn-00bffce4)
- ブロック [`00bffce4`](#insn-00bffce4) 範囲 `[['00bffce4', '00bffce7']]`
  - `FALL_THROUGH` [`00bffce4`](#insn-00bffce4) → [`00bffce8`](#insn-00bffce8)
- ブロック [`00bffce8`](#insn-00bffce8) 範囲 `[['00bffce8', '00bffd0b']]`
  - `CONDITIONAL_JUMP` [`00bffd08`](#insn-00bffd08) → [`00bffce8`](#insn-00bffce8)
  - `FALL_THROUGH` [`00bffd08`](#insn-00bffd08) → [`00bffd0c`](#insn-00bffd0c)
- ブロック [`00bffd0c`](#insn-00bffd0c) 範囲 `[['00bffd0c', '00bffd1f']]`

## 命令位置別の参照

- [`00bffca8`](#insn-00bffca8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffcac`](#insn-00bffcac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffcb0`](#insn-00bffcb0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffccc`](#insn-00bffccc) → [`00c5f420`](../00c5f/00c5f420.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f420` · 推定シンボル `None` · 推定型 `None`
- [`00bffcd8`](#insn-00bffcd8) → [`00c62f30`](../00c62/00c62f30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62f30` · 推定シンボル `None` · 推定型 `None`
- [`00bffce0`](#insn-00bffce0) → [`00bffd0c`](#insn-00bffd0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffd08`](#insn-00bffd08) → [`00bffce8`](#insn-00bffce8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffd0c`](#insn-00bffd0c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffd10`](#insn-00bffd10) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffd14`](#insn-00bffd14) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bffca8`](#insn-00bffca8)

~~~json
{
  "source": "00bffca8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffcac`](#insn-00bffcac)

~~~json
{
  "source": "00bffcac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffcb0`](#insn-00bffcb0)

~~~json
{
  "source": "00bffcb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffccc`](#insn-00bffccc)

~~~json
{
  "source": "00bffccc",
  "target": "00c5f420",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bffcd8`](#insn-00bffcd8)

~~~json
{
  "source": "00bffcd8",
  "target": "00c62f30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bffce0`](#insn-00bffce0)

~~~json
{
  "source": "00bffce0",
  "target": "00bffd0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffd08`](#insn-00bffd08)

~~~json
{
  "source": "00bffd08",
  "target": "00bffce8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffd0c`](#insn-00bffd0c)

~~~json
{
  "source": "00bffd0c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffd10`](#insn-00bffd10)

~~~json
{
  "source": "00bffd10",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffd14`](#insn-00bffd14)

~~~json
{
  "source": "00bffd14",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

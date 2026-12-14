# 006bafcc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `006b8f94`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8f94.md) · 移動量 `+0x2038`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0003.md#compare-8466dc8f30bd5be2a665d274cb69e43b)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "006bafcc",
  "name": "FUN_006bafcc",
  "size": 96,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "44edeca25fe5179107113d2322af2a7fc81cdde3aec5cae70325c79745ab806b",
  "source_text_sha256": "44edeca25fe5179107113d2322af2a7fc81cdde3aec5cae70325c79745ab806b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "006bafcc",
        "006bb02b"
      ]
    ],
    "bytes_sha256": "f425d81d489f78b94320e963341f3a9141ac5b34602795975b25bd24852d1076",
    "instruction_count": 24,
    "instruction_bytes": 96,
    "body_bytes": 96,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00701b1c](../00701/00701b1c.md)

## 呼び出し先

- [0046fd50](../0046f/0046fd50.md)
- [006baeb4](../006ba/006baeb4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 641 bytes

~~~c

undefined4 FUN_006bafcc(void)

{
  int iVar1;
  long lVar2;
  undefined4 *puVar3;
  int iVar4;
  
                    /* catch() { ... } // from try @ 006baf30 with catch @ 006bafd0
                       catch() { ... } // from try @ 006bafbc with catch @ 006bafd0 */
  lVar2 = FUN_006baeb4();
  iVar1 = FUN_0046fd50(10000);
  puVar3 = *(undefined4 **)(lVar2 + 0x10);
  if (puVar3 != *(undefined4 **)(lVar2 + 0x18)) {
    iVar4 = 0;
    do {
      iVar4 = puVar3[1] + iVar4;
      if (iVar1 < iVar4) {
        return *puVar3;
      }
      puVar3 = puVar3 + 2;
    } while (puVar3 != *(undefined4 **)(lVar2 + 0x18));
  }
  return 0x16;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-006bafcc"></a> `006bafcc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-006bafd0"></a> `006bafd0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-006bafd4"></a> `006bafd4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-006bafd8"></a> `006bafd8` | `b7 ff ff 97` | bl 0x006baeb4 | `UNCONDITIONAL_CALL`
<a id="insn-006bafdc"></a> `006bafdc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-006bafe0"></a> `006bafe0` | `00 e2 84 52` | mov w0,#0x2710 | `FALL_THROUGH`
<a id="insn-006bafe4"></a> `006bafe4` | `5b d3 f6 97` | bl 0x0046fd50 | `UNCONDITIONAL_CALL`
<a id="insn-006bafe8"></a> `006bafe8` | `68 26 41 a9` | ldp x8,x9,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-006bafec"></a> `006bafec` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-006baff0"></a> `006baff0` | `20 01 00 54` | b.eq 0x006bb014 | `CONDITIONAL_JUMP`
<a id="insn-006baff4"></a> `006baff4` | `ea 03 1f 2a` | mov w10,wzr | `FALL_THROUGH`
<a id="insn-006baff8"></a> `006baff8` | `0b 05 40 b9` | ldr w11,[x8, #0x4] | `FALL_THROUGH`
<a id="insn-006baffc"></a> `006baffc` | `6a 01 0a 0b` | add w10,w11,w10 | `FALL_THROUGH`
<a id="insn-006bb000"></a> `006bb000` | `1f 00 0a 6b` | cmp w0,w10 | `FALL_THROUGH`
<a id="insn-006bb004"></a> `006bb004` | `cb 00 00 54` | b.lt 0x006bb01c | `CONDITIONAL_JUMP`
<a id="insn-006bb008"></a> `006bb008` | `08 21 00 91` | add x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-006bb00c"></a> `006bb00c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-006bb010"></a> `006bb010` | `41 ff ff 54` | b.ne 0x006baff8 | `CONDITIONAL_JUMP`
<a id="insn-006bb014"></a> `006bb014` | `c0 02 80 52` | mov w0,#0x16 | `FALL_THROUGH`
<a id="insn-006bb018"></a> `006bb018` | `02 00 00 14` | b 0x006bb020 | `UNCONDITIONAL_JUMP`
<a id="insn-006bb01c"></a> `006bb01c` | `00 01 40 b9` | ldr w0,[x8] | `FALL_THROUGH`
<a id="insn-006bb020"></a> `006bb020` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-006bb024"></a> `006bb024` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-006bb028"></a> `006bb028` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`006bafcc`](#insn-006bafcc) 範囲 `[['006bafcc', '006bafcf']]`
  - `FALL_THROUGH` [`006bafcc`](#insn-006bafcc) → [`006bafd0`](#insn-006bafd0)
- ブロック [`006bafd0`](#insn-006bafd0) 範囲 `[['006bafd0', '006baff3']]`
  - `CONDITIONAL_JUMP` [`006baff0`](#insn-006baff0) → [`006bb014`](#insn-006bb014)
  - `FALL_THROUGH` [`006baff0`](#insn-006baff0) → [`006baff4`](#insn-006baff4)
- ブロック [`006baff4`](#insn-006baff4) 範囲 `[['006baff4', '006baff7']]`
  - `FALL_THROUGH` [`006baff4`](#insn-006baff4) → [`006baff8`](#insn-006baff8)
- ブロック [`006baff8`](#insn-006baff8) 範囲 `[['006baff8', '006bb007']]`
  - `CONDITIONAL_JUMP` [`006bb004`](#insn-006bb004) → [`006bb01c`](#insn-006bb01c)
  - `FALL_THROUGH` [`006bb004`](#insn-006bb004) → [`006bb008`](#insn-006bb008)
- ブロック [`006bb008`](#insn-006bb008) 範囲 `[['006bb008', '006bb013']]`
  - `CONDITIONAL_JUMP` [`006bb010`](#insn-006bb010) → [`006baff8`](#insn-006baff8)
  - `FALL_THROUGH` [`006bb010`](#insn-006bb010) → [`006bb014`](#insn-006bb014)
- ブロック [`006bb014`](#insn-006bb014) 範囲 `[['006bb014', '006bb01b']]`
  - `UNCONDITIONAL_JUMP` [`006bb018`](#insn-006bb018) → [`006bb020`](#insn-006bb020)
- ブロック [`006bb01c`](#insn-006bb01c) 範囲 `[['006bb01c', '006bb01f']]`
  - `FALL_THROUGH` [`006bb01c`](#insn-006bb01c) → [`006bb020`](#insn-006bb020)
- ブロック [`006bb020`](#insn-006bb020) 範囲 `[['006bb020', '006bb02b']]`

## 命令位置別の参照

- [`006bafcc`](#insn-006bafcc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006bafd0`](#insn-006bafd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006bafd8`](#insn-006bafd8) → [`006baeb4`](006baeb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `006baeb4` · 推定シンボル `None` · 推定型 `None`
- [`006bafe4`](#insn-006bafe4) → [`0046fd50`](../0046f/0046fd50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046fd50` · 推定シンボル `None` · 推定型 `None`
- [`006baff0`](#insn-006baff0) → [`006bb014`](#insn-006bb014) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006bb004`](#insn-006bb004) → [`006bb01c`](#insn-006bb01c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006bb010`](#insn-006bb010) → [`006baff8`](#insn-006baff8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006bb018`](#insn-006bb018) → [`006bb020`](#insn-006bb020) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006bb020`](#insn-006bb020) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006bb024`](#insn-006bb024) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`006bafcc`](#insn-006bafcc)

~~~json
{
  "source": "006bafcc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006bafd0`](#insn-006bafd0)

~~~json
{
  "source": "006bafd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006bafd8`](#insn-006bafd8)

~~~json
{
  "source": "006bafd8",
  "target": "006baeb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006bafe4`](#insn-006bafe4)

~~~json
{
  "source": "006bafe4",
  "target": "0046fd50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006baff0`](#insn-006baff0)

~~~json
{
  "source": "006baff0",
  "target": "006bb014",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006bb004`](#insn-006bb004)

~~~json
{
  "source": "006bb004",
  "target": "006bb01c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006bb010`](#insn-006bb010)

~~~json
{
  "source": "006bb010",
  "target": "006baff8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006bb018`](#insn-006bb018)

~~~json
{
  "source": "006bb018",
  "target": "006bb020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006bb020`](#insn-006bb020)

~~~json
{
  "source": "006bb020",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006bb024`](#insn-006bb024)

~~~json
{
  "source": "006bb024",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00bbba4c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb8110`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8110.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0024.md#compare-aa7e10afe37f13f4f2dd76d3c2b4fd27)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbba4c",
  "name": "_ZN8firebase9messaging20PollableListenerImplD2Ev",
  "size": 192,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f96052cd26fa01dc0141841a55a15085ff204f83b468cec7303ea8c800b32d88",
  "source_text_sha256": "f96052cd26fa01dc0141841a55a15085ff204f83b468cec7303ea8c800b32d88",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbba4c",
        "00bbbb0b"
      ]
    ],
    "bytes_sha256": "8c822df311599c08e9fcd40275fa7eb0eb4a0bba712ddf96ca51a4b3ae49e208",
    "instruction_count": 48,
    "instruction_bytes": 192,
    "body_bytes": 192,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c61fd0](../00c61/00c61fd0.md)

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5f6f0](../00c5f/00c5f6f0.md)
- [00c620b0](../00c62/00c620b0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1349 bytes

~~~c

void _ZN8firebase9messaging20PollableListenerImplD2Ev(long param_1)

{
  undefined8 *puVar1;
  byte bVar2;
  long lVar3;
  void *__ptr;
  undefined8 *puVar4;
  undefined8 *puVar5;
  
  _ZNSt6__ndk112__deque_baseIN8firebase9messaging7MessageENS_9allocatorIS3_EEE5clearEv
            ((undefined8 *)(param_1 + 0x70));
  puVar1 = *(undefined8 **)(param_1 + 0x80);
  puVar4 = *(undefined8 **)(param_1 + 0x78);
  if (*(undefined8 **)(param_1 + 0x78) != puVar1) {
    do {
      puVar5 = puVar4 + 1;
      _ZdlPv((void *)*puVar4);
      puVar4 = puVar5;
    } while (puVar1 != puVar5);
    lVar3 = *(long *)(param_1 + 0x80) - *(long *)(param_1 + 0x78);
    if (lVar3 != 0) {
      *(ulong *)(param_1 + 0x80) =
           *(long *)(param_1 + 0x80) + (lVar3 - 8U >> 3 ^ 0xffffffffffffffff) * 8;
    }
  }
  __ptr = *(void **)(param_1 + 0x70);
  if (__ptr != (void *)0x0) {
    _ZdlPv(__ptr);
  }
  if ((*(byte *)(param_1 + 0x58) & 1) == 0) {
    bVar2 = *(byte *)(param_1 + 0x40);
  }
  else {
    _ZdlPv(*(void **)(param_1 + 0x68));
    bVar2 = *(byte *)(param_1 + 0x40);
  }
  if ((bVar2 & 1) == 0) {
    bVar2 = *(byte *)(param_1 + 0x28);
  }
  else {
    _ZdlPv(*(void **)(param_1 + 0x50));
    bVar2 = *(byte *)(param_1 + 0x28);
  }
  if ((bVar2 & 1) != 0) {
    _ZdlPv(*(void **)(param_1 + 0x38));
  }
  _ZN8firebase5MutexD1Ev(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbba4c"></a> `00bbba4c` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bbba50"></a> `00bbba50` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbba54"></a> `00bbba54` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbba58"></a> `00bbba58` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bbba5c"></a> `00bbba5c` | `14 c0 01 91` | add x20,x0,#0x70 | `FALL_THROUGH`
<a id="insn-00bbba60"></a> `00bbba60` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbba64"></a> `00bbba64` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbba68"></a> `00bbba68` | `92 99 02 94` | bl 0x00c620b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbba6c"></a> `00bbba6c` | `75 da 47 a9` | ldp x21,x22,[x19, #0x78] | `FALL_THROUGH`
<a id="insn-00bbba70"></a> `00bbba70` | `bf 02 16 eb` | cmp x21,x22 | `FALL_THROUGH`
<a id="insn-00bbba74"></a> `00bbba74` | `a0 01 00 54` | b.eq 0x00bbbaa8 | `CONDITIONAL_JUMP`
<a id="insn-00bbba78"></a> `00bbba78` | `a0 86 40 f8` | ldr x0,[x21], #0x8 | `FALL_THROUGH`
<a id="insn-00bbba7c"></a> `00bbba7c` | `21 84 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbba80"></a> `00bbba80` | `df 02 15 eb` | cmp x22,x21 | `FALL_THROUGH`
<a id="insn-00bbba84"></a> `00bbba84` | `a1 ff ff 54` | b.ne 0x00bbba78 | `CONDITIONAL_JUMP`
<a id="insn-00bbba88"></a> `00bbba88` | `69 a2 47 a9` | ldp x9,x8,[x19, #0x78] | `FALL_THROUGH`
<a id="insn-00bbba8c"></a> `00bbba8c` | `09 01 09 eb` | subs x9,x8,x9 | `FALL_THROUGH`
<a id="insn-00bbba90"></a> `00bbba90` | `c0 00 00 54` | b.eq 0x00bbbaa8 | `CONDITIONAL_JUMP`
<a id="insn-00bbba94"></a> `00bbba94` | `29 21 00 d1` | sub x9,x9,#0x8 | `FALL_THROUGH`
<a id="insn-00bbba98"></a> `00bbba98` | `0a 00 80 92` | mov x10,#-0x1 | `FALL_THROUGH`
<a id="insn-00bbba9c"></a> `00bbba9c` | `49 0d 49 ca` | eor x9,x10,x9, LSR #0x3 | `FALL_THROUGH`
<a id="insn-00bbbaa0"></a> `00bbbaa0` | `08 0d 09 8b` | add x8,x8,x9, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bbbaa4"></a> `00bbbaa4` | `68 42 00 f9` | str x8,[x19, #0x80] | `FALL_THROUGH`
<a id="insn-00bbbaa8"></a> `00bbbaa8` | `80 02 40 f9` | ldr x0,[x20] | `FALL_THROUGH`
<a id="insn-00bbbaac"></a> `00bbbaac` | `40 00 00 b4` | cbz x0,0x00bbbab4 | `CONDITIONAL_JUMP`
<a id="insn-00bbbab0"></a> `00bbbab0` | `14 84 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbab4"></a> `00bbbab4` | `68 62 41 39` | ldrb w8,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00bbbab8"></a> `00bbbab8` | `88 01 00 37` | tbnz w8,#0x0,0x00bbbae8 | `CONDITIONAL_JUMP`
<a id="insn-00bbbabc"></a> `00bbbabc` | `68 02 41 39` | ldrb w8,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00bbbac0"></a> `00bbbac0` | `c8 01 00 37` | tbnz w8,#0x0,0x00bbbaf8 | `CONDITIONAL_JUMP`
<a id="insn-00bbbac4"></a> `00bbbac4` | `68 a2 40 39` | ldrb w8,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bbbac8"></a> `00bbbac8` | `68 00 00 36` | tbz w8,#0x0,0x00bbbad4 | `CONDITIONAL_JUMP`
<a id="insn-00bbbacc"></a> `00bbbacc` | `60 1e 40 f9` | ldr x0,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00bbbad0"></a> `00bbbad0` | `0c 84 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbad4"></a> `00bbbad4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbbad8"></a> `00bbbad8` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbbadc"></a> `00bbbadc` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbbae0"></a> `00bbbae0` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bbbae4"></a> `00bbbae4` | `03 8f 02 14` | b 0x00c5f6f0 | `CALL_TERMINATOR`
<a id="insn-00bbbae8"></a> `00bbbae8` | `60 36 40 f9` | ldr x0,[x19, #0x68] | `FALL_THROUGH`
<a id="insn-00bbbaec"></a> `00bbbaec` | `05 84 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbaf0"></a> `00bbbaf0` | `68 02 41 39` | ldrb w8,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00bbbaf4"></a> `00bbbaf4` | `88 fe 07 36` | tbz w8,#0x0,0x00bbbac4 | `CONDITIONAL_JUMP`
<a id="insn-00bbbaf8"></a> `00bbbaf8` | `60 2a 40 f9` | ldr x0,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-00bbbafc"></a> `00bbbafc` | `01 84 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbb00"></a> `00bbbb00` | `68 a2 40 39` | ldrb w8,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bbbb04"></a> `00bbbb04` | `48 fe 07 37` | tbnz w8,#0x0,0x00bbbacc | `CONDITIONAL_JUMP`
<a id="insn-00bbbb08"></a> `00bbbb08` | `f3 ff ff 17` | b 0x00bbbad4 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bbba4c`](#insn-00bbba4c) 範囲 `[['00bbba4c', '00bbba77']]`
  - `CONDITIONAL_JUMP` [`00bbba74`](#insn-00bbba74) → [`00bbbaa8`](#insn-00bbbaa8)
  - `FALL_THROUGH` [`00bbba74`](#insn-00bbba74) → [`00bbba78`](#insn-00bbba78)
- ブロック [`00bbba78`](#insn-00bbba78) 範囲 `[['00bbba78', '00bbba87']]`
  - `CONDITIONAL_JUMP` [`00bbba84`](#insn-00bbba84) → [`00bbba78`](#insn-00bbba78)
  - `FALL_THROUGH` [`00bbba84`](#insn-00bbba84) → [`00bbba88`](#insn-00bbba88)
- ブロック [`00bbba88`](#insn-00bbba88) 範囲 `[['00bbba88', '00bbba93']]`
  - `CONDITIONAL_JUMP` [`00bbba90`](#insn-00bbba90) → [`00bbbaa8`](#insn-00bbbaa8)
  - `FALL_THROUGH` [`00bbba90`](#insn-00bbba90) → [`00bbba94`](#insn-00bbba94)
- ブロック [`00bbba94`](#insn-00bbba94) 範囲 `[['00bbba94', '00bbbaa7']]`
  - `FALL_THROUGH` [`00bbbaa4`](#insn-00bbbaa4) → [`00bbbaa8`](#insn-00bbbaa8)
- ブロック [`00bbbaa8`](#insn-00bbbaa8) 範囲 `[['00bbbaa8', '00bbbaaf']]`
  - `CONDITIONAL_JUMP` [`00bbbaac`](#insn-00bbbaac) → [`00bbbab4`](#insn-00bbbab4)
  - `FALL_THROUGH` [`00bbbaac`](#insn-00bbbaac) → [`00bbbab0`](#insn-00bbbab0)
- ブロック [`00bbbab0`](#insn-00bbbab0) 範囲 `[['00bbbab0', '00bbbab3']]`
  - `FALL_THROUGH` [`00bbbab0`](#insn-00bbbab0) → [`00bbbab4`](#insn-00bbbab4)
- ブロック [`00bbbab4`](#insn-00bbbab4) 範囲 `[['00bbbab4', '00bbbabb']]`
  - `CONDITIONAL_JUMP` [`00bbbab8`](#insn-00bbbab8) → [`00bbbae8`](#insn-00bbbae8)
  - `FALL_THROUGH` [`00bbbab8`](#insn-00bbbab8) → [`00bbbabc`](#insn-00bbbabc)
- ブロック [`00bbbabc`](#insn-00bbbabc) 範囲 `[['00bbbabc', '00bbbac3']]`
  - `CONDITIONAL_JUMP` [`00bbbac0`](#insn-00bbbac0) → [`00bbbaf8`](#insn-00bbbaf8)
  - `FALL_THROUGH` [`00bbbac0`](#insn-00bbbac0) → [`00bbbac4`](#insn-00bbbac4)
- ブロック [`00bbbac4`](#insn-00bbbac4) 範囲 `[['00bbbac4', '00bbbacb']]`
  - `CONDITIONAL_JUMP` [`00bbbac8`](#insn-00bbbac8) → [`00bbbad4`](#insn-00bbbad4)
  - `FALL_THROUGH` [`00bbbac8`](#insn-00bbbac8) → [`00bbbacc`](#insn-00bbbacc)
- ブロック [`00bbbacc`](#insn-00bbbacc) 範囲 `[['00bbbacc', '00bbbad3']]`
  - `FALL_THROUGH` [`00bbbad0`](#insn-00bbbad0) → [`00bbbad4`](#insn-00bbbad4)
- ブロック [`00bbbad4`](#insn-00bbbad4) 範囲 `[['00bbbad4', '00bbbae7']]`
- ブロック [`00bbbae8`](#insn-00bbbae8) 範囲 `[['00bbbae8', '00bbbaf7']]`
  - `CONDITIONAL_JUMP` [`00bbbaf4`](#insn-00bbbaf4) → [`00bbbac4`](#insn-00bbbac4)
  - `FALL_THROUGH` [`00bbbaf4`](#insn-00bbbaf4) → [`00bbbaf8`](#insn-00bbbaf8)
- ブロック [`00bbbaf8`](#insn-00bbbaf8) 範囲 `[['00bbbaf8', '00bbbb07']]`
  - `CONDITIONAL_JUMP` [`00bbbb04`](#insn-00bbbb04) → [`00bbbacc`](#insn-00bbbacc)
  - `FALL_THROUGH` [`00bbbb04`](#insn-00bbbb04) → [`00bbbb08`](#insn-00bbbb08)
- ブロック [`00bbbb08`](#insn-00bbbb08) 範囲 `[['00bbbb08', '00bbbb0b']]`
  - `UNCONDITIONAL_JUMP` [`00bbbb08`](#insn-00bbbb08) → [`00bbbad4`](#insn-00bbbad4)

## 命令位置別の参照

- [`00bbba4c`](#insn-00bbba4c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbba50`](#insn-00bbba50) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbba54`](#insn-00bbba54) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbba68`](#insn-00bbba68) → [`00c620b0`](../00c62/00c620b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c620b0` · 推定シンボル `None` · 推定型 `None`
- [`00bbba74`](#insn-00bbba74) → [`00bbbaa8`](#insn-00bbbaa8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbba7c`](#insn-00bbba7c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbba84`](#insn-00bbba84) → [`00bbba78`](#insn-00bbba78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbba90`](#insn-00bbba90) → [`00bbbaa8`](#insn-00bbbaa8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbaac`](#insn-00bbbaac) → [`00bbbab4`](#insn-00bbbab4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbab0`](#insn-00bbbab0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbbab8`](#insn-00bbbab8) → [`00bbbae8`](#insn-00bbbae8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbac0`](#insn-00bbbac0) → [`00bbbaf8`](#insn-00bbbaf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbac8`](#insn-00bbbac8) → [`00bbbad4`](#insn-00bbbad4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbad0`](#insn-00bbbad0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbbad8`](#insn-00bbbad8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbadc`](#insn-00bbbadc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbae4`](#insn-00bbbae4) → [`00c5f6f0`](../00c5f/00c5f6f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f6f0` · 推定シンボル `None` · 推定型 `None`
- [`00bbbaec`](#insn-00bbbaec) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbbaf4`](#insn-00bbbaf4) → [`00bbbac4`](#insn-00bbbac4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbafc`](#insn-00bbbafc) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbbb04`](#insn-00bbbb04) → [`00bbbacc`](#insn-00bbbacc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbb08`](#insn-00bbbb08) → [`00bbbad4`](#insn-00bbbad4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbba4c`](#insn-00bbba4c)

~~~json
{
  "source": "00bbba4c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbba50`](#insn-00bbba50)

~~~json
{
  "source": "00bbba50",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbba54`](#insn-00bbba54)

~~~json
{
  "source": "00bbba54",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbba68`](#insn-00bbba68)

~~~json
{
  "source": "00bbba68",
  "target": "00c620b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbba74`](#insn-00bbba74)

~~~json
{
  "source": "00bbba74",
  "target": "00bbbaa8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbba7c`](#insn-00bbba7c)

~~~json
{
  "source": "00bbba7c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbba84`](#insn-00bbba84)

~~~json
{
  "source": "00bbba84",
  "target": "00bbba78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbba90`](#insn-00bbba90)

~~~json
{
  "source": "00bbba90",
  "target": "00bbbaa8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbaac`](#insn-00bbbaac)

~~~json
{
  "source": "00bbbaac",
  "target": "00bbbab4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbab0`](#insn-00bbbab0)

~~~json
{
  "source": "00bbbab0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbab8`](#insn-00bbbab8)

~~~json
{
  "source": "00bbbab8",
  "target": "00bbbae8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbac0`](#insn-00bbbac0)

~~~json
{
  "source": "00bbbac0",
  "target": "00bbbaf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbac8`](#insn-00bbbac8)

~~~json
{
  "source": "00bbbac8",
  "target": "00bbbad4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbad0`](#insn-00bbbad0)

~~~json
{
  "source": "00bbbad0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbad8`](#insn-00bbbad8)

~~~json
{
  "source": "00bbbad8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbadc`](#insn-00bbbadc)

~~~json
{
  "source": "00bbbadc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbae4`](#insn-00bbbae4)

~~~json
{
  "source": "00bbbae4",
  "target": "00c5f6f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbaec`](#insn-00bbbaec)

~~~json
{
  "source": "00bbbaec",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbaf4`](#insn-00bbbaf4)

~~~json
{
  "source": "00bbbaf4",
  "target": "00bbbac4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbafc`](#insn-00bbbafc)

~~~json
{
  "source": "00bbbafc",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbb04`](#insn-00bbbb04)

~~~json
{
  "source": "00bbbb04",
  "target": "00bbbacc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbb08`](#insn-00bbbb08)

~~~json
{
  "source": "00bbbb08",
  "target": "00bbbad4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

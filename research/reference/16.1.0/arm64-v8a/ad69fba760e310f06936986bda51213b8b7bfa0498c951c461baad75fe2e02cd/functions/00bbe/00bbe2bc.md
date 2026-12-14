# 00bbe2bc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bba980`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba980.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0072.md#compare-c4d88f0c92243011142081c55392b516)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbe2bc",
  "name": "_ZN8firebase9messaging10FileLocker11AcquireLockEPKc",
  "size": 124,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5b5324ac26363d10602c09e26f8cbd1fabb08adf0bc1f671aa33113adf5a23fc",
  "source_text_sha256": "5b5324ac26363d10602c09e26f8cbd1fabb08adf0bc1f671aa33113adf5a23fc",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbe2bc",
        "00bbe337"
      ]
    ],
    "bytes_sha256": "13ddf017fa3749ffcf062da107a13a53c0a09fdfd4d797ea48fa88ae8f1e2a29",
    "instruction_count": 31,
    "instruction_bytes": 124,
    "body_bytes": 124,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c621d0](../00c62/00c621d0.md)

## 呼び出し先

- [00c5e420](../00c5e/00c5e420.md)
- [00c5f650](../00c5f/00c5f650.md)
- [00c5f7c0](../00c5f/00c5f7c0.md)
- [00c62230](../00c62/00c62230.md)
- [00c62260](../00c62/00c62260.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 494 bytes

~~~c

int _ZN8firebase9messaging10FileLocker11AcquireLockEPKc(char *param_1)

{
  undefined4 uVar1;
  int __fd;
  int iVar2;
  
  if (DAT_01156508 != 0) {
    _ZN8firebase5Mutex7AcquireEv(DAT_01156508);
  }
  uVar1 = __umask_chk(0);
                    /* try { // try from 00bbe2f0 to 00cbe377 has its CatchHandler @ 00bbe45c */
  __fd = open(param_1,0x42,0x1b6);
  __umask_chk(uVar1);
  if ((__fd < 0) || (iVar2 = flock(__fd,2), iVar2 < 0)) {
    close(__fd);
    __fd = -1;
  }
  return __fd;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbe2bc"></a> `00bbe2bc` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bbe2c0"></a> `00bbe2c0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbe2c4"></a> `00bbe2c4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbe2c8"></a> `00bbe2c8` | `c8 2c 00 90` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbe2cc"></a> `00bbe2cc` | `08 85 42 f9` | ldr x8,[x8, #0x508] | `FALL_THROUGH`
<a id="insn-00bbe2d0"></a> `00bbe2d0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbe2d4"></a> `00bbe2d4` | `68 00 00 b4` | cbz x8,0x00bbe2e0 | `CONDITIONAL_JUMP`
<a id="insn-00bbe2d8"></a> `00bbe2d8` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bbe2dc"></a> `00bbe2dc` | `dd 84 02 94` | bl 0x00c5f650 | `UNCONDITIONAL_CALL`
<a id="insn-00bbe2e0"></a> `00bbe2e0` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00bbe2e4"></a> `00bbe2e4` | `37 85 02 94` | bl 0x00c5f7c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbe2e8"></a> `00bbe2e8` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00bbe2ec"></a> `00bbe2ec` | `41 08 80 52` | mov w1,#0x42 | `FALL_THROUGH`
<a id="insn-00bbe2f0"></a> `00bbe2f0` | `c2 36 80 52` | mov w2,#0x1b6 | `FALL_THROUGH`
<a id="insn-00bbe2f4"></a> `00bbe2f4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbe2f8"></a> `00bbe2f8` | `da 8f 02 94` | bl 0x00c62260 | `UNCONDITIONAL_CALL`
<a id="insn-00bbe2fc"></a> `00bbe2fc` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bbe300"></a> `00bbe300` | `e0 03 14 2a` | mov w0,w20 | `FALL_THROUGH`
<a id="insn-00bbe304"></a> `00bbe304` | `2f 85 02 94` | bl 0x00c5f7c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbe308"></a> `00bbe308` | `b3 00 f8 37` | tbnz w19,#0x1f,0x00bbe31c | `CONDITIONAL_JUMP`
<a id="insn-00bbe30c"></a> `00bbe30c` | `41 00 80 52` | mov w1,#0x2 | `FALL_THROUGH`
<a id="insn-00bbe310"></a> `00bbe310` | `e0 03 13 2a` | mov w0,w19 | `FALL_THROUGH`
<a id="insn-00bbe314"></a> `00bbe314` | `c7 8f 02 94` | bl 0x00c62230 | `UNCONDITIONAL_CALL`
<a id="insn-00bbe318"></a> `00bbe318` | `80 00 f8 36` | tbz w0,#0x1f,0x00bbe328 | `CONDITIONAL_JUMP`
<a id="insn-00bbe31c"></a> `00bbe31c` | `e0 03 13 2a` | mov w0,w19 | `FALL_THROUGH`
<a id="insn-00bbe320"></a> `00bbe320` | `40 80 02 94` | bl 0x00c5e420 | `UNCONDITIONAL_CALL`
<a id="insn-00bbe324"></a> `00bbe324` | `13 00 80 12` | mov w19,#0xffffffff | `FALL_THROUGH`
<a id="insn-00bbe328"></a> `00bbe328` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbe32c"></a> `00bbe32c` | `e0 03 13 2a` | mov w0,w19 | `FALL_THROUGH`
<a id="insn-00bbe330"></a> `00bbe330` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbe334"></a> `00bbe334` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbe2bc`](#insn-00bbe2bc) 範囲 `[['00bbe2bc', '00bbe2d7']]`
  - `CONDITIONAL_JUMP` [`00bbe2d4`](#insn-00bbe2d4) → [`00bbe2e0`](#insn-00bbe2e0)
  - `FALL_THROUGH` [`00bbe2d4`](#insn-00bbe2d4) → [`00bbe2d8`](#insn-00bbe2d8)
- ブロック [`00bbe2d8`](#insn-00bbe2d8) 範囲 `[['00bbe2d8', '00bbe2df']]`
  - `FALL_THROUGH` [`00bbe2dc`](#insn-00bbe2dc) → [`00bbe2e0`](#insn-00bbe2e0)
- ブロック [`00bbe2e0`](#insn-00bbe2e0) 範囲 `[['00bbe2e0', '00bbe2ef']]`
  - `FALL_THROUGH` [`00bbe2ec`](#insn-00bbe2ec) → [`00bbe2f0`](#insn-00bbe2f0)
- ブロック [`00bbe2f0`](#insn-00bbe2f0) 範囲 `[['00bbe2f0', '00bbe30b']]`
  - `CONDITIONAL_JUMP` [`00bbe308`](#insn-00bbe308) → [`00bbe31c`](#insn-00bbe31c)
  - `FALL_THROUGH` [`00bbe308`](#insn-00bbe308) → [`00bbe30c`](#insn-00bbe30c)
- ブロック [`00bbe30c`](#insn-00bbe30c) 範囲 `[['00bbe30c', '00bbe31b']]`
  - `CONDITIONAL_JUMP` [`00bbe318`](#insn-00bbe318) → [`00bbe328`](#insn-00bbe328)
  - `FALL_THROUGH` [`00bbe318`](#insn-00bbe318) → [`00bbe31c`](#insn-00bbe31c)
- ブロック [`00bbe31c`](#insn-00bbe31c) 範囲 `[['00bbe31c', '00bbe327']]`
  - `FALL_THROUGH` [`00bbe324`](#insn-00bbe324) → [`00bbe328`](#insn-00bbe328)
- ブロック [`00bbe328`](#insn-00bbe328) 範囲 `[['00bbe328', '00bbe337']]`

## 命令位置別の参照

- [`00bbe2bc`](#insn-00bbe2bc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe2c0`](#insn-00bbe2c0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe2cc`](#insn-00bbe2cc) → `01156508`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbe2d4`](#insn-00bbe2d4) → [`00bbe2e0`](#insn-00bbe2e0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe2dc`](#insn-00bbe2dc) → [`00c5f650`](../00c5f/00c5f650.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f650` · 推定シンボル `None` · 推定型 `None`
- [`00bbe2e4`](#insn-00bbe2e4) → [`00c5f7c0`](../00c5f/00c5f7c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f7c0` · 推定シンボル `None` · 推定型 `None`
- [`00bbe2f8`](#insn-00bbe2f8) → [`00c62260`](../00c62/00c62260.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62260` · 推定シンボル `None` · 推定型 `None`
- [`00bbe304`](#insn-00bbe304) → [`00c5f7c0`](../00c5f/00c5f7c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f7c0` · 推定シンボル `None` · 推定型 `None`
- [`00bbe308`](#insn-00bbe308) → [`00bbe31c`](#insn-00bbe31c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe314`](#insn-00bbe314) → [`00c62230`](../00c62/00c62230.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62230` · 推定シンボル `None` · 推定型 `None`
- [`00bbe318`](#insn-00bbe318) → [`00bbe328`](#insn-00bbe328) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe320`](#insn-00bbe320) → [`00c5e420`](../00c5e/00c5e420.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e420` · 推定シンボル `None` · 推定型 `None`
- [`00bbe328`](#insn-00bbe328) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbe2bc`](#insn-00bbe2bc)

~~~json
{
  "source": "00bbe2bc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe2c0`](#insn-00bbe2c0)

~~~json
{
  "source": "00bbe2c0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe2cc`](#insn-00bbe2cc)

~~~json
{
  "source": "00bbe2cc",
  "target": "01156508",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156508",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbe2d4`](#insn-00bbe2d4)

~~~json
{
  "source": "00bbe2d4",
  "target": "00bbe2e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe2dc`](#insn-00bbe2dc)

~~~json
{
  "source": "00bbe2dc",
  "target": "00c5f650",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbe2e4`](#insn-00bbe2e4)

~~~json
{
  "source": "00bbe2e4",
  "target": "00c5f7c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbe2f8`](#insn-00bbe2f8)

~~~json
{
  "source": "00bbe2f8",
  "target": "00c62260",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbe304`](#insn-00bbe304)

~~~json
{
  "source": "00bbe304",
  "target": "00c5f7c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbe308`](#insn-00bbe308)

~~~json
{
  "source": "00bbe308",
  "target": "00bbe31c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe314`](#insn-00bbe314)

~~~json
{
  "source": "00bbe314",
  "target": "00c62230",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbe318`](#insn-00bbe318)

~~~json
{
  "source": "00bbe318",
  "target": "00bbe328",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe320`](#insn-00bbe320)

~~~json
{
  "source": "00bbe320",
  "target": "00c5e420",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbe328`](#insn-00bbe328)

~~~json
{
  "source": "00bbe328",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

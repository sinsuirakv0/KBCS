# 00bff9cc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfc090`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc090.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-7bd9b3b03faf3520ccf8aa5fef7b4957)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bff9cc",
  "name": "_ZNSt6__ndk113random_deviceclEv",
  "size": 148,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8f55d05815ca45746b9f4cdbcbc5f6056326da19f6aedac0478140bd7c8dadfc",
  "source_text_sha256": "8f55d05815ca45746b9f4cdbcbc5f6056326da19f6aedac0478140bd7c8dadfc",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bff9cc",
        "00bffa5f"
      ]
    ],
    "bytes_sha256": "e5f8a8f362943beb31f873aaa15f6a926ad2203100aa6cab5627e546ddff0a5e",
    "instruction_count": 37,
    "instruction_bytes": 148,
    "body_bytes": 148,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5d000](../00c5d/00c5d000.md)

## 呼び出し先

- [00c5cd10](../00c5c/00c5cd10.md)
- [00c5cd70](../00c5c/00c5cd70.md)
- [00c622a0](../00c62/00c622a0.md)

## 関連文字列（未確認候補）

~~~text
"random_device got EOF"
"random_device got an unexpected error"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 861 bytes

~~~c

undefined4 _ZNSt6__ndk113random_deviceclEv(int *param_1)

{
  int *piVar1;
  ssize_t sVar2;
  undefined4 *__buf;
  size_t __nbytes;
  undefined4 local_14;
  
  __buf = &local_14;
  __nbytes = 4;
  do {
    while (sVar2 = read(*param_1,__buf,__nbytes), sVar2 != -1) {
      if (sVar2 == 0) {
                    /* WARNING: Subroutine does not return */
        _ZNSt6__ndk120__throw_system_errorEiPKc(0x3d,"random_device got EOF");
      }
      __nbytes = __nbytes - sVar2;
      __buf = (undefined4 *)((long)__buf + sVar2);
      if (__nbytes == 0) {
        return local_14;
      }
    }
    piVar1 = (int *)__errno();
    if (*piVar1 != 4) {
                    /* WARNING: Subroutine does not return */
      _ZNSt6__ndk120__throw_system_errorEiPKc(*piVar1,"random_device got an unexpected error");
    }
  } while (__nbytes != 0);
  return local_14;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bff9cc"></a> `00bff9cc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bff9d0"></a> `00bff9d0` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bff9d4"></a> `00bff9d4` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bff9d8"></a> `00bff9d8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bff9dc"></a> `00bff9dc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bff9e0"></a> `00bff9e0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bff9e4"></a> `00bff9e4` | `b4 73 00 91` | add x20,x29,#0x1c | `FALL_THROUGH`
<a id="insn-00bff9e8"></a> `00bff9e8` | `95 00 80 52` | mov w21,#0x4 | `FALL_THROUGH`
<a id="insn-00bff9ec"></a> `00bff9ec` | `06 00 00 14` | b 0x00bffa04 | `UNCONDITIONAL_JUMP`
<a id="insn-00bff9f0"></a> `00bff9f0` | `c8 74 01 94` | bl 0x00c5cd10 | `UNCONDITIONAL_CALL`
<a id="insn-00bff9f4"></a> `00bff9f4` | `00 00 40 b9` | ldr w0,[x0] | `FALL_THROUGH`
<a id="insn-00bff9f8"></a> `00bff9f8` | `1f 10 00 71` | cmp w0,#0x4 | `FALL_THROUGH`
<a id="insn-00bff9fc"></a> `00bff9fc` | `41 02 00 54` | b.ne 0x00bffa44 | `CONDITIONAL_JUMP`
<a id="insn-00bffa00"></a> `00bffa00` | `75 01 00 b4` | cbz x21,0x00bffa2c | `CONDITIONAL_JUMP`
<a id="insn-00bffa04"></a> `00bffa04` | `60 02 40 b9` | ldr w0,[x19] | `FALL_THROUGH`
<a id="insn-00bffa08"></a> `00bffa08` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bffa0c"></a> `00bffa0c` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00bffa10"></a> `00bffa10` | `24 8a 01 94` | bl 0x00c622a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bffa14"></a> `00bffa14` | `1f 04 00 b1` | cmn x0,#0x1 | `FALL_THROUGH`
<a id="insn-00bffa18"></a> `00bffa18` | `c0 fe ff 54` | b.eq 0x00bff9f0 | `CONDITIONAL_JUMP`
<a id="insn-00bffa1c"></a> `00bffa1c` | `a0 01 00 b4` | cbz x0,0x00bffa50 | `CONDITIONAL_JUMP`
<a id="insn-00bffa20"></a> `00bffa20` | `b5 02 00 cb` | sub x21,x21,x0 | `FALL_THROUGH`
<a id="insn-00bffa24"></a> `00bffa24` | `94 02 00 8b` | add x20,x20,x0 | `FALL_THROUGH`
<a id="insn-00bffa28"></a> `00bffa28` | `f5 fe ff b5` | cbnz x21,0x00bffa04 | `CONDITIONAL_JUMP`
<a id="insn-00bffa2c"></a> `00bffa2c` | `a0 1f 40 b9` | ldr w0,[x29, #0x1c] | `FALL_THROUGH`
<a id="insn-00bffa30"></a> `00bffa30` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bffa34"></a> `00bffa34` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bffa38"></a> `00bffa38` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bffa3c"></a> `00bffa3c` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bffa40"></a> `00bffa40` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bffa44"></a> `00bffa44` | `c1 b5 ff d0` | adrp x1,0x2b9000 | `FALL_THROUGH`
<a id="insn-00bffa48"></a> `00bffa48` | `21 f0 28 91` | add x1,x1,#0xa3c | `FALL_THROUGH`
<a id="insn-00bffa4c"></a> `00bffa4c` | `c9 74 01 94` | bl 0x00c5cd70 | `CALL_TERMINATOR`
<a id="insn-00bffa50"></a> `00bffa50` | `61 b5 ff d0` | adrp x1,0x2ad000 | `FALL_THROUGH`
<a id="insn-00bffa54"></a> `00bffa54` | `21 44 04 91` | add x1,x1,#0x111 | `FALL_THROUGH`
<a id="insn-00bffa58"></a> `00bffa58` | `a0 07 80 52` | mov w0,#0x3d | `FALL_THROUGH`
<a id="insn-00bffa5c"></a> `00bffa5c` | `c5 74 01 94` | bl 0x00c5cd70 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bff9cc`](#insn-00bff9cc) 範囲 `[['00bff9cc', '00bff9ef']]`
  - `UNCONDITIONAL_JUMP` [`00bff9ec`](#insn-00bff9ec) → [`00bffa04`](#insn-00bffa04)
- ブロック [`00bff9f0`](#insn-00bff9f0) 範囲 `[['00bff9f0', '00bff9ff']]`
  - `CONDITIONAL_JUMP` [`00bff9fc`](#insn-00bff9fc) → [`00bffa44`](#insn-00bffa44)
  - `FALL_THROUGH` [`00bff9fc`](#insn-00bff9fc) → [`00bffa00`](#insn-00bffa00)
- ブロック [`00bffa00`](#insn-00bffa00) 範囲 `[['00bffa00', '00bffa03']]`
  - `CONDITIONAL_JUMP` [`00bffa00`](#insn-00bffa00) → [`00bffa2c`](#insn-00bffa2c)
  - `FALL_THROUGH` [`00bffa00`](#insn-00bffa00) → [`00bffa04`](#insn-00bffa04)
- ブロック [`00bffa04`](#insn-00bffa04) 範囲 `[['00bffa04', '00bffa1b']]`
  - `CONDITIONAL_JUMP` [`00bffa18`](#insn-00bffa18) → [`00bff9f0`](#insn-00bff9f0)
  - `FALL_THROUGH` [`00bffa18`](#insn-00bffa18) → [`00bffa1c`](#insn-00bffa1c)
- ブロック [`00bffa1c`](#insn-00bffa1c) 範囲 `[['00bffa1c', '00bffa1f']]`
  - `CONDITIONAL_JUMP` [`00bffa1c`](#insn-00bffa1c) → [`00bffa50`](#insn-00bffa50)
  - `FALL_THROUGH` [`00bffa1c`](#insn-00bffa1c) → [`00bffa20`](#insn-00bffa20)
- ブロック [`00bffa20`](#insn-00bffa20) 範囲 `[['00bffa20', '00bffa2b']]`
  - `CONDITIONAL_JUMP` [`00bffa28`](#insn-00bffa28) → [`00bffa04`](#insn-00bffa04)
  - `FALL_THROUGH` [`00bffa28`](#insn-00bffa28) → [`00bffa2c`](#insn-00bffa2c)
- ブロック [`00bffa2c`](#insn-00bffa2c) 範囲 `[['00bffa2c', '00bffa43']]`
- ブロック [`00bffa44`](#insn-00bffa44) 範囲 `[['00bffa44', '00bffa4f']]`
- ブロック [`00bffa50`](#insn-00bffa50) 範囲 `[['00bffa50', '00bffa5f']]`

## 命令位置別の参照

- [`00bff9d0`](#insn-00bff9d0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff9d4`](#insn-00bff9d4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff9d8`](#insn-00bff9d8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff9ec`](#insn-00bff9ec) → [`00bffa04`](#insn-00bffa04) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff9f0`](#insn-00bff9f0) → [`00c5cd10`](../00c5c/00c5cd10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd10` · 推定シンボル `None` · 推定型 `None`
- [`00bff9fc`](#insn-00bff9fc) → [`00bffa44`](#insn-00bffa44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffa00`](#insn-00bffa00) → [`00bffa2c`](#insn-00bffa2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffa10`](#insn-00bffa10) → [`00c622a0`](../00c62/00c622a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c622a0` · 推定シンボル `None` · 推定型 `None`
- [`00bffa18`](#insn-00bffa18) → [`00bff9f0`](#insn-00bff9f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffa1c`](#insn-00bffa1c) → [`00bffa50`](#insn-00bffa50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffa28`](#insn-00bffa28) → [`00bffa04`](#insn-00bffa04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffa2c`](#insn-00bffa2c) → `Stack[-0x14]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffa30`](#insn-00bffa30) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffa34`](#insn-00bffa34) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffa38`](#insn-00bffa38) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffa48`](#insn-00bffa48) → `002b9a3c`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bffa4c`](#insn-00bffa4c) → [`00c5cd70`](../00c5c/00c5cd70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd70` · 推定シンボル `None` · 推定型 `None`
- [`00bffa54`](#insn-00bffa54) → `002ad111`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bffa5c`](#insn-00bffa5c) → [`00c5cd70`](../00c5c/00c5cd70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd70` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bff9d0`](#insn-00bff9d0)

~~~json
{
  "source": "00bff9d0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff9d4`](#insn-00bff9d4)

~~~json
{
  "source": "00bff9d4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff9d8`](#insn-00bff9d8)

~~~json
{
  "source": "00bff9d8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff9ec`](#insn-00bff9ec)

~~~json
{
  "source": "00bff9ec",
  "target": "00bffa04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff9f0`](#insn-00bff9f0)

~~~json
{
  "source": "00bff9f0",
  "target": "00c5cd10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bff9fc`](#insn-00bff9fc)

~~~json
{
  "source": "00bff9fc",
  "target": "00bffa44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffa00`](#insn-00bffa00)

~~~json
{
  "source": "00bffa00",
  "target": "00bffa2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffa10`](#insn-00bffa10)

~~~json
{
  "source": "00bffa10",
  "target": "00c622a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bffa18`](#insn-00bffa18)

~~~json
{
  "source": "00bffa18",
  "target": "00bff9f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffa1c`](#insn-00bffa1c)

~~~json
{
  "source": "00bffa1c",
  "target": "00bffa50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffa28`](#insn-00bffa28)

~~~json
{
  "source": "00bffa28",
  "target": "00bffa04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffa2c`](#insn-00bffa2c)

~~~json
{
  "source": "00bffa2c",
  "target": "Stack[-0x14]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffa30`](#insn-00bffa30)

~~~json
{
  "source": "00bffa30",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffa34`](#insn-00bffa34)

~~~json
{
  "source": "00bffa34",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffa38`](#insn-00bffa38)

~~~json
{
  "source": "00bffa38",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffa48`](#insn-00bffa48)

~~~json
{
  "source": "00bffa48",
  "target": "002b9a3c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b9a3c",
  "offset": 0,
  "size": 38,
  "datatype": "string",
  "bytes": "72616e646f6d5f64657669636520676f7420616e20756e657870656374656420",
  "capture_start": "002b9a3c",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bffa4c`](#insn-00bffa4c)

~~~json
{
  "source": "00bffa4c",
  "target": "00c5cd70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bffa54`](#insn-00bffa54)

~~~json
{
  "source": "00bffa54",
  "target": "002ad111",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ad111",
  "offset": 0,
  "size": 22,
  "datatype": "string",
  "bytes": "72616e646f6d5f64657669636520676f7420454f4600",
  "capture_start": "002ad111",
  "capture_bytes": 22,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bffa5c`](#insn-00bffa5c)

~~~json
{
  "source": "00bffa5c",
  "target": "00c5cd70",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00bfdee0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfa5a4`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa5a4.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0007.md#compare-0c3a93e70f59b58b4587708ce70e31f7)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfdee0",
  "name": "_ZNSt6__ndk118condition_variable15__do_timed_waitERNS_11unique_lockINS_5mutexEEENS_6chrono10time_pointINS5_12system_clockENS5_8durationIxNS_5ratioILl1ELl1000000000EEEEEEE",
  "size": 156,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ce5a36cc02a80014ebff70dbe27d91fd1c48c57d07b9e241db544ee5e99de1d0",
  "source_text_sha256": "ce5a36cc02a80014ebff70dbe27d91fd1c48c57d07b9e241db544ee5e99de1d0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfdee0",
        "00bfdf7b"
      ]
    ],
    "bytes_sha256": "db7b1dc0ec30b79964759cee985d2bbd9af3898ee18de1c99aaac3d874477f9f",
    "instruction_count": 39,
    "instruction_bytes": 156,
    "body_bytes": 156,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5f4b0](../00c5f/00c5f4b0.md)

## 呼び出し先

- [00c5cd70](../00c5c/00c5cd70.md)
- [00c62e30](../00c62/00c62e30.md)

## 関連文字列（未確認候補）

~~~text
"condition_variable timed_wait failed"
"condition_variable::timed wait: mutex not locked"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 936 bytes

~~~c

void _ZNSt6__ndk118condition_variable15__do_timed_waitERNS_11unique_lockINS_5mutexEEENS_6chrono10time_pointINS5_12system_clockENS5_8durationIxNS_5ratioILl1ELl1000000000EEEEEEE
               (pthread_cond_t *param_1,undefined8 *param_2,long param_3)

{
  int iVar1;
  char *pcVar2;
  timespec local_20;
  
  if (*(char *)(param_2 + 1) == '\0') {
    pcVar2 = "condition_variable::timed wait: mutex not locked";
    iVar1 = 1;
  }
  else {
    if (0x59682f000000e940 < param_3) {
      param_3 = 0x59682f000000e941;
    }
    local_20.tv_sec = param_3 / 1000000000;
    local_20.tv_nsec = param_3 % 1000000000;
    iVar1 = pthread_cond_timedwait(param_1,(pthread_mutex_t *)*param_2,&local_20);
    if ((iVar1 == 0) || (iVar1 == 0x6e)) {
      return;
    }
    pcVar2 = "condition_variable timed_wait failed";
  }
                    /* WARNING: Subroutine does not return */
  _ZNSt6__ndk120__throw_system_errorEiPKc(iVar1,pcVar2);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfdee0"></a> `00bfdee0` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfdee4"></a> `00bfdee4` | `ff 83 00 d1` | sub sp,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bfdee8"></a> `00bfdee8` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfdeec"></a> `00bfdeec` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfdef0"></a> `00bfdef0` | `28 20 40 39` | ldrb w8,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00bfdef4"></a> `00bfdef4` | `68 03 00 34` | cbz w8,0x00bfdf60 | `CONDITIONAL_JUMP`
<a id="insn-00bfdef8"></a> `00bfdef8` | `28 28 9d d2` | mov x8,#0xe941 | `FALL_THROUGH`
<a id="insn-00bfdefc"></a> `00bfdefc` | `69 96 92 d2` | mov x9,#0x94b3 | `FALL_THROUGH`
<a id="insn-00bfdf00"></a> `00bfdf00` | `21 00 40 f9` | ldr x1,[x1] | `FALL_THROUGH`
<a id="insn-00bfdf04"></a> `00bfdf04` | `08 e0 c5 f2` | movk x8,#0x2f00, LSL #32 | `FALL_THROUGH`
<a id="insn-00bfdf08"></a> `00bfdf08` | `c9 da a4 f2` | movk x9,#0x26d6, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfdf0c"></a> `00bfdf0c` | `08 2d eb f2` | movk x8,#0x5968, LSL #48 | `FALL_THROUGH`
<a id="insn-00bfdf10"></a> `00bfdf10` | `09 7d c1 f2` | movk x9,#0xbe8, LSL #32 | `FALL_THROUGH`
<a id="insn-00bfdf14"></a> `00bfdf14` | `5f 00 08 eb` | cmp x2,x8 | `FALL_THROUGH`
<a id="insn-00bfdf18"></a> `00bfdf18` | `c9 25 e2 f2` | movk x9,#0x112e, LSL #48 | `FALL_THROUGH`
<a id="insn-00bfdf1c"></a> `00bfdf1c` | `48 b0 88 9a` | csel x8,x2,x8,lt | `FALL_THROUGH`
<a id="insn-00bfdf20"></a> `00bfdf20` | `09 7d 49 9b` | smulh x9,x8,x9 | `FALL_THROUGH`
<a id="insn-00bfdf24"></a> `00bfdf24` | `2a fd 5a 93` | asr x10,x9,#0x1a | `FALL_THROUGH`
<a id="insn-00bfdf28"></a> `00bfdf28` | `49 fd 49 8b` | add x9,x10,x9, LSR #0x3f | `FALL_THROUGH`
<a id="insn-00bfdf2c"></a> `00bfdf2c` | `ea 3f 99 92` | mov x10,#-0xca00 | `FALL_THROUGH`
<a id="insn-00bfdf30"></a> `00bfdf30` | `aa 8c b8 f2` | movk x10,#0xc465, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfdf34"></a> `00bfdf34` | `28 21 0a 9b` | madd x8,x9,x10,x8 | `FALL_THROUGH`
<a id="insn-00bfdf38"></a> `00bfdf38` | `e9 23 00 a9` | stp x9,x8,[sp] | `FALL_THROUGH`
<a id="insn-00bfdf3c"></a> `00bfdf3c` | `e2 03 00 91` | mov x2,sp | `FALL_THROUGH`
<a id="insn-00bfdf40"></a> `00bfdf40` | `bc 93 01 94` | bl 0x00c62e30 | `UNCONDITIONAL_CALL`
<a id="insn-00bfdf44"></a> `00bfdf44` | `60 00 00 34` | cbz w0,0x00bfdf50 | `CONDITIONAL_JUMP`
<a id="insn-00bfdf48"></a> `00bfdf48` | `1f b8 01 71` | cmp w0,#0x6e | `FALL_THROUGH`
<a id="insn-00bfdf4c"></a> `00bfdf4c` | `21 01 00 54` | b.ne 0x00bfdf70 | `CONDITIONAL_JUMP`
<a id="insn-00bfdf50"></a> `00bfdf50` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfdf54"></a> `00bfdf54` | `ff 83 00 91` | add sp,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bfdf58"></a> `00bfdf58` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfdf5c"></a> `00bfdf5c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfdf60"></a> `00bfdf60` | `21 b5 ff d0` | adrp x1,0x2a3000 | `FALL_THROUGH`
<a id="insn-00bfdf64"></a> `00bfdf64` | `21 ac 2a 91` | add x1,x1,#0xaab | `FALL_THROUGH`
<a id="insn-00bfdf68"></a> `00bfdf68` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bfdf6c"></a> `00bfdf6c` | `03 00 00 14` | b 0x00bfdf78 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfdf70"></a> `00bfdf70` | `c1 b5 ff d0` | adrp x1,0x2b7000 | `FALL_THROUGH`
<a id="insn-00bfdf74"></a> `00bfdf74` | `21 38 35 91` | add x1,x1,#0xd4e | `FALL_THROUGH`
<a id="insn-00bfdf78"></a> `00bfdf78` | `7e 7b 01 94` | bl 0x00c5cd70 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfdee0`](#insn-00bfdee0) 範囲 `[['00bfdee0', '00bfdef7']]`
  - `CONDITIONAL_JUMP` [`00bfdef4`](#insn-00bfdef4) → [`00bfdf60`](#insn-00bfdf60)
  - `FALL_THROUGH` [`00bfdef4`](#insn-00bfdef4) → [`00bfdef8`](#insn-00bfdef8)
- ブロック [`00bfdef8`](#insn-00bfdef8) 範囲 `[['00bfdef8', '00bfdf47']]`
  - `CONDITIONAL_JUMP` [`00bfdf44`](#insn-00bfdf44) → [`00bfdf50`](#insn-00bfdf50)
  - `FALL_THROUGH` [`00bfdf44`](#insn-00bfdf44) → [`00bfdf48`](#insn-00bfdf48)
- ブロック [`00bfdf48`](#insn-00bfdf48) 範囲 `[['00bfdf48', '00bfdf4f']]`
  - `CONDITIONAL_JUMP` [`00bfdf4c`](#insn-00bfdf4c) → [`00bfdf70`](#insn-00bfdf70)
  - `FALL_THROUGH` [`00bfdf4c`](#insn-00bfdf4c) → [`00bfdf50`](#insn-00bfdf50)
- ブロック [`00bfdf50`](#insn-00bfdf50) 範囲 `[['00bfdf50', '00bfdf5f']]`
- ブロック [`00bfdf60`](#insn-00bfdf60) 範囲 `[['00bfdf60', '00bfdf6f']]`
  - `UNCONDITIONAL_JUMP` [`00bfdf6c`](#insn-00bfdf6c) → [`00bfdf78`](#insn-00bfdf78)
- ブロック [`00bfdf70`](#insn-00bfdf70) 範囲 `[['00bfdf70', '00bfdf77']]`
  - `FALL_THROUGH` [`00bfdf74`](#insn-00bfdf74) → [`00bfdf78`](#insn-00bfdf78)
- ブロック [`00bfdf78`](#insn-00bfdf78) 範囲 `[['00bfdf78', '00bfdf7b']]`

## 命令位置別の参照

- [`00bfdee8`](#insn-00bfdee8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdef4`](#insn-00bfdef4) → [`00bfdf60`](#insn-00bfdf60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdf38`](#insn-00bfdf38) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdf40`](#insn-00bfdf40) → [`00c62e30`](../00c62/00c62e30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62e30` · 推定シンボル `None` · 推定型 `None`
- [`00bfdf44`](#insn-00bfdf44) → [`00bfdf50`](#insn-00bfdf50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdf4c`](#insn-00bfdf4c) → [`00bfdf70`](#insn-00bfdf70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdf50`](#insn-00bfdf50) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdf64`](#insn-00bfdf64) → `002a3aab`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bfdf6c`](#insn-00bfdf6c) → [`00bfdf78`](#insn-00bfdf78) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdf74`](#insn-00bfdf74) → `002b7d4e`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bfdf78`](#insn-00bfdf78) → [`00c5cd70`](../00c5c/00c5cd70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd70` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfdee8`](#insn-00bfdee8)

~~~json
{
  "source": "00bfdee8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdef4`](#insn-00bfdef4)

~~~json
{
  "source": "00bfdef4",
  "target": "00bfdf60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdf38`](#insn-00bfdf38)

~~~json
{
  "source": "00bfdf38",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdf40`](#insn-00bfdf40)

~~~json
{
  "source": "00bfdf40",
  "target": "00c62e30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdf44`](#insn-00bfdf44)

~~~json
{
  "source": "00bfdf44",
  "target": "00bfdf50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdf4c`](#insn-00bfdf4c)

~~~json
{
  "source": "00bfdf4c",
  "target": "00bfdf70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdf50`](#insn-00bfdf50)

~~~json
{
  "source": "00bfdf50",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdf64`](#insn-00bfdf64)

~~~json
{
  "source": "00bfdf64",
  "target": "002a3aab",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a3aab",
  "offset": 0,
  "size": 49,
  "datatype": "string",
  "bytes": "636f6e646974696f6e5f7661726961626c653a3a74696d656420776169743a20",
  "capture_start": "002a3aab",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bfdf6c`](#insn-00bfdf6c)

~~~json
{
  "source": "00bfdf6c",
  "target": "00bfdf78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdf74`](#insn-00bfdf74)

~~~json
{
  "source": "00bfdf74",
  "target": "002b7d4e",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b7d4e",
  "offset": 0,
  "size": 37,
  "datatype": "string",
  "bytes": "636f6e646974696f6e5f7661726961626c652074696d65645f77616974206661",
  "capture_start": "002b7d4e",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bfdf78`](#insn-00bfdf78)

~~~json
{
  "source": "00bfdf78",
  "target": "00c5cd70",
  "target_space": "ram",
  "resolution": "function"
}
~~~

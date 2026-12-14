# 00b9dedc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b9a5a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a5a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0015.md#compare-076ba33945091ba9700a4ff33b106f80)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b9dedc",
  "name": "_ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE6xsputnEPKcl",
  "size": 200,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ceb27e691854263d86fafcf3dafdd143921dd4f490f7bbb9a385a2e18b4563e5",
  "source_text_sha256": "ceb27e691854263d86fafcf3dafdd143921dd4f490f7bbb9a385a2e18b4563e5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b9dedc",
        "00b9dfa3"
      ]
    ],
    "bytes_sha256": "c2db3d67e857dc010e83c287bc751c7e20ea33faf00ecf5e40c3523932c1d36c",
    "instruction_count": 50,
    "instruction_bytes": 200,
    "body_bytes": 200,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cc50](../00c5c/00c5cc50.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1216 bytes

~~~c

long _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE6xsputnEPKcl
               (long *param_1,undefined1 *param_2,long param_3)

{
  size_t __n;
  void *__dest;
  int iVar1;
  size_t sVar2;
  long lVar3;
  
  if (param_3 < 1) {
    lVar3 = 0;
  }
  else {
    lVar3 = 0;
    do {
      while( true ) {
        __dest = (void *)param_1[6];
        if ((void *)param_1[7] <= __dest) break;
        sVar2 = param_1[7] - (long)__dest;
        __n = param_3 - lVar3;
        if ((long)sVar2 <= param_3 - lVar3) {
          __n = sVar2;
        }
        if (__n != 0) {
          memcpy(__dest,param_2,__n);
        }
        param_2 = param_2 + __n;
        lVar3 = __n + lVar3;
        param_1[6] = param_1[6] + __n;
        if (param_3 <= lVar3) {
          return lVar3;
        }
      }
      iVar1 = (**(code **)(*param_1 + 0x68))(param_1,*param_2);
      if (iVar1 == -1) {
        return lVar3;
      }
      param_2 = param_2 + 1;
      lVar3 = lVar3 + 1;
    } while (lVar3 < param_3);
  }
                    /* try { // try from 00b9df8c to 00c9df97 has its CatchHandler @ 00b9e444 */
                    /* try { // try from 00b9df98 to 00c9dfbf has its CatchHandler @ 00b9e440 */
  return lVar3;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b9dedc"></a> `00b9dedc` | `f7 0f 1c f8` | str x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00b9dee0"></a> `00b9dee0` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b9dee4"></a> `00b9dee4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b9dee8"></a> `00b9dee8` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b9deec"></a> `00b9deec` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00b9def0"></a> `00b9def0` | `5f 04 00 f1` | cmp x2,#0x1 | `FALL_THROUGH`
<a id="insn-00b9def4"></a> `00b9def4` | `ab 04 00 54` | b.lt 0x00b9df88 | `CONDITIONAL_JUMP`
<a id="insn-00b9def8"></a> `00b9def8` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00b9defc"></a> `00b9defc` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00b9df00"></a> `00b9df00` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00b9df04"></a> `00b9df04` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-00b9df08"></a> `00b9df08` | `08 00 00 14` | b 0x00b9df28 | `UNCONDITIONAL_JUMP`
<a id="insn-00b9df0c"></a> `00b9df0c` | `c8 1a 40 f9` | ldr x8,[x22, #0x30] | `FALL_THROUGH`
<a id="insn-00b9df10"></a> `00b9df10` | `94 02 17 8b` | add x20,x20,x23 | `FALL_THROUGH`
<a id="insn-00b9df14"></a> `00b9df14` | `f5 02 15 8b` | add x21,x23,x21 | `FALL_THROUGH`
<a id="insn-00b9df18"></a> `00b9df18` | `08 01 17 8b` | add x8,x8,x23 | `FALL_THROUGH`
<a id="insn-00b9df1c"></a> `00b9df1c` | `c8 1a 00 f9` | str x8,[x22, #0x30] | `FALL_THROUGH`
<a id="insn-00b9df20"></a> `00b9df20` | `bf 02 13 eb` | cmp x21,x19 | `FALL_THROUGH`
<a id="insn-00b9df24"></a> `00b9df24` | `4a 03 00 54` | b.ge 0x00b9df8c | `CONDITIONAL_JUMP`
<a id="insn-00b9df28"></a> `00b9df28` | `c0 22 43 a9` | ldp x0,x8,[x22, #0x30] | `FALL_THROUGH`
<a id="insn-00b9df2c"></a> `00b9df2c` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-00b9df30"></a> `00b9df30` | `42 01 00 54` | b.cs 0x00b9df58 | `CONDITIONAL_JUMP`
<a id="insn-00b9df34"></a> `00b9df34` | `08 01 00 cb` | sub x8,x8,x0 | `FALL_THROUGH`
<a id="insn-00b9df38"></a> `00b9df38` | `69 02 15 cb` | sub x9,x19,x21 | `FALL_THROUGH`
<a id="insn-00b9df3c"></a> `00b9df3c` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00b9df40"></a> `00b9df40` | `37 b1 88 9a` | csel x23,x9,x8,lt | `FALL_THROUGH`
<a id="insn-00b9df44"></a> `00b9df44` | `57 fe ff b4` | cbz x23,0x00b9df0c | `CONDITIONAL_JUMP`
<a id="insn-00b9df48"></a> `00b9df48` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00b9df4c"></a> `00b9df4c` | `e2 03 17 aa` | mov x2,x23 | `FALL_THROUGH`
<a id="insn-00b9df50"></a> `00b9df50` | `40 fb 02 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00b9df54"></a> `00b9df54` | `ee ff ff 17` | b 0x00b9df0c | `UNCONDITIONAL_JUMP`
<a id="insn-00b9df58"></a> `00b9df58` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00b9df5c"></a> `00b9df5c` | `81 02 40 39` | ldrb w1,[x20] | `FALL_THROUGH`
<a id="insn-00b9df60"></a> `00b9df60` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00b9df64"></a> `00b9df64` | `08 35 40 f9` | ldr x8,[x8, #0x68] | `FALL_THROUGH`
<a id="insn-00b9df68"></a> `00b9df68` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b9df6c"></a> `00b9df6c` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00b9df70"></a> `00b9df70` | `e0 00 00 54` | b.eq 0x00b9df8c | `CONDITIONAL_JUMP`
<a id="insn-00b9df74"></a> `00b9df74` | `94 06 00 91` | add x20,x20,#0x1 | `FALL_THROUGH`
<a id="insn-00b9df78"></a> `00b9df78` | `b5 06 00 91` | add x21,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00b9df7c"></a> `00b9df7c` | `bf 02 13 eb` | cmp x21,x19 | `FALL_THROUGH`
<a id="insn-00b9df80"></a> `00b9df80` | `4b fd ff 54` | b.lt 0x00b9df28 | `CONDITIONAL_JUMP`
<a id="insn-00b9df84"></a> `00b9df84` | `02 00 00 14` | b 0x00b9df8c | `UNCONDITIONAL_JUMP`
<a id="insn-00b9df88"></a> `00b9df88` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-00b9df8c"></a> `00b9df8c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00b9df90"></a> `00b9df90` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b9df94"></a> `00b9df94` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b9df98"></a> `00b9df98` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b9df9c"></a> `00b9df9c` | `f7 07 44 f8` | ldr x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00b9dfa0"></a> `00b9dfa0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b9dedc`](#insn-00b9dedc) 範囲 `[['00b9dedc', '00b9def7']]`
  - `CONDITIONAL_JUMP` [`00b9def4`](#insn-00b9def4) → [`00b9df88`](#insn-00b9df88)
  - `FALL_THROUGH` [`00b9def4`](#insn-00b9def4) → [`00b9def8`](#insn-00b9def8)
- ブロック [`00b9def8`](#insn-00b9def8) 範囲 `[['00b9def8', '00b9df0b']]`
  - `UNCONDITIONAL_JUMP` [`00b9df08`](#insn-00b9df08) → [`00b9df28`](#insn-00b9df28)
- ブロック [`00b9df0c`](#insn-00b9df0c) 範囲 `[['00b9df0c', '00b9df27']]`
  - `CONDITIONAL_JUMP` [`00b9df24`](#insn-00b9df24) → [`00b9df8c`](#insn-00b9df8c)
  - `FALL_THROUGH` [`00b9df24`](#insn-00b9df24) → [`00b9df28`](#insn-00b9df28)
- ブロック [`00b9df28`](#insn-00b9df28) 範囲 `[['00b9df28', '00b9df33']]`
  - `CONDITIONAL_JUMP` [`00b9df30`](#insn-00b9df30) → [`00b9df58`](#insn-00b9df58)
  - `FALL_THROUGH` [`00b9df30`](#insn-00b9df30) → [`00b9df34`](#insn-00b9df34)
- ブロック [`00b9df34`](#insn-00b9df34) 範囲 `[['00b9df34', '00b9df47']]`
  - `CONDITIONAL_JUMP` [`00b9df44`](#insn-00b9df44) → [`00b9df0c`](#insn-00b9df0c)
  - `FALL_THROUGH` [`00b9df44`](#insn-00b9df44) → [`00b9df48`](#insn-00b9df48)
- ブロック [`00b9df48`](#insn-00b9df48) 範囲 `[['00b9df48', '00b9df57']]`
  - `UNCONDITIONAL_JUMP` [`00b9df54`](#insn-00b9df54) → [`00b9df0c`](#insn-00b9df0c)
- ブロック [`00b9df58`](#insn-00b9df58) 範囲 `[['00b9df58', '00b9df73']]`
  - `CONDITIONAL_JUMP` [`00b9df70`](#insn-00b9df70) → [`00b9df8c`](#insn-00b9df8c)
  - `FALL_THROUGH` [`00b9df70`](#insn-00b9df70) → [`00b9df74`](#insn-00b9df74)
- ブロック [`00b9df74`](#insn-00b9df74) 範囲 `[['00b9df74', '00b9df83']]`
  - `CONDITIONAL_JUMP` [`00b9df80`](#insn-00b9df80) → [`00b9df28`](#insn-00b9df28)
  - `FALL_THROUGH` [`00b9df80`](#insn-00b9df80) → [`00b9df84`](#insn-00b9df84)
- ブロック [`00b9df84`](#insn-00b9df84) 範囲 `[['00b9df84', '00b9df87']]`
  - `UNCONDITIONAL_JUMP` [`00b9df84`](#insn-00b9df84) → [`00b9df8c`](#insn-00b9df8c)
- ブロック [`00b9df88`](#insn-00b9df88) 範囲 `[['00b9df88', '00b9df8b']]`
  - `FALL_THROUGH` [`00b9df88`](#insn-00b9df88) → [`00b9df8c`](#insn-00b9df8c)
- ブロック [`00b9df8c`](#insn-00b9df8c) 範囲 `[['00b9df8c', '00b9df97']]`
  - `FALL_THROUGH` [`00b9df94`](#insn-00b9df94) → [`00b9df98`](#insn-00b9df98)
- ブロック [`00b9df98`](#insn-00b9df98) 範囲 `[['00b9df98', '00b9dfa3']]`

## 命令位置別の参照

- [`00b9dedc`](#insn-00b9dedc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dee0`](#insn-00b9dee0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dee4`](#insn-00b9dee4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dee8`](#insn-00b9dee8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9def4`](#insn-00b9def4) → [`00b9df88`](#insn-00b9df88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9df08`](#insn-00b9df08) → [`00b9df28`](#insn-00b9df28) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9df24`](#insn-00b9df24) → [`00b9df8c`](#insn-00b9df8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9df30`](#insn-00b9df30) → [`00b9df58`](#insn-00b9df58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9df44`](#insn-00b9df44) → [`00b9df0c`](#insn-00b9df0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9df50`](#insn-00b9df50) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00b9df54`](#insn-00b9df54) → [`00b9df0c`](#insn-00b9df0c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9df70`](#insn-00b9df70) → [`00b9df8c`](#insn-00b9df8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9df80`](#insn-00b9df80) → [`00b9df28`](#insn-00b9df28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9df84`](#insn-00b9df84) → [`00b9df8c`](#insn-00b9df8c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9df90`](#insn-00b9df90) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9df94`](#insn-00b9df94) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9df98`](#insn-00b9df98) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b9dedc`](#insn-00b9dedc)

~~~json
{
  "source": "00b9dedc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dee0`](#insn-00b9dee0)

~~~json
{
  "source": "00b9dee0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dee4`](#insn-00b9dee4)

~~~json
{
  "source": "00b9dee4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dee8`](#insn-00b9dee8)

~~~json
{
  "source": "00b9dee8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9def4`](#insn-00b9def4)

~~~json
{
  "source": "00b9def4",
  "target": "00b9df88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9df08`](#insn-00b9df08)

~~~json
{
  "source": "00b9df08",
  "target": "00b9df28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9df24`](#insn-00b9df24)

~~~json
{
  "source": "00b9df24",
  "target": "00b9df8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9df30`](#insn-00b9df30)

~~~json
{
  "source": "00b9df30",
  "target": "00b9df58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9df44`](#insn-00b9df44)

~~~json
{
  "source": "00b9df44",
  "target": "00b9df0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9df50`](#insn-00b9df50)

~~~json
{
  "source": "00b9df50",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b9df54`](#insn-00b9df54)

~~~json
{
  "source": "00b9df54",
  "target": "00b9df0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9df70`](#insn-00b9df70)

~~~json
{
  "source": "00b9df70",
  "target": "00b9df8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9df80`](#insn-00b9df80)

~~~json
{
  "source": "00b9df80",
  "target": "00b9df28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9df84`](#insn-00b9df84)

~~~json
{
  "source": "00b9df84",
  "target": "00b9df8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9df90`](#insn-00b9df90)

~~~json
{
  "source": "00b9df90",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9df94`](#insn-00b9df94)

~~~json
{
  "source": "00b9df94",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9df98`](#insn-00b9df98)

~~~json
{
  "source": "00b9df98",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00bccf5c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bc9620`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9620.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0073.md#compare-744682a9877dc57886353dd473aa927f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bccf5c",
  "name": "_ZN8firebase13remote_config8internal20RemoteConfigInternal9GetDoubleEPKcPNS0_9ValueInfoE",
  "size": 256,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d20f2bc34e8a80ba87a2fa8547a83524da5223e29d1b45c8134854680def928b",
  "source_text_sha256": "d20f2bc34e8a80ba87a2fa8547a83524da5223e29d1b45c8134854680def928b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bccf5c",
        "00bcd05b"
      ]
    ],
    "bytes_sha256": "6d34a803b5659f127eeb237f40754a3bb2df394a688ae3273fbaaa9b35c35d3f",
    "instruction_count": 64,
    "instruction_bytes": 256,
    "body_bytes": 256,
    "indirect": 4,
    "unresolved": 4
  }
}
~~~

## 呼び出し元

- [00c624a0](../00c62/00c624a0.md)

## 呼び出し先

- [00bcccb0](../00bcc/00bcccb0.md)
- [00c5f8f0](../00c5f/00c5f8f0.md)
- [00c5fcd0](../00c5f/00c5fcd0.md)
- [00c5fe80](../00c5f/00c5fe80.md)

## 関連文字列（未確認候補）

~~~text
"Remote Config: Failed to retrieve %s value from key %s"
"double"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1206 bytes

~~~c

undefined1  [16]
_ZN8firebase13remote_config8internal20RemoteConfigInternal9GetDoubleEPKcPNS0_9ValueInfoE
          (undefined8 *param_1,undefined8 param_2,long param_3)

{
  bool bVar1;
  char cVar2;
  long *plVar3;
  long lVar4;
  ulong uVar5;
  ulong uVar6;
  undefined1 auVar7 [16];
  
  plVar3 = (long *)_ZNK8firebase3App9GetJNIEnvEv(*param_1);
  lVar4 = FUN_00bcccb0(plVar3,param_1[0x33],param_2,param_3);
  if (lVar4 == 0) {
    uVar6 = 0;
  }
  else {
                    /* catch() { ... } // from try @ 00bccf24 with catch @ 00bccfa0 */
    uVar5 = _ZN7_JNIEnv16CallDoubleMethodEP8_jobjectP10_jmethodIDz(plVar3,lVar4,DAT_011566e8);
    cVar2 = (**(code **)(*plVar3 + 0x720))(plVar3);
    bVar1 = cVar2 == '\0';
    if (!bVar1) {
      (**(code **)(*plVar3 + 0x80))(plVar3);
      (**(code **)(*plVar3 + 0x88))(plVar3);
      _ZN8firebase8LogErrorEPKcz
                ("Remote Config: Failed to retrieve %s value from key %s","double",param_2);
    }
    (**(code **)(*plVar3 + 0xb8))(plVar3,lVar4);
    if (param_3 != 0) {
      *(bool *)(param_3 + 4) = bVar1;
    }
    uVar6 = 0;
    if (bVar1) {
      uVar6 = uVar5;
    }
  }
  auVar7._8_8_ = 0;
  auVar7._0_8_ = uVar6;
  return auVar7;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bccf5c"></a> `00bccf5c` | `e8 0f 1c fc` | str d8,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bccf60"></a> `00bccf60` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bccf64"></a> `00bccf64` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bccf68"></a> `00bccf68` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bccf6c"></a> `00bccf6c` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bccf70"></a> `00bccf70` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bccf74"></a> `00bccf74` | `00 00 40 f9` | ldr x0,[x0] | `FALL_THROUGH`
<a id="insn-00bccf78"></a> `00bccf78` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00bccf7c"></a> `00bccf7c` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-00bccf80"></a> `00bccf80` | `54 4b 02 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bccf84"></a> `00bccf84` | `81 ce 40 f9` | ldr x1,[x20, #0x198] | `FALL_THROUGH`
<a id="insn-00bccf88"></a> `00bccf88` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00bccf8c"></a> `00bccf8c` | `e3 03 13 aa` | mov x3,x19 | `FALL_THROUGH`
<a id="insn-00bccf90"></a> `00bccf90` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bccf94"></a> `00bccf94` | `47 ff ff 97` | bl 0x00bcccb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bccf98"></a> `00bccf98` | `c0 03 00 b4` | cbz x0,0x00bcd010 | `CONDITIONAL_JUMP`
<a id="insn-00bccf9c"></a> `00bccf9c` | `48 2c 00 d0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bccfa0"></a> `00bccfa0` | `02 75 43 f9` | ldr x2,[x8, #0x6e8] | `FALL_THROUGH`
<a id="insn-00bccfa4"></a> `00bccfa4` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bccfa8"></a> `00bccfa8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bccfac"></a> `00bccfac` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bccfb0"></a> `00bccfb0` | `b4 4b 02 94` | bl 0x00c5fe80 | `UNCONDITIONAL_CALL`
<a id="insn-00bccfb4"></a> `00bccfb4` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bccfb8"></a> `00bccfb8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bccfbc"></a> `00bccfbc` | `08 1c a0 4e` | mov v8.16B,v0.16B | `FALL_THROUGH`
<a id="insn-00bccfc0"></a> `00bccfc0` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00bccfc4"></a> `00bccfc4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bccfc8"></a> `00bccfc8` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bccfcc"></a> `00bccfcc` | `60 02 00 54` | b.eq 0x00bcd018 | `CONDITIONAL_JUMP`
<a id="insn-00bccfd0"></a> `00bccfd0` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bccfd4"></a> `00bccfd4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bccfd8"></a> `00bccfd8` | `08 41 40 f9` | ldr x8,[x8, #0x80] | `FALL_THROUGH`
<a id="insn-00bccfdc"></a> `00bccfdc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bccfe0"></a> `00bccfe0` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bccfe4"></a> `00bccfe4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bccfe8"></a> `00bccfe8` | `08 45 40 f9` | ldr x8,[x8, #0x88] | `FALL_THROUGH`
<a id="insn-00bccfec"></a> `00bccfec` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bccff0"></a> `00bccff0` | `a0 b6 ff b0` | adrp x0,0x2a1000 | `FALL_THROUGH`
<a id="insn-00bccff4"></a> `00bccff4` | `01 b7 ff d0` | adrp x1,0x2ae000 | `FALL_THROUGH`
<a id="insn-00bccff8"></a> `00bccff8` | `00 24 25 91` | add x0,x0,#0x949 | `FALL_THROUGH`
<a id="insn-00bccffc"></a> `00bccffc` | `21 40 3c 91` | add x1,x1,#0xf10 | `FALL_THROUGH`
<a id="insn-00bcd000"></a> `00bcd000` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00bcd004"></a> `00bcd004` | `3b 4a 02 94` | bl 0x00c5f8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcd008"></a> `00bcd008` | `36 00 80 52` | mov w22,#0x1 | `FALL_THROUGH`
<a id="insn-00bcd00c"></a> `00bcd00c` | `04 00 00 14` | b 0x00bcd01c | `UNCONDITIONAL_JUMP`
<a id="insn-00bcd010"></a> `00bcd010` | `e0 03 67 9e` | fmov d0,xzr | `FALL_THROUGH`
<a id="insn-00bcd014"></a> `00bcd014` | `0d 00 00 14` | b 0x00bcd048 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcd018"></a> `00bcd018` | `f6 03 1f 2a` | mov w22,wzr | `FALL_THROUGH`
<a id="insn-00bcd01c"></a> `00bcd01c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bcd020"></a> `00bcd020` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcd024"></a> `00bcd024` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bcd028"></a> `00bcd028` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bcd02c"></a> `00bcd02c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcd030"></a> `00bcd030` | `73 00 00 b4` | cbz x19,0x00bcd03c | `CONDITIONAL_JUMP`
<a id="insn-00bcd034"></a> `00bcd034` | `c8 02 00 52` | eor w8,w22,#0x1 | `FALL_THROUGH`
<a id="insn-00bcd038"></a> `00bcd038` | `68 12 00 39` | strb w8,[x19, #0x4] | `FALL_THROUGH`
<a id="insn-00bcd03c"></a> `00bcd03c` | `df 02 00 71` | cmp w22,#0x0 | `FALL_THROUGH`
<a id="insn-00bcd040"></a> `00bcd040` | `e0 03 67 9e` | fmov d0,xzr | `FALL_THROUGH`
<a id="insn-00bcd044"></a> `00bcd044` | `00 1c 68 1e` | fcsel d0,d0,d8,ne | `FALL_THROUGH`
<a id="insn-00bcd048"></a> `00bcd048` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcd04c"></a> `00bcd04c` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcd050"></a> `00bcd050` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcd054"></a> `00bcd054` | `e8 07 44 fc` | ldr d8,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bcd058"></a> `00bcd058` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bccf5c`](#insn-00bccf5c) 範囲 `[['00bccf5c', '00bccf9b']]`
  - `CONDITIONAL_JUMP` [`00bccf98`](#insn-00bccf98) → [`00bcd010`](#insn-00bcd010)
  - `FALL_THROUGH` [`00bccf98`](#insn-00bccf98) → [`00bccf9c`](#insn-00bccf9c)
- ブロック [`00bccf9c`](#insn-00bccf9c) 範囲 `[['00bccf9c', '00bccf9f']]`
  - `FALL_THROUGH` [`00bccf9c`](#insn-00bccf9c) → [`00bccfa0`](#insn-00bccfa0)
- ブロック [`00bccfa0`](#insn-00bccfa0) 範囲 `[['00bccfa0', '00bccfcf']]`
  - `CONDITIONAL_JUMP` [`00bccfcc`](#insn-00bccfcc) → [`00bcd018`](#insn-00bcd018)
  - `FALL_THROUGH` [`00bccfcc`](#insn-00bccfcc) → [`00bccfd0`](#insn-00bccfd0)
- ブロック [`00bccfd0`](#insn-00bccfd0) 範囲 `[['00bccfd0', '00bcd00f']]`
  - `UNCONDITIONAL_JUMP` [`00bcd00c`](#insn-00bcd00c) → [`00bcd01c`](#insn-00bcd01c)
- ブロック [`00bcd010`](#insn-00bcd010) 範囲 `[['00bcd010', '00bcd017']]`
  - `UNCONDITIONAL_JUMP` [`00bcd014`](#insn-00bcd014) → [`00bcd048`](#insn-00bcd048)
- ブロック [`00bcd018`](#insn-00bcd018) 範囲 `[['00bcd018', '00bcd01b']]`
  - `FALL_THROUGH` [`00bcd018`](#insn-00bcd018) → [`00bcd01c`](#insn-00bcd01c)
- ブロック [`00bcd01c`](#insn-00bcd01c) 範囲 `[['00bcd01c', '00bcd033']]`
  - `CONDITIONAL_JUMP` [`00bcd030`](#insn-00bcd030) → [`00bcd03c`](#insn-00bcd03c)
  - `FALL_THROUGH` [`00bcd030`](#insn-00bcd030) → [`00bcd034`](#insn-00bcd034)
- ブロック [`00bcd034`](#insn-00bcd034) 範囲 `[['00bcd034', '00bcd03b']]`
  - `FALL_THROUGH` [`00bcd038`](#insn-00bcd038) → [`00bcd03c`](#insn-00bcd03c)
- ブロック [`00bcd03c`](#insn-00bcd03c) 範囲 `[['00bcd03c', '00bcd047']]`
  - `FALL_THROUGH` [`00bcd044`](#insn-00bcd044) → [`00bcd048`](#insn-00bcd048)
- ブロック [`00bcd048`](#insn-00bcd048) 範囲 `[['00bcd048', '00bcd05b']]`

## 命令位置別の参照

- [`00bccf5c`](#insn-00bccf5c) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccf60`](#insn-00bccf60) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccf64`](#insn-00bccf64) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccf68`](#insn-00bccf68) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccf80`](#insn-00bccf80) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00bccf94`](#insn-00bccf94) → [`00bcccb0`](00bcccb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bcccb0` · 推定シンボル `None` · 推定型 `None`
- [`00bccf98`](#insn-00bccf98) → [`00bcd010`](#insn-00bcd010) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccfa0`](#insn-00bccfa0) → `011566e8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bccfb0`](#insn-00bccfb0) → [`00c5fe80`](../00c5f/00c5fe80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fe80` · 推定シンボル `None` · 推定型 `None`
- [`00bccfcc`](#insn-00bccfcc) → [`00bcd018`](#insn-00bcd018) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccff8`](#insn-00bccff8) → `002a1949`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bccffc`](#insn-00bccffc) → `002aef10`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcd004`](#insn-00bcd004) → [`00c5f8f0`](../00c5f/00c5f8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bcd00c`](#insn-00bcd00c) → [`00bcd01c`](#insn-00bcd01c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd014`](#insn-00bcd014) → [`00bcd048`](#insn-00bcd048) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd030`](#insn-00bcd030) → [`00bcd03c`](#insn-00bcd03c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd048`](#insn-00bcd048) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd04c`](#insn-00bcd04c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd050`](#insn-00bcd050) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bccf5c`](#insn-00bccf5c)

~~~json
{
  "source": "00bccf5c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccf60`](#insn-00bccf60)

~~~json
{
  "source": "00bccf60",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccf64`](#insn-00bccf64)

~~~json
{
  "source": "00bccf64",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccf68`](#insn-00bccf68)

~~~json
{
  "source": "00bccf68",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccf80`](#insn-00bccf80)

~~~json
{
  "source": "00bccf80",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccf94`](#insn-00bccf94)

~~~json
{
  "source": "00bccf94",
  "target": "00bcccb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccf98`](#insn-00bccf98)

~~~json
{
  "source": "00bccf98",
  "target": "00bcd010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccfa0`](#insn-00bccfa0)

~~~json
{
  "source": "00bccfa0",
  "target": "011566e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011566e8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bccfb0`](#insn-00bccfb0)

~~~json
{
  "source": "00bccfb0",
  "target": "00c5fe80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccfcc`](#insn-00bccfcc)

~~~json
{
  "source": "00bccfcc",
  "target": "00bcd018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccff8`](#insn-00bccff8)

~~~json
{
  "source": "00bccff8",
  "target": "002a1949",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a1949",
  "offset": 0,
  "size": 55,
  "datatype": "string",
  "bytes": "52656d6f746520436f6e6669673a204661696c656420746f2072657472696576",
  "capture_start": "002a1949",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bccffc`](#insn-00bccffc)

~~~json
{
  "source": "00bccffc",
  "target": "002aef10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002aef10",
  "offset": 0,
  "size": 7,
  "datatype": "string",
  "bytes": "646f75626c6500",
  "capture_start": "002aef10",
  "capture_bytes": 7,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bcd004`](#insn-00bcd004)

~~~json
{
  "source": "00bcd004",
  "target": "00c5f8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcd00c`](#insn-00bcd00c)

~~~json
{
  "source": "00bcd00c",
  "target": "00bcd01c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd014`](#insn-00bcd014)

~~~json
{
  "source": "00bcd014",
  "target": "00bcd048",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd030`](#insn-00bcd030)

~~~json
{
  "source": "00bcd030",
  "target": "00bcd03c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd048`](#insn-00bcd048)

~~~json
{
  "source": "00bcd048",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd04c`](#insn-00bcd04c)

~~~json
{
  "source": "00bcd04c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd050`](#insn-00bcd050)

~~~json
{
  "source": "00bcd050",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

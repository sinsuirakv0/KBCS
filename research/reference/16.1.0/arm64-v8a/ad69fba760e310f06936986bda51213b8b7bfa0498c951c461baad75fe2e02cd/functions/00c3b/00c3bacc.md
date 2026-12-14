# 00c3bacc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c38190`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38190.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0028.md#compare-818ecbf39bdaaa7f41d2cbbca9e47912)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c3bacc",
  "name": "FUN_00c3bacc",
  "size": 556,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "41c9a40e16969b146cce4a9f42750149728456f57e1aecf9aace5ea58f6b66ed",
  "source_text_sha256": "41c9a40e16969b146cce4a9f42750149728456f57e1aecf9aace5ea58f6b66ed",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c3bacc",
        "00c3bcf7"
      ]
    ],
    "bytes_sha256": "e03af36387ffb2b49db745e902dc855a25e9767a81853d59aab83f9bc492bdee",
    "instruction_count": 139,
    "instruction_bytes": 556,
    "body_bytes": 556,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c39d84](../00c39/00c39d84.md)
- [00c39db4](../00c39/00c39db4.md)

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c61e20](../00c61/00c61e20.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3517 bytes

~~~c

/* WARNING: Type propagation algorithm not settling */

void FUN_00c3bacc(undefined8 *param_1)

{
  byte bVar1;
  long lVar2;
  
  if ((*(byte *)(param_1 + 0x82) & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 0x7f);
  }
  else {
    _ZdlPv((void *)param_1[0x84]);
    bVar1 = *(byte *)(param_1 + 0x7f);
  }
  if ((bVar1 & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 0x7c);
  }
  else {
    _ZdlPv((void *)param_1[0x81]);
    bVar1 = *(byte *)(param_1 + 0x7c);
  }
  if ((bVar1 & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 0x79);
  }
  else {
    _ZdlPv((void *)param_1[0x7e]);
    bVar1 = *(byte *)(param_1 + 0x79);
  }
  if ((bVar1 & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 0x76);
  }
  else {
    _ZdlPv((void *)param_1[0x7b]);
    bVar1 = *(byte *)(param_1 + 0x76);
  }
  if ((bVar1 & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 0x73);
  }
  else {
    _ZdlPv((void *)param_1[0x78]);
                    /* try { // try from 00c3bc18 to 00d3bc9f has its CatchHandler @ 00c3bdc0 */
    bVar1 = *(byte *)(param_1 + 0x73);
  }
  if ((bVar1 & 1) != 0) {
    _ZdlPv((void *)param_1[0x75]);
  }
  lVar2 = 0x240;
  do {
    if ((*(byte *)((long)param_1 + lVar2 + 0x140) & 1) != 0) {
      _ZdlPv(*(void **)((long)param_1 + lVar2 + 0x150));
    }
    lVar2 = lVar2 + -0x18;
  } while (lVar2 != 0);
  if ((*(byte *)(param_1 + 0x28) & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 0x25);
  }
  else {
    _ZdlPv((void *)param_1[0x2a]);
    bVar1 = *(byte *)(param_1 + 0x25);
  }
  if ((bVar1 & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 0x22);
  }
  else {
    _ZdlPv((void *)param_1[0x27]);
    bVar1 = *(byte *)(param_1 + 0x22);
  }
  if ((bVar1 & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 0x1f);
  }
  else {
    _ZdlPv((void *)param_1[0x24]);
    bVar1 = *(byte *)(param_1 + 0x1f);
  }
  if ((bVar1 & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 0x1c);
  }
  else {
    _ZdlPv((void *)param_1[0x21]);
    bVar1 = *(byte *)(param_1 + 0x1c);
  }
  if ((bVar1 & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 0x19);
  }
  else {
    _ZdlPv((void *)param_1[0x1e]);
    bVar1 = *(byte *)(param_1 + 0x19);
  }
  if ((bVar1 & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 0x16);
  }
  else {
    _ZdlPv((void *)param_1[0x1b]);
    bVar1 = *(byte *)(param_1 + 0x16);
  }
  if ((bVar1 & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 0x13);
  }
  else {
    _ZdlPv((void *)param_1[0x18]);
    bVar1 = *(byte *)(param_1 + 0x13);
  }
  if ((bVar1 & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 0x10);
  }
  else {
    _ZdlPv((void *)param_1[0x15]);
    bVar1 = *(byte *)(param_1 + 0x10);
  }
                    /* try { // try from 00c3bca0 to 00d3be8f has its CatchHandler @ 00c3bac4 */
  if ((bVar1 & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 0xd);
  }
  else {
    _ZdlPv((void *)param_1[0x12]);
    bVar1 = *(byte *)(param_1 + 0xd);
  }
  if ((bVar1 & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 10);
  }
  else {
    _ZdlPv((void *)param_1[0xf]);
    bVar1 = *(byte *)(param_1 + 10);
  }
  if ((bVar1 & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 7);
  }
  else {
    _ZdlPv((void *)param_1[0xc]);
    bVar1 = *(byte *)(param_1 + 7);
  }
  if ((bVar1 & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 4);
  }
  else {
    _ZdlPv((void *)param_1[9]);
    bVar1 = *(byte *)(param_1 + 4);
  }
  if ((bVar1 & 1) == 0) {
    bVar1 = *(byte *)(param_1 + 1);
  }
  else {
    _ZdlPv((void *)param_1[6]);
    bVar1 = *(byte *)(param_1 + 1);
  }
  if ((bVar1 & 1) != 0) {
    _ZdlPv((void *)param_1[3]);
  }
  freelocale((__locale_t)*param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c3bacc"></a> `00c3bacc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c3bad0"></a> `00c3bad0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00c3bad4"></a> `00c3bad4` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c3bad8"></a> `00c3bad8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00c3badc"></a> `00c3badc` | `08 40 50 39` | ldrb w8,[x0, #0x410] | `FALL_THROUGH`
<a id="insn-00c3bae0"></a> `00c3bae0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00c3bae4"></a> `00c3bae4` | `68 07 00 37` | tbnz w8,#0x0,0x00c3bbd0 | `CONDITIONAL_JUMP`
<a id="insn-00c3bae8"></a> `00c3bae8` | `68 e2 4f 39` | ldrb w8,[x19, #0x3f8] | `FALL_THROUGH`
<a id="insn-00c3baec"></a> `00c3baec` | `a8 07 00 37` | tbnz w8,#0x0,0x00c3bbe0 | `CONDITIONAL_JUMP`
<a id="insn-00c3baf0"></a> `00c3baf0` | `68 82 4f 39` | ldrb w8,[x19, #0x3e0] | `FALL_THROUGH`
<a id="insn-00c3baf4"></a> `00c3baf4` | `e8 07 00 37` | tbnz w8,#0x0,0x00c3bbf0 | `CONDITIONAL_JUMP`
<a id="insn-00c3baf8"></a> `00c3baf8` | `68 22 4f 39` | ldrb w8,[x19, #0x3c8] | `FALL_THROUGH`
<a id="insn-00c3bafc"></a> `00c3bafc` | `28 08 00 37` | tbnz w8,#0x0,0x00c3bc00 | `CONDITIONAL_JUMP`
<a id="insn-00c3bb00"></a> `00c3bb00` | `68 c2 4e 39` | ldrb w8,[x19, #0x3b0] | `FALL_THROUGH`
<a id="insn-00c3bb04"></a> `00c3bb04` | `68 08 00 37` | tbnz w8,#0x0,0x00c3bc10 | `CONDITIONAL_JUMP`
<a id="insn-00c3bb08"></a> `00c3bb08` | `68 62 4e 39` | ldrb w8,[x19, #0x398] | `FALL_THROUGH`
<a id="insn-00c3bb0c"></a> `00c3bb0c` | `68 00 00 36` | tbz w8,#0x0,0x00c3bb18 | `CONDITIONAL_JUMP`
<a id="insn-00c3bb10"></a> `00c3bb10` | `60 d6 41 f9` | ldr x0,[x19, #0x3a8] | `FALL_THROUGH`
<a id="insn-00c3bb14"></a> `00c3bb14` | `fb 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bb18"></a> `00c3bb18` | `14 48 80 52` | mov w20,#0x240 | `FALL_THROUGH`
<a id="insn-00c3bb1c"></a> `00c3bb1c` | `03 00 00 14` | b 0x00c3bb28 | `UNCONDITIONAL_JUMP`
<a id="insn-00c3bb20"></a> `00c3bb20` | `94 62 00 f1` | subs x20,x20,#0x18 | `FALL_THROUGH`
<a id="insn-00c3bb24"></a> `00c3bb24` | `e0 00 00 54` | b.eq 0x00c3bb40 | `CONDITIONAL_JUMP`
<a id="insn-00c3bb28"></a> `00c3bb28` | `68 02 14 8b` | add x8,x19,x20 | `FALL_THROUGH`
<a id="insn-00c3bb2c"></a> `00c3bb2c` | `09 01 45 39` | ldrb w9,[x8, #0x140] | `FALL_THROUGH`
<a id="insn-00c3bb30"></a> `00c3bb30` | `89 ff 07 36` | tbz w9,#0x0,0x00c3bb20 | `CONDITIONAL_JUMP`
<a id="insn-00c3bb34"></a> `00c3bb34` | `00 a9 40 f9` | ldr x0,[x8, #0x150] | `FALL_THROUGH`
<a id="insn-00c3bb38"></a> `00c3bb38` | `f2 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bb3c"></a> `00c3bb3c` | `f9 ff ff 17` | b 0x00c3bb20 | `UNCONDITIONAL_JUMP`
<a id="insn-00c3bb40"></a> `00c3bb40` | `68 02 45 39` | ldrb w8,[x19, #0x140] | `FALL_THROUGH`
<a id="insn-00c3bb44"></a> `00c3bb44` | `08 07 00 37` | tbnz w8,#0x0,0x00c3bc24 | `CONDITIONAL_JUMP`
<a id="insn-00c3bb48"></a> `00c3bb48` | `68 a2 44 39` | ldrb w8,[x19, #0x128] | `FALL_THROUGH`
<a id="insn-00c3bb4c"></a> `00c3bb4c` | `48 07 00 37` | tbnz w8,#0x0,0x00c3bc34 | `CONDITIONAL_JUMP`
<a id="insn-00c3bb50"></a> `00c3bb50` | `68 42 44 39` | ldrb w8,[x19, #0x110] | `FALL_THROUGH`
<a id="insn-00c3bb54"></a> `00c3bb54` | `88 07 00 37` | tbnz w8,#0x0,0x00c3bc44 | `CONDITIONAL_JUMP`
<a id="insn-00c3bb58"></a> `00c3bb58` | `68 e2 43 39` | ldrb w8,[x19, #0xf8] | `FALL_THROUGH`
<a id="insn-00c3bb5c"></a> `00c3bb5c` | `c8 07 00 37` | tbnz w8,#0x0,0x00c3bc54 | `CONDITIONAL_JUMP`
<a id="insn-00c3bb60"></a> `00c3bb60` | `68 82 43 39` | ldrb w8,[x19, #0xe0] | `FALL_THROUGH`
<a id="insn-00c3bb64"></a> `00c3bb64` | `08 08 00 37` | tbnz w8,#0x0,0x00c3bc64 | `CONDITIONAL_JUMP`
<a id="insn-00c3bb68"></a> `00c3bb68` | `68 22 43 39` | ldrb w8,[x19, #0xc8] | `FALL_THROUGH`
<a id="insn-00c3bb6c"></a> `00c3bb6c` | `48 08 00 37` | tbnz w8,#0x0,0x00c3bc74 | `CONDITIONAL_JUMP`
<a id="insn-00c3bb70"></a> `00c3bb70` | `68 c2 42 39` | ldrb w8,[x19, #0xb0] | `FALL_THROUGH`
<a id="insn-00c3bb74"></a> `00c3bb74` | `88 08 00 37` | tbnz w8,#0x0,0x00c3bc84 | `CONDITIONAL_JUMP`
<a id="insn-00c3bb78"></a> `00c3bb78` | `68 62 42 39` | ldrb w8,[x19, #0x98] | `FALL_THROUGH`
<a id="insn-00c3bb7c"></a> `00c3bb7c` | `c8 08 00 37` | tbnz w8,#0x0,0x00c3bc94 | `CONDITIONAL_JUMP`
<a id="insn-00c3bb80"></a> `00c3bb80` | `68 02 42 39` | ldrb w8,[x19, #0x80] | `FALL_THROUGH`
<a id="insn-00c3bb84"></a> `00c3bb84` | `08 09 00 37` | tbnz w8,#0x0,0x00c3bca4 | `CONDITIONAL_JUMP`
<a id="insn-00c3bb88"></a> `00c3bb88` | `68 a2 41 39` | ldrb w8,[x19, #0x68] | `FALL_THROUGH`
<a id="insn-00c3bb8c"></a> `00c3bb8c` | `48 09 00 37` | tbnz w8,#0x0,0x00c3bcb4 | `CONDITIONAL_JUMP`
<a id="insn-00c3bb90"></a> `00c3bb90` | `68 42 41 39` | ldrb w8,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-00c3bb94"></a> `00c3bb94` | `88 09 00 37` | tbnz w8,#0x0,0x00c3bcc4 | `CONDITIONAL_JUMP`
<a id="insn-00c3bb98"></a> `00c3bb98` | `68 e2 40 39` | ldrb w8,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00c3bb9c"></a> `00c3bb9c` | `c8 09 00 37` | tbnz w8,#0x0,0x00c3bcd4 | `CONDITIONAL_JUMP`
<a id="insn-00c3bba0"></a> `00c3bba0` | `68 82 40 39` | ldrb w8,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00c3bba4"></a> `00c3bba4` | `08 0a 00 37` | tbnz w8,#0x0,0x00c3bce4 | `CONDITIONAL_JUMP`
<a id="insn-00c3bba8"></a> `00c3bba8` | `68 22 40 39` | ldrb w8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c3bbac"></a> `00c3bbac` | `68 00 00 36` | tbz w8,#0x0,0x00c3bbb8 | `CONDITIONAL_JUMP`
<a id="insn-00c3bbb0"></a> `00c3bbb0` | `60 0e 40 f9` | ldr x0,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00c3bbb4"></a> `00c3bbb4` | `d3 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bbb8"></a> `00c3bbb8` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-00c3bbbc"></a> `00c3bbbc` | `99 98 00 94` | bl 0x00c61e20 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bbc0"></a> `00c3bbc0` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c3bbc4"></a> `00c3bbc4` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00c3bbc8"></a> `00c3bbc8` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c3bbcc"></a> `00c3bbcc` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00c3bbd0"></a> `00c3bbd0` | `60 12 42 f9` | ldr x0,[x19, #0x420] | `FALL_THROUGH`
<a id="insn-00c3bbd4"></a> `00c3bbd4` | `cb 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bbd8"></a> `00c3bbd8` | `68 e2 4f 39` | ldrb w8,[x19, #0x3f8] | `FALL_THROUGH`
<a id="insn-00c3bbdc"></a> `00c3bbdc` | `a8 f8 07 36` | tbz w8,#0x0,0x00c3baf0 | `CONDITIONAL_JUMP`
<a id="insn-00c3bbe0"></a> `00c3bbe0` | `60 06 42 f9` | ldr x0,[x19, #0x408] | `FALL_THROUGH`
<a id="insn-00c3bbe4"></a> `00c3bbe4` | `c7 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bbe8"></a> `00c3bbe8` | `68 82 4f 39` | ldrb w8,[x19, #0x3e0] | `FALL_THROUGH`
<a id="insn-00c3bbec"></a> `00c3bbec` | `68 f8 07 36` | tbz w8,#0x0,0x00c3baf8 | `CONDITIONAL_JUMP`
<a id="insn-00c3bbf0"></a> `00c3bbf0` | `60 fa 41 f9` | ldr x0,[x19, #0x3f0] | `FALL_THROUGH`
<a id="insn-00c3bbf4"></a> `00c3bbf4` | `c3 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bbf8"></a> `00c3bbf8` | `68 22 4f 39` | ldrb w8,[x19, #0x3c8] | `FALL_THROUGH`
<a id="insn-00c3bbfc"></a> `00c3bbfc` | `28 f8 07 36` | tbz w8,#0x0,0x00c3bb00 | `CONDITIONAL_JUMP`
<a id="insn-00c3bc00"></a> `00c3bc00` | `60 ee 41 f9` | ldr x0,[x19, #0x3d8] | `FALL_THROUGH`
<a id="insn-00c3bc04"></a> `00c3bc04` | `bf 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bc08"></a> `00c3bc08` | `68 c2 4e 39` | ldrb w8,[x19, #0x3b0] | `FALL_THROUGH`
<a id="insn-00c3bc0c"></a> `00c3bc0c` | `e8 f7 07 36` | tbz w8,#0x0,0x00c3bb08 | `CONDITIONAL_JUMP`
<a id="insn-00c3bc10"></a> `00c3bc10` | `60 e2 41 f9` | ldr x0,[x19, #0x3c0] | `FALL_THROUGH`
<a id="insn-00c3bc14"></a> `00c3bc14` | `bb 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bc18"></a> `00c3bc18` | `68 62 4e 39` | ldrb w8,[x19, #0x398] | `FALL_THROUGH`
<a id="insn-00c3bc1c"></a> `00c3bc1c` | `a8 f7 07 37` | tbnz w8,#0x0,0x00c3bb10 | `CONDITIONAL_JUMP`
<a id="insn-00c3bc20"></a> `00c3bc20` | `be ff ff 17` | b 0x00c3bb18 | `UNCONDITIONAL_JUMP`
<a id="insn-00c3bc24"></a> `00c3bc24` | `60 aa 40 f9` | ldr x0,[x19, #0x150] | `FALL_THROUGH`
<a id="insn-00c3bc28"></a> `00c3bc28` | `b6 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bc2c"></a> `00c3bc2c` | `68 a2 44 39` | ldrb w8,[x19, #0x128] | `FALL_THROUGH`
<a id="insn-00c3bc30"></a> `00c3bc30` | `08 f9 07 36` | tbz w8,#0x0,0x00c3bb50 | `CONDITIONAL_JUMP`
<a id="insn-00c3bc34"></a> `00c3bc34` | `60 9e 40 f9` | ldr x0,[x19, #0x138] | `FALL_THROUGH`
<a id="insn-00c3bc38"></a> `00c3bc38` | `b2 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bc3c"></a> `00c3bc3c` | `68 42 44 39` | ldrb w8,[x19, #0x110] | `FALL_THROUGH`
<a id="insn-00c3bc40"></a> `00c3bc40` | `c8 f8 07 36` | tbz w8,#0x0,0x00c3bb58 | `CONDITIONAL_JUMP`
<a id="insn-00c3bc44"></a> `00c3bc44` | `60 92 40 f9` | ldr x0,[x19, #0x120] | `FALL_THROUGH`
<a id="insn-00c3bc48"></a> `00c3bc48` | `ae 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bc4c"></a> `00c3bc4c` | `68 e2 43 39` | ldrb w8,[x19, #0xf8] | `FALL_THROUGH`
<a id="insn-00c3bc50"></a> `00c3bc50` | `88 f8 07 36` | tbz w8,#0x0,0x00c3bb60 | `CONDITIONAL_JUMP`
<a id="insn-00c3bc54"></a> `00c3bc54` | `60 86 40 f9` | ldr x0,[x19, #0x108] | `FALL_THROUGH`
<a id="insn-00c3bc58"></a> `00c3bc58` | `aa 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bc5c"></a> `00c3bc5c` | `68 82 43 39` | ldrb w8,[x19, #0xe0] | `FALL_THROUGH`
<a id="insn-00c3bc60"></a> `00c3bc60` | `48 f8 07 36` | tbz w8,#0x0,0x00c3bb68 | `CONDITIONAL_JUMP`
<a id="insn-00c3bc64"></a> `00c3bc64` | `60 7a 40 f9` | ldr x0,[x19, #0xf0] | `FALL_THROUGH`
<a id="insn-00c3bc68"></a> `00c3bc68` | `a6 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bc6c"></a> `00c3bc6c` | `68 22 43 39` | ldrb w8,[x19, #0xc8] | `FALL_THROUGH`
<a id="insn-00c3bc70"></a> `00c3bc70` | `08 f8 07 36` | tbz w8,#0x0,0x00c3bb70 | `CONDITIONAL_JUMP`
<a id="insn-00c3bc74"></a> `00c3bc74` | `60 6e 40 f9` | ldr x0,[x19, #0xd8] | `FALL_THROUGH`
<a id="insn-00c3bc78"></a> `00c3bc78` | `a2 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bc7c"></a> `00c3bc7c` | `68 c2 42 39` | ldrb w8,[x19, #0xb0] | `FALL_THROUGH`
<a id="insn-00c3bc80"></a> `00c3bc80` | `c8 f7 07 36` | tbz w8,#0x0,0x00c3bb78 | `CONDITIONAL_JUMP`
<a id="insn-00c3bc84"></a> `00c3bc84` | `60 62 40 f9` | ldr x0,[x19, #0xc0] | `FALL_THROUGH`
<a id="insn-00c3bc88"></a> `00c3bc88` | `9e 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bc8c"></a> `00c3bc8c` | `68 62 42 39` | ldrb w8,[x19, #0x98] | `FALL_THROUGH`
<a id="insn-00c3bc90"></a> `00c3bc90` | `88 f7 07 36` | tbz w8,#0x0,0x00c3bb80 | `CONDITIONAL_JUMP`
<a id="insn-00c3bc94"></a> `00c3bc94` | `60 56 40 f9` | ldr x0,[x19, #0xa8] | `FALL_THROUGH`
<a id="insn-00c3bc98"></a> `00c3bc98` | `9a 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bc9c"></a> `00c3bc9c` | `68 02 42 39` | ldrb w8,[x19, #0x80] | `FALL_THROUGH`
<a id="insn-00c3bca0"></a> `00c3bca0` | `48 f7 07 36` | tbz w8,#0x0,0x00c3bb88 | `CONDITIONAL_JUMP`
<a id="insn-00c3bca4"></a> `00c3bca4` | `60 4a 40 f9` | ldr x0,[x19, #0x90] | `FALL_THROUGH`
<a id="insn-00c3bca8"></a> `00c3bca8` | `96 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bcac"></a> `00c3bcac` | `68 a2 41 39` | ldrb w8,[x19, #0x68] | `FALL_THROUGH`
<a id="insn-00c3bcb0"></a> `00c3bcb0` | `08 f7 07 36` | tbz w8,#0x0,0x00c3bb90 | `CONDITIONAL_JUMP`
<a id="insn-00c3bcb4"></a> `00c3bcb4` | `60 3e 40 f9` | ldr x0,[x19, #0x78] | `FALL_THROUGH`
<a id="insn-00c3bcb8"></a> `00c3bcb8` | `92 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bcbc"></a> `00c3bcbc` | `68 42 41 39` | ldrb w8,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-00c3bcc0"></a> `00c3bcc0` | `c8 f6 07 36` | tbz w8,#0x0,0x00c3bb98 | `CONDITIONAL_JUMP`
<a id="insn-00c3bcc4"></a> `00c3bcc4` | `60 32 40 f9` | ldr x0,[x19, #0x60] | `FALL_THROUGH`
<a id="insn-00c3bcc8"></a> `00c3bcc8` | `8e 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bccc"></a> `00c3bccc` | `68 e2 40 39` | ldrb w8,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00c3bcd0"></a> `00c3bcd0` | `88 f6 07 36` | tbz w8,#0x0,0x00c3bba0 | `CONDITIONAL_JUMP`
<a id="insn-00c3bcd4"></a> `00c3bcd4` | `60 26 40 f9` | ldr x0,[x19, #0x48] | `FALL_THROUGH`
<a id="insn-00c3bcd8"></a> `00c3bcd8` | `8a 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bcdc"></a> `00c3bcdc` | `68 82 40 39` | ldrb w8,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00c3bce0"></a> `00c3bce0` | `48 f6 07 36` | tbz w8,#0x0,0x00c3bba8 | `CONDITIONAL_JUMP`
<a id="insn-00c3bce4"></a> `00c3bce4` | `60 1a 40 f9` | ldr x0,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00c3bce8"></a> `00c3bce8` | `86 83 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bcec"></a> `00c3bcec` | `68 22 40 39` | ldrb w8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c3bcf0"></a> `00c3bcf0` | `08 f6 07 37` | tbnz w8,#0x0,0x00c3bbb0 | `CONDITIONAL_JUMP`
<a id="insn-00c3bcf4"></a> `00c3bcf4` | `b1 ff ff 17` | b 0x00c3bbb8 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00c3bacc`](#insn-00c3bacc) 範囲 `[['00c3bacc', '00c3bae7']]`
  - `CONDITIONAL_JUMP` [`00c3bae4`](#insn-00c3bae4) → [`00c3bbd0`](#insn-00c3bbd0)
  - `FALL_THROUGH` [`00c3bae4`](#insn-00c3bae4) → [`00c3bae8`](#insn-00c3bae8)
- ブロック [`00c3bae8`](#insn-00c3bae8) 範囲 `[['00c3bae8', '00c3baef']]`
  - `CONDITIONAL_JUMP` [`00c3baec`](#insn-00c3baec) → [`00c3bbe0`](#insn-00c3bbe0)
  - `FALL_THROUGH` [`00c3baec`](#insn-00c3baec) → [`00c3baf0`](#insn-00c3baf0)
- ブロック [`00c3baf0`](#insn-00c3baf0) 範囲 `[['00c3baf0', '00c3baf7']]`
  - `CONDITIONAL_JUMP` [`00c3baf4`](#insn-00c3baf4) → [`00c3bbf0`](#insn-00c3bbf0)
  - `FALL_THROUGH` [`00c3baf4`](#insn-00c3baf4) → [`00c3baf8`](#insn-00c3baf8)
- ブロック [`00c3baf8`](#insn-00c3baf8) 範囲 `[['00c3baf8', '00c3baff']]`
  - `CONDITIONAL_JUMP` [`00c3bafc`](#insn-00c3bafc) → [`00c3bc00`](#insn-00c3bc00)
  - `FALL_THROUGH` [`00c3bafc`](#insn-00c3bafc) → [`00c3bb00`](#insn-00c3bb00)
- ブロック [`00c3bb00`](#insn-00c3bb00) 範囲 `[['00c3bb00', '00c3bb07']]`
  - `CONDITIONAL_JUMP` [`00c3bb04`](#insn-00c3bb04) → [`00c3bc10`](#insn-00c3bc10)
  - `FALL_THROUGH` [`00c3bb04`](#insn-00c3bb04) → [`00c3bb08`](#insn-00c3bb08)
- ブロック [`00c3bb08`](#insn-00c3bb08) 範囲 `[['00c3bb08', '00c3bb0f']]`
  - `CONDITIONAL_JUMP` [`00c3bb0c`](#insn-00c3bb0c) → [`00c3bb18`](#insn-00c3bb18)
  - `FALL_THROUGH` [`00c3bb0c`](#insn-00c3bb0c) → [`00c3bb10`](#insn-00c3bb10)
- ブロック [`00c3bb10`](#insn-00c3bb10) 範囲 `[['00c3bb10', '00c3bb17']]`
  - `FALL_THROUGH` [`00c3bb14`](#insn-00c3bb14) → [`00c3bb18`](#insn-00c3bb18)
- ブロック [`00c3bb18`](#insn-00c3bb18) 範囲 `[['00c3bb18', '00c3bb1f']]`
  - `UNCONDITIONAL_JUMP` [`00c3bb1c`](#insn-00c3bb1c) → [`00c3bb28`](#insn-00c3bb28)
- ブロック [`00c3bb20`](#insn-00c3bb20) 範囲 `[['00c3bb20', '00c3bb27']]`
  - `CONDITIONAL_JUMP` [`00c3bb24`](#insn-00c3bb24) → [`00c3bb40`](#insn-00c3bb40)
  - `FALL_THROUGH` [`00c3bb24`](#insn-00c3bb24) → [`00c3bb28`](#insn-00c3bb28)
- ブロック [`00c3bb28`](#insn-00c3bb28) 範囲 `[['00c3bb28', '00c3bb33']]`
  - `CONDITIONAL_JUMP` [`00c3bb30`](#insn-00c3bb30) → [`00c3bb20`](#insn-00c3bb20)
  - `FALL_THROUGH` [`00c3bb30`](#insn-00c3bb30) → [`00c3bb34`](#insn-00c3bb34)
- ブロック [`00c3bb34`](#insn-00c3bb34) 範囲 `[['00c3bb34', '00c3bb3f']]`
  - `UNCONDITIONAL_JUMP` [`00c3bb3c`](#insn-00c3bb3c) → [`00c3bb20`](#insn-00c3bb20)
- ブロック [`00c3bb40`](#insn-00c3bb40) 範囲 `[['00c3bb40', '00c3bb47']]`
  - `CONDITIONAL_JUMP` [`00c3bb44`](#insn-00c3bb44) → [`00c3bc24`](#insn-00c3bc24)
  - `FALL_THROUGH` [`00c3bb44`](#insn-00c3bb44) → [`00c3bb48`](#insn-00c3bb48)
- ブロック [`00c3bb48`](#insn-00c3bb48) 範囲 `[['00c3bb48', '00c3bb4f']]`
  - `CONDITIONAL_JUMP` [`00c3bb4c`](#insn-00c3bb4c) → [`00c3bc34`](#insn-00c3bc34)
  - `FALL_THROUGH` [`00c3bb4c`](#insn-00c3bb4c) → [`00c3bb50`](#insn-00c3bb50)
- ブロック [`00c3bb50`](#insn-00c3bb50) 範囲 `[['00c3bb50', '00c3bb57']]`
  - `CONDITIONAL_JUMP` [`00c3bb54`](#insn-00c3bb54) → [`00c3bc44`](#insn-00c3bc44)
  - `FALL_THROUGH` [`00c3bb54`](#insn-00c3bb54) → [`00c3bb58`](#insn-00c3bb58)
- ブロック [`00c3bb58`](#insn-00c3bb58) 範囲 `[['00c3bb58', '00c3bb5f']]`
  - `CONDITIONAL_JUMP` [`00c3bb5c`](#insn-00c3bb5c) → [`00c3bc54`](#insn-00c3bc54)
  - `FALL_THROUGH` [`00c3bb5c`](#insn-00c3bb5c) → [`00c3bb60`](#insn-00c3bb60)
- ブロック [`00c3bb60`](#insn-00c3bb60) 範囲 `[['00c3bb60', '00c3bb67']]`
  - `CONDITIONAL_JUMP` [`00c3bb64`](#insn-00c3bb64) → [`00c3bc64`](#insn-00c3bc64)
  - `FALL_THROUGH` [`00c3bb64`](#insn-00c3bb64) → [`00c3bb68`](#insn-00c3bb68)
- ブロック [`00c3bb68`](#insn-00c3bb68) 範囲 `[['00c3bb68', '00c3bb6f']]`
  - `CONDITIONAL_JUMP` [`00c3bb6c`](#insn-00c3bb6c) → [`00c3bc74`](#insn-00c3bc74)
  - `FALL_THROUGH` [`00c3bb6c`](#insn-00c3bb6c) → [`00c3bb70`](#insn-00c3bb70)
- ブロック [`00c3bb70`](#insn-00c3bb70) 範囲 `[['00c3bb70', '00c3bb77']]`
  - `CONDITIONAL_JUMP` [`00c3bb74`](#insn-00c3bb74) → [`00c3bc84`](#insn-00c3bc84)
  - `FALL_THROUGH` [`00c3bb74`](#insn-00c3bb74) → [`00c3bb78`](#insn-00c3bb78)
- ブロック [`00c3bb78`](#insn-00c3bb78) 範囲 `[['00c3bb78', '00c3bb7f']]`
  - `CONDITIONAL_JUMP` [`00c3bb7c`](#insn-00c3bb7c) → [`00c3bc94`](#insn-00c3bc94)
  - `FALL_THROUGH` [`00c3bb7c`](#insn-00c3bb7c) → [`00c3bb80`](#insn-00c3bb80)
- ブロック [`00c3bb80`](#insn-00c3bb80) 範囲 `[['00c3bb80', '00c3bb87']]`
  - `CONDITIONAL_JUMP` [`00c3bb84`](#insn-00c3bb84) → [`00c3bca4`](#insn-00c3bca4)
  - `FALL_THROUGH` [`00c3bb84`](#insn-00c3bb84) → [`00c3bb88`](#insn-00c3bb88)
- ブロック [`00c3bb88`](#insn-00c3bb88) 範囲 `[['00c3bb88', '00c3bb8f']]`
  - `CONDITIONAL_JUMP` [`00c3bb8c`](#insn-00c3bb8c) → [`00c3bcb4`](#insn-00c3bcb4)
  - `FALL_THROUGH` [`00c3bb8c`](#insn-00c3bb8c) → [`00c3bb90`](#insn-00c3bb90)
- ブロック [`00c3bb90`](#insn-00c3bb90) 範囲 `[['00c3bb90', '00c3bb97']]`
  - `CONDITIONAL_JUMP` [`00c3bb94`](#insn-00c3bb94) → [`00c3bcc4`](#insn-00c3bcc4)
  - `FALL_THROUGH` [`00c3bb94`](#insn-00c3bb94) → [`00c3bb98`](#insn-00c3bb98)
- ブロック [`00c3bb98`](#insn-00c3bb98) 範囲 `[['00c3bb98', '00c3bb9f']]`
  - `CONDITIONAL_JUMP` [`00c3bb9c`](#insn-00c3bb9c) → [`00c3bcd4`](#insn-00c3bcd4)
  - `FALL_THROUGH` [`00c3bb9c`](#insn-00c3bb9c) → [`00c3bba0`](#insn-00c3bba0)
- ブロック [`00c3bba0`](#insn-00c3bba0) 範囲 `[['00c3bba0', '00c3bba7']]`
  - `CONDITIONAL_JUMP` [`00c3bba4`](#insn-00c3bba4) → [`00c3bce4`](#insn-00c3bce4)
  - `FALL_THROUGH` [`00c3bba4`](#insn-00c3bba4) → [`00c3bba8`](#insn-00c3bba8)
- ブロック [`00c3bba8`](#insn-00c3bba8) 範囲 `[['00c3bba8', '00c3bbaf']]`
  - `CONDITIONAL_JUMP` [`00c3bbac`](#insn-00c3bbac) → [`00c3bbb8`](#insn-00c3bbb8)
  - `FALL_THROUGH` [`00c3bbac`](#insn-00c3bbac) → [`00c3bbb0`](#insn-00c3bbb0)
- ブロック [`00c3bbb0`](#insn-00c3bbb0) 範囲 `[['00c3bbb0', '00c3bbb7']]`
  - `FALL_THROUGH` [`00c3bbb4`](#insn-00c3bbb4) → [`00c3bbb8`](#insn-00c3bbb8)
- ブロック [`00c3bbb8`](#insn-00c3bbb8) 範囲 `[['00c3bbb8', '00c3bbcf']]`
- ブロック [`00c3bbd0`](#insn-00c3bbd0) 範囲 `[['00c3bbd0', '00c3bbdf']]`
  - `CONDITIONAL_JUMP` [`00c3bbdc`](#insn-00c3bbdc) → [`00c3baf0`](#insn-00c3baf0)
  - `FALL_THROUGH` [`00c3bbdc`](#insn-00c3bbdc) → [`00c3bbe0`](#insn-00c3bbe0)
- ブロック [`00c3bbe0`](#insn-00c3bbe0) 範囲 `[['00c3bbe0', '00c3bbef']]`
  - `CONDITIONAL_JUMP` [`00c3bbec`](#insn-00c3bbec) → [`00c3baf8`](#insn-00c3baf8)
  - `FALL_THROUGH` [`00c3bbec`](#insn-00c3bbec) → [`00c3bbf0`](#insn-00c3bbf0)
- ブロック [`00c3bbf0`](#insn-00c3bbf0) 範囲 `[['00c3bbf0', '00c3bbff']]`
  - `CONDITIONAL_JUMP` [`00c3bbfc`](#insn-00c3bbfc) → [`00c3bb00`](#insn-00c3bb00)
  - `FALL_THROUGH` [`00c3bbfc`](#insn-00c3bbfc) → [`00c3bc00`](#insn-00c3bc00)
- ブロック [`00c3bc00`](#insn-00c3bc00) 範囲 `[['00c3bc00', '00c3bc0f']]`
  - `CONDITIONAL_JUMP` [`00c3bc0c`](#insn-00c3bc0c) → [`00c3bb08`](#insn-00c3bb08)
  - `FALL_THROUGH` [`00c3bc0c`](#insn-00c3bc0c) → [`00c3bc10`](#insn-00c3bc10)
- ブロック [`00c3bc10`](#insn-00c3bc10) 範囲 `[['00c3bc10', '00c3bc17']]`
  - `FALL_THROUGH` [`00c3bc14`](#insn-00c3bc14) → [`00c3bc18`](#insn-00c3bc18)
- ブロック [`00c3bc18`](#insn-00c3bc18) 範囲 `[['00c3bc18', '00c3bc1f']]`
  - `CONDITIONAL_JUMP` [`00c3bc1c`](#insn-00c3bc1c) → [`00c3bb10`](#insn-00c3bb10)
  - `FALL_THROUGH` [`00c3bc1c`](#insn-00c3bc1c) → [`00c3bc20`](#insn-00c3bc20)
- ブロック [`00c3bc20`](#insn-00c3bc20) 範囲 `[['00c3bc20', '00c3bc23']]`
  - `UNCONDITIONAL_JUMP` [`00c3bc20`](#insn-00c3bc20) → [`00c3bb18`](#insn-00c3bb18)
- ブロック [`00c3bc24`](#insn-00c3bc24) 範囲 `[['00c3bc24', '00c3bc33']]`
  - `CONDITIONAL_JUMP` [`00c3bc30`](#insn-00c3bc30) → [`00c3bb50`](#insn-00c3bb50)
  - `FALL_THROUGH` [`00c3bc30`](#insn-00c3bc30) → [`00c3bc34`](#insn-00c3bc34)
- ブロック [`00c3bc34`](#insn-00c3bc34) 範囲 `[['00c3bc34', '00c3bc43']]`
  - `CONDITIONAL_JUMP` [`00c3bc40`](#insn-00c3bc40) → [`00c3bb58`](#insn-00c3bb58)
  - `FALL_THROUGH` [`00c3bc40`](#insn-00c3bc40) → [`00c3bc44`](#insn-00c3bc44)
- ブロック [`00c3bc44`](#insn-00c3bc44) 範囲 `[['00c3bc44', '00c3bc53']]`
  - `CONDITIONAL_JUMP` [`00c3bc50`](#insn-00c3bc50) → [`00c3bb60`](#insn-00c3bb60)
  - `FALL_THROUGH` [`00c3bc50`](#insn-00c3bc50) → [`00c3bc54`](#insn-00c3bc54)
- ブロック [`00c3bc54`](#insn-00c3bc54) 範囲 `[['00c3bc54', '00c3bc63']]`
  - `CONDITIONAL_JUMP` [`00c3bc60`](#insn-00c3bc60) → [`00c3bb68`](#insn-00c3bb68)
  - `FALL_THROUGH` [`00c3bc60`](#insn-00c3bc60) → [`00c3bc64`](#insn-00c3bc64)
- ブロック [`00c3bc64`](#insn-00c3bc64) 範囲 `[['00c3bc64', '00c3bc73']]`
  - `CONDITIONAL_JUMP` [`00c3bc70`](#insn-00c3bc70) → [`00c3bb70`](#insn-00c3bb70)
  - `FALL_THROUGH` [`00c3bc70`](#insn-00c3bc70) → [`00c3bc74`](#insn-00c3bc74)
- ブロック [`00c3bc74`](#insn-00c3bc74) 範囲 `[['00c3bc74', '00c3bc83']]`
  - `CONDITIONAL_JUMP` [`00c3bc80`](#insn-00c3bc80) → [`00c3bb78`](#insn-00c3bb78)
  - `FALL_THROUGH` [`00c3bc80`](#insn-00c3bc80) → [`00c3bc84`](#insn-00c3bc84)
- ブロック [`00c3bc84`](#insn-00c3bc84) 範囲 `[['00c3bc84', '00c3bc93']]`
  - `CONDITIONAL_JUMP` [`00c3bc90`](#insn-00c3bc90) → [`00c3bb80`](#insn-00c3bb80)
  - `FALL_THROUGH` [`00c3bc90`](#insn-00c3bc90) → [`00c3bc94`](#insn-00c3bc94)
- ブロック [`00c3bc94`](#insn-00c3bc94) 範囲 `[['00c3bc94', '00c3bc9f']]`
  - `FALL_THROUGH` [`00c3bc9c`](#insn-00c3bc9c) → [`00c3bca0`](#insn-00c3bca0)
- ブロック [`00c3bca0`](#insn-00c3bca0) 範囲 `[['00c3bca0', '00c3bca3']]`
  - `CONDITIONAL_JUMP` [`00c3bca0`](#insn-00c3bca0) → [`00c3bb88`](#insn-00c3bb88)
  - `FALL_THROUGH` [`00c3bca0`](#insn-00c3bca0) → [`00c3bca4`](#insn-00c3bca4)
- ブロック [`00c3bca4`](#insn-00c3bca4) 範囲 `[['00c3bca4', '00c3bcb3']]`
  - `CONDITIONAL_JUMP` [`00c3bcb0`](#insn-00c3bcb0) → [`00c3bb90`](#insn-00c3bb90)
  - `FALL_THROUGH` [`00c3bcb0`](#insn-00c3bcb0) → [`00c3bcb4`](#insn-00c3bcb4)
- ブロック [`00c3bcb4`](#insn-00c3bcb4) 範囲 `[['00c3bcb4', '00c3bcc3']]`
  - `CONDITIONAL_JUMP` [`00c3bcc0`](#insn-00c3bcc0) → [`00c3bb98`](#insn-00c3bb98)
  - `FALL_THROUGH` [`00c3bcc0`](#insn-00c3bcc0) → [`00c3bcc4`](#insn-00c3bcc4)
- ブロック [`00c3bcc4`](#insn-00c3bcc4) 範囲 `[['00c3bcc4', '00c3bcd3']]`
  - `CONDITIONAL_JUMP` [`00c3bcd0`](#insn-00c3bcd0) → [`00c3bba0`](#insn-00c3bba0)
  - `FALL_THROUGH` [`00c3bcd0`](#insn-00c3bcd0) → [`00c3bcd4`](#insn-00c3bcd4)
- ブロック [`00c3bcd4`](#insn-00c3bcd4) 範囲 `[['00c3bcd4', '00c3bce3']]`
  - `CONDITIONAL_JUMP` [`00c3bce0`](#insn-00c3bce0) → [`00c3bba8`](#insn-00c3bba8)
  - `FALL_THROUGH` [`00c3bce0`](#insn-00c3bce0) → [`00c3bce4`](#insn-00c3bce4)
- ブロック [`00c3bce4`](#insn-00c3bce4) 範囲 `[['00c3bce4', '00c3bcf3']]`
  - `CONDITIONAL_JUMP` [`00c3bcf0`](#insn-00c3bcf0) → [`00c3bbb0`](#insn-00c3bbb0)
  - `FALL_THROUGH` [`00c3bcf0`](#insn-00c3bcf0) → [`00c3bcf4`](#insn-00c3bcf4)
- ブロック [`00c3bcf4`](#insn-00c3bcf4) 範囲 `[['00c3bcf4', '00c3bcf7']]`
  - `UNCONDITIONAL_JUMP` [`00c3bcf4`](#insn-00c3bcf4) → [`00c3bbb8`](#insn-00c3bbb8)

## 命令位置別の参照

- [`00c3bad0`](#insn-00c3bad0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bad4`](#insn-00c3bad4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bae4`](#insn-00c3bae4) → [`00c3bbd0`](#insn-00c3bbd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3baec`](#insn-00c3baec) → [`00c3bbe0`](#insn-00c3bbe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3baf4`](#insn-00c3baf4) → [`00c3bbf0`](#insn-00c3bbf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bafc`](#insn-00c3bafc) → [`00c3bc00`](#insn-00c3bc00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb04`](#insn-00c3bb04) → [`00c3bc10`](#insn-00c3bc10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb0c`](#insn-00c3bb0c) → [`00c3bb18`](#insn-00c3bb18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb14`](#insn-00c3bb14) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb1c`](#insn-00c3bb1c) → [`00c3bb28`](#insn-00c3bb28) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb24`](#insn-00c3bb24) → [`00c3bb40`](#insn-00c3bb40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb30`](#insn-00c3bb30) → [`00c3bb20`](#insn-00c3bb20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb38`](#insn-00c3bb38) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb3c`](#insn-00c3bb3c) → [`00c3bb20`](#insn-00c3bb20) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb44`](#insn-00c3bb44) → [`00c3bc24`](#insn-00c3bc24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb4c`](#insn-00c3bb4c) → [`00c3bc34`](#insn-00c3bc34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb54`](#insn-00c3bb54) → [`00c3bc44`](#insn-00c3bc44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb5c`](#insn-00c3bb5c) → [`00c3bc54`](#insn-00c3bc54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb64`](#insn-00c3bb64) → [`00c3bc64`](#insn-00c3bc64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb6c`](#insn-00c3bb6c) → [`00c3bc74`](#insn-00c3bc74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb74`](#insn-00c3bb74) → [`00c3bc84`](#insn-00c3bc84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb7c`](#insn-00c3bb7c) → [`00c3bc94`](#insn-00c3bc94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb84`](#insn-00c3bb84) → [`00c3bca4`](#insn-00c3bca4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb8c`](#insn-00c3bb8c) → [`00c3bcb4`](#insn-00c3bcb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb94`](#insn-00c3bb94) → [`00c3bcc4`](#insn-00c3bcc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bb9c`](#insn-00c3bb9c) → [`00c3bcd4`](#insn-00c3bcd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bba4`](#insn-00c3bba4) → [`00c3bce4`](#insn-00c3bce4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bbac`](#insn-00c3bbac) → [`00c3bbb8`](#insn-00c3bbb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bbb4`](#insn-00c3bbb4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bbbc`](#insn-00c3bbbc) → [`00c61e20`](../00c61/00c61e20.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61e20` · 推定シンボル `None` · 推定型 `None`
- [`00c3bbc0`](#insn-00c3bbc0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bbc4`](#insn-00c3bbc4) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bbd4`](#insn-00c3bbd4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bbdc`](#insn-00c3bbdc) → [`00c3baf0`](#insn-00c3baf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bbe4`](#insn-00c3bbe4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bbec`](#insn-00c3bbec) → [`00c3baf8`](#insn-00c3baf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bbf4`](#insn-00c3bbf4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bbfc`](#insn-00c3bbfc) → [`00c3bb00`](#insn-00c3bb00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc04`](#insn-00c3bc04) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc0c`](#insn-00c3bc0c) → [`00c3bb08`](#insn-00c3bb08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc14`](#insn-00c3bc14) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc1c`](#insn-00c3bc1c) → [`00c3bb10`](#insn-00c3bb10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc20`](#insn-00c3bc20) → [`00c3bb18`](#insn-00c3bb18) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc28`](#insn-00c3bc28) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc30`](#insn-00c3bc30) → [`00c3bb50`](#insn-00c3bb50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc38`](#insn-00c3bc38) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc40`](#insn-00c3bc40) → [`00c3bb58`](#insn-00c3bb58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc48`](#insn-00c3bc48) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc50`](#insn-00c3bc50) → [`00c3bb60`](#insn-00c3bb60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc58`](#insn-00c3bc58) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc60`](#insn-00c3bc60) → [`00c3bb68`](#insn-00c3bb68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc68`](#insn-00c3bc68) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc70`](#insn-00c3bc70) → [`00c3bb70`](#insn-00c3bb70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc78`](#insn-00c3bc78) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc80`](#insn-00c3bc80) → [`00c3bb78`](#insn-00c3bb78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc88`](#insn-00c3bc88) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc90`](#insn-00c3bc90) → [`00c3bb80`](#insn-00c3bb80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bc98`](#insn-00c3bc98) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bca0`](#insn-00c3bca0) → [`00c3bb88`](#insn-00c3bb88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bca8`](#insn-00c3bca8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bcb0`](#insn-00c3bcb0) → [`00c3bb90`](#insn-00c3bb90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bcb8`](#insn-00c3bcb8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bcc0`](#insn-00c3bcc0) → [`00c3bb98`](#insn-00c3bb98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bcc8`](#insn-00c3bcc8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bcd0`](#insn-00c3bcd0) → [`00c3bba0`](#insn-00c3bba0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bcd8`](#insn-00c3bcd8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bce0`](#insn-00c3bce0) → [`00c3bba8`](#insn-00c3bba8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bce8`](#insn-00c3bce8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3bcf0`](#insn-00c3bcf0) → [`00c3bbb0`](#insn-00c3bbb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bcf4`](#insn-00c3bcf4) → [`00c3bbb8`](#insn-00c3bbb8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c3bad0`](#insn-00c3bad0)

~~~json
{
  "source": "00c3bad0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bad4`](#insn-00c3bad4)

~~~json
{
  "source": "00c3bad4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bae4`](#insn-00c3bae4)

~~~json
{
  "source": "00c3bae4",
  "target": "00c3bbd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3baec`](#insn-00c3baec)

~~~json
{
  "source": "00c3baec",
  "target": "00c3bbe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3baf4`](#insn-00c3baf4)

~~~json
{
  "source": "00c3baf4",
  "target": "00c3bbf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bafc`](#insn-00c3bafc)

~~~json
{
  "source": "00c3bafc",
  "target": "00c3bc00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb04`](#insn-00c3bb04)

~~~json
{
  "source": "00c3bb04",
  "target": "00c3bc10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb0c`](#insn-00c3bb0c)

~~~json
{
  "source": "00c3bb0c",
  "target": "00c3bb18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb14`](#insn-00c3bb14)

~~~json
{
  "source": "00c3bb14",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bb1c`](#insn-00c3bb1c)

~~~json
{
  "source": "00c3bb1c",
  "target": "00c3bb28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb24`](#insn-00c3bb24)

~~~json
{
  "source": "00c3bb24",
  "target": "00c3bb40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb30`](#insn-00c3bb30)

~~~json
{
  "source": "00c3bb30",
  "target": "00c3bb20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb38`](#insn-00c3bb38)

~~~json
{
  "source": "00c3bb38",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bb3c`](#insn-00c3bb3c)

~~~json
{
  "source": "00c3bb3c",
  "target": "00c3bb20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb44`](#insn-00c3bb44)

~~~json
{
  "source": "00c3bb44",
  "target": "00c3bc24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb4c`](#insn-00c3bb4c)

~~~json
{
  "source": "00c3bb4c",
  "target": "00c3bc34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb54`](#insn-00c3bb54)

~~~json
{
  "source": "00c3bb54",
  "target": "00c3bc44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb5c`](#insn-00c3bb5c)

~~~json
{
  "source": "00c3bb5c",
  "target": "00c3bc54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb64`](#insn-00c3bb64)

~~~json
{
  "source": "00c3bb64",
  "target": "00c3bc64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb6c`](#insn-00c3bb6c)

~~~json
{
  "source": "00c3bb6c",
  "target": "00c3bc74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb74`](#insn-00c3bb74)

~~~json
{
  "source": "00c3bb74",
  "target": "00c3bc84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb7c`](#insn-00c3bb7c)

~~~json
{
  "source": "00c3bb7c",
  "target": "00c3bc94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb84`](#insn-00c3bb84)

~~~json
{
  "source": "00c3bb84",
  "target": "00c3bca4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb8c`](#insn-00c3bb8c)

~~~json
{
  "source": "00c3bb8c",
  "target": "00c3bcb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb94`](#insn-00c3bb94)

~~~json
{
  "source": "00c3bb94",
  "target": "00c3bcc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bb9c`](#insn-00c3bb9c)

~~~json
{
  "source": "00c3bb9c",
  "target": "00c3bcd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bba4`](#insn-00c3bba4)

~~~json
{
  "source": "00c3bba4",
  "target": "00c3bce4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bbac`](#insn-00c3bbac)

~~~json
{
  "source": "00c3bbac",
  "target": "00c3bbb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bbb4`](#insn-00c3bbb4)

~~~json
{
  "source": "00c3bbb4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bbbc`](#insn-00c3bbbc)

~~~json
{
  "source": "00c3bbbc",
  "target": "00c61e20",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bbc0`](#insn-00c3bbc0)

~~~json
{
  "source": "00c3bbc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bbc4`](#insn-00c3bbc4)

~~~json
{
  "source": "00c3bbc4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bbd4`](#insn-00c3bbd4)

~~~json
{
  "source": "00c3bbd4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bbdc`](#insn-00c3bbdc)

~~~json
{
  "source": "00c3bbdc",
  "target": "00c3baf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bbe4`](#insn-00c3bbe4)

~~~json
{
  "source": "00c3bbe4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bbec`](#insn-00c3bbec)

~~~json
{
  "source": "00c3bbec",
  "target": "00c3baf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bbf4`](#insn-00c3bbf4)

~~~json
{
  "source": "00c3bbf4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bbfc`](#insn-00c3bbfc)

~~~json
{
  "source": "00c3bbfc",
  "target": "00c3bb00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bc04`](#insn-00c3bc04)

~~~json
{
  "source": "00c3bc04",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bc0c`](#insn-00c3bc0c)

~~~json
{
  "source": "00c3bc0c",
  "target": "00c3bb08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bc14`](#insn-00c3bc14)

~~~json
{
  "source": "00c3bc14",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bc1c`](#insn-00c3bc1c)

~~~json
{
  "source": "00c3bc1c",
  "target": "00c3bb10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bc20`](#insn-00c3bc20)

~~~json
{
  "source": "00c3bc20",
  "target": "00c3bb18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bc28`](#insn-00c3bc28)

~~~json
{
  "source": "00c3bc28",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bc30`](#insn-00c3bc30)

~~~json
{
  "source": "00c3bc30",
  "target": "00c3bb50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bc38`](#insn-00c3bc38)

~~~json
{
  "source": "00c3bc38",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bc40`](#insn-00c3bc40)

~~~json
{
  "source": "00c3bc40",
  "target": "00c3bb58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bc48`](#insn-00c3bc48)

~~~json
{
  "source": "00c3bc48",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bc50`](#insn-00c3bc50)

~~~json
{
  "source": "00c3bc50",
  "target": "00c3bb60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bc58`](#insn-00c3bc58)

~~~json
{
  "source": "00c3bc58",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bc60`](#insn-00c3bc60)

~~~json
{
  "source": "00c3bc60",
  "target": "00c3bb68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bc68`](#insn-00c3bc68)

~~~json
{
  "source": "00c3bc68",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bc70`](#insn-00c3bc70)

~~~json
{
  "source": "00c3bc70",
  "target": "00c3bb70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bc78`](#insn-00c3bc78)

~~~json
{
  "source": "00c3bc78",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bc80`](#insn-00c3bc80)

~~~json
{
  "source": "00c3bc80",
  "target": "00c3bb78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bc88`](#insn-00c3bc88)

~~~json
{
  "source": "00c3bc88",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bc90`](#insn-00c3bc90)

~~~json
{
  "source": "00c3bc90",
  "target": "00c3bb80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bc98`](#insn-00c3bc98)

~~~json
{
  "source": "00c3bc98",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bca0`](#insn-00c3bca0)

~~~json
{
  "source": "00c3bca0",
  "target": "00c3bb88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bca8`](#insn-00c3bca8)

~~~json
{
  "source": "00c3bca8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bcb0`](#insn-00c3bcb0)

~~~json
{
  "source": "00c3bcb0",
  "target": "00c3bb90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bcb8`](#insn-00c3bcb8)

~~~json
{
  "source": "00c3bcb8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bcc0`](#insn-00c3bcc0)

~~~json
{
  "source": "00c3bcc0",
  "target": "00c3bb98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bcc8`](#insn-00c3bcc8)

~~~json
{
  "source": "00c3bcc8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bcd0`](#insn-00c3bcd0)

~~~json
{
  "source": "00c3bcd0",
  "target": "00c3bba0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bcd8`](#insn-00c3bcd8)

~~~json
{
  "source": "00c3bcd8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bce0`](#insn-00c3bce0)

~~~json
{
  "source": "00c3bce0",
  "target": "00c3bba8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bce8`](#insn-00c3bce8)

~~~json
{
  "source": "00c3bce8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bcf0`](#insn-00c3bcf0)

~~~json
{
  "source": "00c3bcf0",
  "target": "00c3bbb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bcf4`](#insn-00c3bcf4)

~~~json
{
  "source": "00c3bcf4",
  "target": "00c3bbb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

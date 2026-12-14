# 00aceeb8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00acbb58`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acb/00acbb58.md) · 移動量 `+0x3360`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0023.md#compare-179dfb2437c5b5f93ab28b2d9c3ba1dc)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aceeb8",
  "name": "FUN_00aceeb8",
  "size": 312,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "acefc54a126c7f7bbac947f1694e70ad2b78a41cf5642b972979b7ea32cd692a",
  "source_text_sha256": "acefc54a126c7f7bbac947f1694e70ad2b78a41cf5642b972979b7ea32cd692a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aceeb8",
        "00acefef"
      ]
    ],
    "bytes_sha256": "efbbc8888ba64f9fa6192d6bea2ad9302bd043858cef360311634150f51adda2",
    "instruction_count": 78,
    "instruction_bytes": 312,
    "body_bytes": 312,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00833398](../00833/00833398.md)
- [008cf190](../008cf/008cf190.md)

## 呼び出し先

- [00469e00](../00469/00469e00.md)
- [0046a100](../0046a/0046a100.md)
- [0046c1a4](../0046c/0046c1a4.md)
- [0046ef64](../0046e/0046ef64.md)
- [0046f024](../0046f/0046f024.md)
- [0046ff4c](../0046f/0046ff4c.md)
- [0048c4ec](../0048c/0048c4ec.md)
- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1230 bytes

~~~c

void FUN_00aceeb8(int *param_1)

{
  int iVar1;
  int iVar2;
  int iVar3;
  int iVar4;
  undefined4 uVar5;
  int iVar6;
  undefined8 uVar7;
  long lVar8;
  undefined8 uVar9;
  float fVar10;
  
  uVar7 = FUN_00469e00();
  FUN_0046a100(uVar7,param_1[7],param_1[8],param_1[9],0xff);
  uVar9 = *(undefined8 *)(param_1 + 0x70);
  FUN_00854db4();
  iVar4 = FUN_0046ef64();
  FUN_00854db4();
  uVar5 = FUN_0046f024();
  FUN_0046c1a4(uVar7,uVar9,0xffffffd8,0,iVar4 + 0x50,uVar5,param_1[0x74]);
  iVar3 = param_1[10];
  iVar4 = param_1[0xd];
  iVar6 = param_1[0xe];
  iVar1 = param_1[0xb];
  iVar2 = param_1[0xc];
  fVar10 = (float)FUN_0046ff4c((float)*param_1);
  FUN_0046a100(uVar7,iVar3,iVar1,iVar2,iVar4 + (int)(fVar10 * (float)(iVar6 - iVar4)));
  uVar9 = *(undefined8 *)(param_1 + 0x72);
  FUN_00854db4();
  uVar5 = FUN_0046ef64();
  lVar8 = FUN_0048c4ec(*(undefined8 *)(param_1 + 0x72),0);
  iVar4 = *(int *)(lVar8 + 0xc);
  FUN_00854db4();
  iVar6 = FUN_0046ef64();
  lVar8 = FUN_0048c4ec(*(undefined8 *)(param_1 + 0x72),0);
  iVar1 = 0;
  if (*(int *)(lVar8 + 8) != 0) {
    iVar1 = (iVar6 * iVar4) / *(int *)(lVar8 + 8);
  }
  FUN_0046c1a4(uVar7,uVar9,0,0,uVar5,iVar1,0);
  FUN_0046a100(uVar7,0xff,0xff,0xff,0xff);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aceeb8"></a> `00aceeb8` | `e8 0f 1b fc` | str d8,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-00aceebc"></a> `00aceebc` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aceec0"></a> `00aceec0` | `f8 5f 02 a9` | stp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aceec4"></a> `00aceec4` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00aceec8"></a> `00aceec8` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00aceecc"></a> `00aceecc` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00aceed0"></a> `00aceed0` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00aceed4"></a> `00aceed4` | `cb 6b e6 97` | bl 0x00469e00 | `UNCONDITIONAL_CALL`
<a id="insn-00aceed8"></a> `00aceed8` | `81 8a 43 29` | ldp w1,w2,[x20, #0x1c] | `FALL_THROUGH`
<a id="insn-00aceedc"></a> `00aceedc` | `83 26 40 b9` | ldr w3,[x20, #0x24] | `FALL_THROUGH`
<a id="insn-00aceee0"></a> `00aceee0` | `e4 1f 80 52` | mov w4,#0xff | `FALL_THROUGH`
<a id="insn-00aceee4"></a> `00aceee4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00aceee8"></a> `00aceee8` | `86 6c e6 97` | bl 0x0046a100 | `UNCONDITIONAL_CALL`
<a id="insn-00aceeec"></a> `00aceeec` | `95 e2 40 f9` | ldr x21,[x20, #0x1c0] | `FALL_THROUGH`
<a id="insn-00aceef0"></a> `00aceef0` | `b1 17 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aceef4"></a> `00aceef4` | `1c 80 e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00aceef8"></a> `00aceef8` | `f6 03 00 2a` | mov w22,w0 | `FALL_THROUGH`
<a id="insn-00aceefc"></a> `00aceefc` | `ae 17 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acef00"></a> `00acef00` | `49 80 e6 97` | bl 0x0046f024 | `UNCONDITIONAL_CALL`
<a id="insn-00acef04"></a> `00acef04` | `86 d2 41 b9` | ldr w6,[x20, #0x1d0] | `FALL_THROUGH`
<a id="insn-00acef08"></a> `00acef08` | `e5 03 00 2a` | mov w5,w0 | `FALL_THROUGH`
<a id="insn-00acef0c"></a> `00acef0c` | `c4 42 01 11` | add w4,w22,#0x50 | `FALL_THROUGH`
<a id="insn-00acef10"></a> `00acef10` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acef14"></a> `00acef14` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00acef18"></a> `00acef18` | `e2 04 80 12` | mov w2,#0xffffffd8 | `FALL_THROUGH`
<a id="insn-00acef1c"></a> `00acef1c` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00acef20"></a> `00acef20` | `a1 74 e6 97` | bl 0x0046c1a4 | `UNCONDITIONAL_CALL`
<a id="insn-00acef24"></a> `00acef24` | `80 02 40 bd` | ldr s0,[x20] | `FALL_THROUGH`
<a id="insn-00acef28"></a> `00acef28` | `96 2a 40 b9` | ldr w22,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00acef2c"></a> `00acef2c` | `98 a2 46 29` | ldp w24,w8,[x20, #0x34] | `FALL_THROUGH`
<a id="insn-00acef30"></a> `00acef30` | `00 d8 21 5e` | scvtf s0,s0 | `FALL_THROUGH`
<a id="insn-00acef34"></a> `00acef34` | `97 d6 45 29` | ldp w23,w21,[x20, #0x2c] | `FALL_THROUGH`
<a id="insn-00acef38"></a> `00acef38` | `08 01 18 4b` | sub w8,w8,w24 | `FALL_THROUGH`
<a id="insn-00acef3c"></a> `00acef3c` | `08 01 22 1e` | scvtf s8,w8 | `FALL_THROUGH`
<a id="insn-00acef40"></a> `00acef40` | `03 84 e6 97` | bl 0x0046ff4c | `UNCONDITIONAL_CALL`
<a id="insn-00acef44"></a> `00acef44` | `00 08 28 1e` | fmul s0,s0,s8 | `FALL_THROUGH`
<a id="insn-00acef48"></a> `00acef48` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acef4c"></a> `00acef4c` | `e1 03 16 2a` | mov w1,w22 | `FALL_THROUGH`
<a id="insn-00acef50"></a> `00acef50` | `e2 03 17 2a` | mov w2,w23 | `FALL_THROUGH`
<a id="insn-00acef54"></a> `00acef54` | `e3 03 15 2a` | mov w3,w21 | `FALL_THROUGH`
<a id="insn-00acef58"></a> `00acef58` | `08 00 38 1e` | fcvtzs w8,s0 | `FALL_THROUGH`
<a id="insn-00acef5c"></a> `00acef5c` | `04 03 08 0b` | add w4,w24,w8 | `FALL_THROUGH`
<a id="insn-00acef60"></a> `00acef60` | `68 6c e6 97` | bl 0x0046a100 | `UNCONDITIONAL_CALL`
<a id="insn-00acef64"></a> `00acef64` | `95 e6 40 f9` | ldr x21,[x20, #0x1c8] | `FALL_THROUGH`
<a id="insn-00acef68"></a> `00acef68` | `93 17 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acef6c"></a> `00acef6c` | `fe 7f e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00acef70"></a> `00acef70` | `88 e6 40 f9` | ldr x8,[x20, #0x1c8] | `FALL_THROUGH`
<a id="insn-00acef74"></a> `00acef74` | `f6 03 00 2a` | mov w22,w0 | `FALL_THROUGH`
<a id="insn-00acef78"></a> `00acef78` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acef7c"></a> `00acef7c` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00acef80"></a> `00acef80` | `5b f5 e6 97` | bl 0x0048c4ec | `UNCONDITIONAL_CALL`
<a id="insn-00acef84"></a> `00acef84` | `17 0c 40 b9` | ldr w23,[x0, #0xc] | `FALL_THROUGH`
<a id="insn-00acef88"></a> `00acef88` | `8b 17 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acef8c"></a> `00acef8c` | `f6 7f e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00acef90"></a> `00acef90` | `17 7c 17 1b` | mul w23,w0,w23 | `FALL_THROUGH`
<a id="insn-00acef94"></a> `00acef94` | `80 e6 40 f9` | ldr x0,[x20, #0x1c8] | `FALL_THROUGH`
<a id="insn-00acef98"></a> `00acef98` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acef9c"></a> `00acef9c` | `54 f5 e6 97` | bl 0x0048c4ec | `UNCONDITIONAL_CALL`
<a id="insn-00acefa0"></a> `00acefa0` | `08 08 40 b9` | ldr w8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00acefa4"></a> `00acefa4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acefa8"></a> `00acefa8` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00acefac"></a> `00acefac` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00acefb0"></a> `00acefb0` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00acefb4"></a> `00acefb4` | `e4 03 16 2a` | mov w4,w22 | `FALL_THROUGH`
<a id="insn-00acefb8"></a> `00acefb8` | `e5 0e c8 1a` | sdiv w5,w23,w8 | `FALL_THROUGH`
<a id="insn-00acefbc"></a> `00acefbc` | `e6 03 1f 2a` | mov w6,wzr | `FALL_THROUGH`
<a id="insn-00acefc0"></a> `00acefc0` | `79 74 e6 97` | bl 0x0046c1a4 | `UNCONDITIONAL_CALL`
<a id="insn-00acefc4"></a> `00acefc4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acefc8"></a> `00acefc8` | `e1 1f 80 52` | mov w1,#0xff | `FALL_THROUGH`
<a id="insn-00acefcc"></a> `00acefcc` | `e2 1f 80 52` | mov w2,#0xff | `FALL_THROUGH`
<a id="insn-00acefd0"></a> `00acefd0` | `e3 1f 80 52` | mov w3,#0xff | `FALL_THROUGH`
<a id="insn-00acefd4"></a> `00acefd4` | `e4 1f 80 52` | mov w4,#0xff | `FALL_THROUGH`
<a id="insn-00acefd8"></a> `00acefd8` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acefdc"></a> `00acefdc` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00acefe0"></a> `00acefe0` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acefe4"></a> `00acefe4` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acefe8"></a> `00acefe8` | `e8 07 45 fc` | ldr d8,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00acefec"></a> `00acefec` | `45 6c e6 17` | b 0x0046a100 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aceeb8`](#insn-00aceeb8) 範囲 `[['00aceeb8', '00acefef']]`

## 命令位置別の参照

- [`00aceeb8`](#insn-00aceeb8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aceebc`](#insn-00aceebc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aceec0`](#insn-00aceec0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aceec4`](#insn-00aceec4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aceec8`](#insn-00aceec8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aceed4`](#insn-00aceed4) → [`00469e00`](../00469/00469e00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00469e00` · 推定シンボル `None` · 推定型 `None`
- [`00aceee8`](#insn-00aceee8) → [`0046a100`](../0046a/0046a100.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046a100` · 推定シンボル `None` · 推定型 `None`
- [`00aceef0`](#insn-00aceef0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00aceef4`](#insn-00aceef4) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00aceefc`](#insn-00aceefc) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acef00`](#insn-00acef00) → [`0046f024`](../0046f/0046f024.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046f024` · 推定シンボル `None` · 推定型 `None`
- [`00acef20`](#insn-00acef20) → [`0046c1a4`](../0046c/0046c1a4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046c1a4` · 推定シンボル `None` · 推定型 `None`
- [`00acef40`](#insn-00acef40) → [`0046ff4c`](../0046f/0046ff4c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ff4c` · 推定シンボル `None` · 推定型 `None`
- [`00acef60`](#insn-00acef60) → [`0046a100`](../0046a/0046a100.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046a100` · 推定シンボル `None` · 推定型 `None`
- [`00acef68`](#insn-00acef68) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acef6c`](#insn-00acef6c) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00acef80`](#insn-00acef80) → [`0048c4ec`](../0048c/0048c4ec.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048c4ec` · 推定シンボル `None` · 推定型 `None`
- [`00acef88`](#insn-00acef88) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acef8c`](#insn-00acef8c) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00acef9c`](#insn-00acef9c) → [`0048c4ec`](../0048c/0048c4ec.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048c4ec` · 推定シンボル `None` · 推定型 `None`
- [`00acefc0`](#insn-00acefc0) → [`0046c1a4`](../0046c/0046c1a4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046c1a4` · 推定シンボル `None` · 推定型 `None`
- [`00acefd8`](#insn-00acefd8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acefdc`](#insn-00acefdc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acefe0`](#insn-00acefe0) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acefe4`](#insn-00acefe4) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acefec`](#insn-00acefec) → [`0046a100`](../0046a/0046a100.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046a100` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aceeb8`](#insn-00aceeb8)

~~~json
{
  "source": "00aceeb8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aceebc`](#insn-00aceebc)

~~~json
{
  "source": "00aceebc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aceec0`](#insn-00aceec0)

~~~json
{
  "source": "00aceec0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aceec4`](#insn-00aceec4)

~~~json
{
  "source": "00aceec4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aceec8`](#insn-00aceec8)

~~~json
{
  "source": "00aceec8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aceed4`](#insn-00aceed4)

~~~json
{
  "source": "00aceed4",
  "target": "00469e00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aceee8`](#insn-00aceee8)

~~~json
{
  "source": "00aceee8",
  "target": "0046a100",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aceef0`](#insn-00aceef0)

~~~json
{
  "source": "00aceef0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aceef4`](#insn-00aceef4)

~~~json
{
  "source": "00aceef4",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aceefc`](#insn-00aceefc)

~~~json
{
  "source": "00aceefc",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acef00`](#insn-00acef00)

~~~json
{
  "source": "00acef00",
  "target": "0046f024",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acef20`](#insn-00acef20)

~~~json
{
  "source": "00acef20",
  "target": "0046c1a4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acef40`](#insn-00acef40)

~~~json
{
  "source": "00acef40",
  "target": "0046ff4c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acef60`](#insn-00acef60)

~~~json
{
  "source": "00acef60",
  "target": "0046a100",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acef68`](#insn-00acef68)

~~~json
{
  "source": "00acef68",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acef6c`](#insn-00acef6c)

~~~json
{
  "source": "00acef6c",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acef80`](#insn-00acef80)

~~~json
{
  "source": "00acef80",
  "target": "0048c4ec",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acef88`](#insn-00acef88)

~~~json
{
  "source": "00acef88",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acef8c`](#insn-00acef8c)

~~~json
{
  "source": "00acef8c",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acef9c`](#insn-00acef9c)

~~~json
{
  "source": "00acef9c",
  "target": "0048c4ec",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acefc0`](#insn-00acefc0)

~~~json
{
  "source": "00acefc0",
  "target": "0046c1a4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acefd8`](#insn-00acefd8)

~~~json
{
  "source": "00acefd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acefdc`](#insn-00acefdc)

~~~json
{
  "source": "00acefdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acefe0`](#insn-00acefe0)

~~~json
{
  "source": "00acefe0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acefe4`](#insn-00acefe4)

~~~json
{
  "source": "00acefe4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acefec`](#insn-00acefec)

~~~json
{
  "source": "00acefec",
  "target": "0046a100",
  "target_space": "ram",
  "resolution": "function"
}
~~~

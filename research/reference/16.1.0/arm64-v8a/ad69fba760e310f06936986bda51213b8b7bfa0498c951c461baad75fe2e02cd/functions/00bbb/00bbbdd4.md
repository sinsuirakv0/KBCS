# 00bbbdd4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb8498`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8498.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0005.md#compare-b975364f6aa9bb0d0e57615eb749bb38)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbbdd4",
  "name": "_ZN8firebase9messaging20PollableListenerImpl11PollMessageEPNS0_7MessageE",
  "size": 212,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "847cf08887572a00e667e03405cc60bb88fc7e06d2e6a4ab4744a88c7d4c3aa1",
  "source_text_sha256": "847cf08887572a00e667e03405cc60bb88fc7e06d2e6a4ab4744a88c7d4c3aa1",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbbdd4",
        "00bbbea7"
      ]
    ],
    "bytes_sha256": "24604e6b7d5fa7cad311aec63d6dfe8a4f030a0718702b8c7b50d490e4327e88",
    "instruction_count": 53,
    "instruction_bytes": 212,
    "body_bytes": 212,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c61f50](../00c61/00c61f50.md)

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5f650](../00c5f/00c5f650.md)
- [00c5f660](../00c5f/00c5f660.md)
- [00c62040](../00c62/00c62040.md)
- [00c62050](../00c62/00c62050.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1324 bytes

~~~c

/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

undefined4
_ZN8firebase9messaging20PollableListenerImpl11PollMessageEPNS0_7MessageE
          (long param_1,undefined8 param_2)

{
  undefined4 uVar1;
  ulong uVar2;
  
  _ZN8firebase5Mutex7AcquireEv();
  if (*(long *)(param_1 + 0x98) == 0) {
    uVar1 = 0;
  }
  else {
    _ZN8firebase9messaging7MessageaSERKS1_
              (param_2,*(long *)(*(long *)(param_1 + 0x78) +
                                (*(ulong *)(param_1 + 0x90) >> 1 & 0x7ffffffffffffff8)) +
                       (*(ulong *)(param_1 + 0x90) & 0xf) * 0x140);
    _ZN8firebase9messaging7MessageD2Ev
              (*(long *)(*(long *)(param_1 + 0x78) +
                        (*(ulong *)(param_1 + 0x90) >> 1 & 0x7ffffffffffffff8)) +
               (*(ulong *)(param_1 + 0x90) & 0xf) * 0x140);
    uVar2 = *(long *)(param_1 + 0x90) + _DAT_002c3ca0;
    *(long *)(param_1 + 0x98) = *(long *)(param_1 + 0x98) + _UNK_002c3ca8;
    *(ulong *)(param_1 + 0x90) = uVar2;
    if (0x1f < uVar2) {
      _ZdlPv((void *)**(undefined8 **)(param_1 + 0x78));
      *(long *)(param_1 + 0x78) = *(long *)(param_1 + 0x78) + 8;
      *(long *)(param_1 + 0x90) = *(long *)(param_1 + 0x90) + -0x10;
    }
    uVar1 = 1;
  }
  _ZN8firebase5Mutex7ReleaseEv(param_1);
  return uVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbbdd4"></a> `00bbbdd4` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bbbdd8"></a> `00bbbdd8` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbbddc"></a> `00bbbddc` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbbde0"></a> `00bbbde0` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bbbde4"></a> `00bbbde4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbbde8"></a> `00bbbde8` | `1a 8e 02 94` | bl 0x00c5f650 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbdec"></a> `00bbbdec` | `68 4e 40 f9` | ldr x8,[x19, #0x98] | `FALL_THROUGH`
<a id="insn-00bbbdf0"></a> `00bbbdf0` | `e8 04 00 b4` | cbz x8,0x00bbbe8c | `CONDITIONAL_JUMP`
<a id="insn-00bbbdf4"></a> `00bbbdf4` | `68 4a 40 f9` | ldr x8,[x19, #0x90] | `FALL_THROUGH`
<a id="insn-00bbbdf8"></a> `00bbbdf8` | `69 3e 40 f9` | ldr x9,[x19, #0x78] | `FALL_THROUGH`
<a id="insn-00bbbdfc"></a> `00bbbdfc` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbbe00"></a> `00bbbe00` | `4a ed 7d 92` | and x10,x10,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00bbbe04"></a> `00bbbe04` | `29 69 6a f8` | ldr x9,[x9, x10, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00bbbe08"></a> `00bbbe08` | `08 0d 40 92` | and x8,x8,#0xf | `FALL_THROUGH`
<a id="insn-00bbbe0c"></a> `00bbbe0c` | `0a 28 80 52` | mov w10,#0x140 | `FALL_THROUGH`
<a id="insn-00bbbe10"></a> `00bbbe10` | `01 25 0a 9b` | madd x1,x8,x10,x9 | `FALL_THROUGH`
<a id="insn-00bbbe14"></a> `00bbbe14` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbbe18"></a> `00bbbe18` | `8e 98 02 94` | bl 0x00c62050 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbe1c"></a> `00bbbe1c` | `68 4a 40 f9` | ldr x8,[x19, #0x90] | `FALL_THROUGH`
<a id="insn-00bbbe20"></a> `00bbbe20` | `69 3e 40 f9` | ldr x9,[x19, #0x78] | `FALL_THROUGH`
<a id="insn-00bbbe24"></a> `00bbbe24` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbbe28"></a> `00bbbe28` | `4a ed 7d 92` | and x10,x10,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00bbbe2c"></a> `00bbbe2c` | `29 69 6a f8` | ldr x9,[x9, x10, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00bbbe30"></a> `00bbbe30` | `08 0d 40 92` | and x8,x8,#0xf | `FALL_THROUGH`
<a id="insn-00bbbe34"></a> `00bbbe34` | `0a 28 80 52` | mov w10,#0x140 | `FALL_THROUGH`
<a id="insn-00bbbe38"></a> `00bbbe38` | `00 25 0a 9b` | madd x0,x8,x10,x9 | `FALL_THROUGH`
<a id="insn-00bbbe3c"></a> `00bbbe3c` | `81 98 02 94` | bl 0x00c62040 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbe40"></a> `00bbbe40` | `48 b8 ff 90` | adrp x8,0x2c3000 | `FALL_THROUGH`
<a id="insn-00bbbe44"></a> `00bbbe44` | `60 26 c0 3d` | ldr q0,[x19, #0x90] | `FALL_THROUGH`
<a id="insn-00bbbe48"></a> `00bbbe48` | `01 29 c3 3d` | ldr q1,[x8, #0xca0] | `FALL_THROUGH`
<a id="insn-00bbbe4c"></a> `00bbbe4c` | `00 84 e1 4e` | add v0.2D,v0.2D,v1.2D | `FALL_THROUGH`
<a id="insn-00bbbe50"></a> `00bbbe50` | `08 00 66 9e` | fmov x8,d0 | `FALL_THROUGH`
<a id="insn-00bbbe54"></a> `00bbbe54` | `1f 81 00 f1` | cmp x8,#0x20 | `FALL_THROUGH`
<a id="insn-00bbbe58"></a> `00bbbe58` | `60 26 80 3d` | str q0,[x19, #0x90] | `FALL_THROUGH`
<a id="insn-00bbbe5c"></a> `00bbbe5c` | `43 01 00 54` | b.cc 0x00bbbe84 | `CONDITIONAL_JUMP`
<a id="insn-00bbbe60"></a> `00bbbe60` | `68 3e 40 f9` | ldr x8,[x19, #0x78] | `FALL_THROUGH`
<a id="insn-00bbbe64"></a> `00bbbe64` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00bbbe68"></a> `00bbbe68` | `26 83 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbe6c"></a> `00bbbe6c` | `68 3e 40 f9` | ldr x8,[x19, #0x78] | `FALL_THROUGH`
<a id="insn-00bbbe70"></a> `00bbbe70` | `69 4a 40 f9` | ldr x9,[x19, #0x90] | `FALL_THROUGH`
<a id="insn-00bbbe74"></a> `00bbbe74` | `08 21 00 91` | add x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bbbe78"></a> `00bbbe78` | `29 41 00 d1` | sub x9,x9,#0x10 | `FALL_THROUGH`
<a id="insn-00bbbe7c"></a> `00bbbe7c` | `68 3e 00 f9` | str x8,[x19, #0x78] | `FALL_THROUGH`
<a id="insn-00bbbe80"></a> `00bbbe80` | `69 4a 00 f9` | str x9,[x19, #0x90] | `FALL_THROUGH`
<a id="insn-00bbbe84"></a> `00bbbe84` | `34 00 80 52` | mov w20,#0x1 | `FALL_THROUGH`
<a id="insn-00bbbe88"></a> `00bbbe88` | `02 00 00 14` | b 0x00bbbe90 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbbe8c"></a> `00bbbe8c` | `f4 03 1f 2a` | mov w20,wzr | `FALL_THROUGH`
<a id="insn-00bbbe90"></a> `00bbbe90` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbbe94"></a> `00bbbe94` | `f3 8d 02 94` | bl 0x00c5f660 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbe98"></a> `00bbbe98` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbbe9c"></a> `00bbbe9c` | `e0 03 14 2a` | mov w0,w20 | `FALL_THROUGH`
<a id="insn-00bbbea0"></a> `00bbbea0` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbbea4"></a> `00bbbea4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbbdd4`](#insn-00bbbdd4) 範囲 `[['00bbbdd4', '00bbbdf3']]`
  - `CONDITIONAL_JUMP` [`00bbbdf0`](#insn-00bbbdf0) → [`00bbbe8c`](#insn-00bbbe8c)
  - `FALL_THROUGH` [`00bbbdf0`](#insn-00bbbdf0) → [`00bbbdf4`](#insn-00bbbdf4)
- ブロック [`00bbbdf4`](#insn-00bbbdf4) 範囲 `[['00bbbdf4', '00bbbe5f']]`
  - `CONDITIONAL_JUMP` [`00bbbe5c`](#insn-00bbbe5c) → [`00bbbe84`](#insn-00bbbe84)
  - `FALL_THROUGH` [`00bbbe5c`](#insn-00bbbe5c) → [`00bbbe60`](#insn-00bbbe60)
- ブロック [`00bbbe60`](#insn-00bbbe60) 範囲 `[['00bbbe60', '00bbbe83']]`
  - `FALL_THROUGH` [`00bbbe80`](#insn-00bbbe80) → [`00bbbe84`](#insn-00bbbe84)
- ブロック [`00bbbe84`](#insn-00bbbe84) 範囲 `[['00bbbe84', '00bbbe8b']]`
  - `UNCONDITIONAL_JUMP` [`00bbbe88`](#insn-00bbbe88) → [`00bbbe90`](#insn-00bbbe90)
- ブロック [`00bbbe8c`](#insn-00bbbe8c) 範囲 `[['00bbbe8c', '00bbbe8f']]`
  - `FALL_THROUGH` [`00bbbe8c`](#insn-00bbbe8c) → [`00bbbe90`](#insn-00bbbe90)
- ブロック [`00bbbe90`](#insn-00bbbe90) 範囲 `[['00bbbe90', '00bbbea7']]`

## 命令位置別の参照

- [`00bbbdd4`](#insn-00bbbdd4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbdd8`](#insn-00bbbdd8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbde8`](#insn-00bbbde8) → [`00c5f650`](../00c5f/00c5f650.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f650` · 推定シンボル `None` · 推定型 `None`
- [`00bbbdf0`](#insn-00bbbdf0) → [`00bbbe8c`](#insn-00bbbe8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbe18`](#insn-00bbbe18) → [`00c62050`](../00c62/00c62050.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62050` · 推定シンボル `None` · 推定型 `None`
- [`00bbbe3c`](#insn-00bbbe3c) → [`00c62040`](../00c62/00c62040.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62040` · 推定シンボル `None` · 推定型 `None`
- [`00bbbe48`](#insn-00bbbe48) → `002c3ca0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbe5c`](#insn-00bbbe5c) → [`00bbbe84`](#insn-00bbbe84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbe68`](#insn-00bbbe68) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbbe88`](#insn-00bbbe88) → [`00bbbe90`](#insn-00bbbe90) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbe94`](#insn-00bbbe94) → [`00c5f660`](../00c5f/00c5f660.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f660` · 推定シンボル `None` · 推定型 `None`
- [`00bbbe98`](#insn-00bbbe98) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbbdd4`](#insn-00bbbdd4)

~~~json
{
  "source": "00bbbdd4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbdd8`](#insn-00bbbdd8)

~~~json
{
  "source": "00bbbdd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbde8`](#insn-00bbbde8)

~~~json
{
  "source": "00bbbde8",
  "target": "00c5f650",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbdf0`](#insn-00bbbdf0)

~~~json
{
  "source": "00bbbdf0",
  "target": "00bbbe8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbe18`](#insn-00bbbe18)

~~~json
{
  "source": "00bbbe18",
  "target": "00c62050",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbe3c`](#insn-00bbbe3c)

~~~json
{
  "source": "00bbbe3c",
  "target": "00c62040",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbe48`](#insn-00bbbe48)

~~~json
{
  "source": "00bbbe48",
  "target": "002c3ca0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbe5c`](#insn-00bbbe5c)

~~~json
{
  "source": "00bbbe5c",
  "target": "00bbbe84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbe68`](#insn-00bbbe68)

~~~json
{
  "source": "00bbbe68",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbe88`](#insn-00bbbe88)

~~~json
{
  "source": "00bbbe88",
  "target": "00bbbe90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbe94`](#insn-00bbbe94)

~~~json
{
  "source": "00bbbe94",
  "target": "00c5f660",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbe98`](#insn-00bbbe98)

~~~json
{
  "source": "00bbbe98",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

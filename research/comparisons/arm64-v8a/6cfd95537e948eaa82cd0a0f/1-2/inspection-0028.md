# v16.0.4 → v16.1.0 · 要調査の変更候補 (28)

[一覧の目次](README.md)

<a id="compare-0c04bf593076c4d87cddcbfcbf83ba4c"></a>

### [`00c29478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29478.md) → [`00c2cdb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cdb4.md) _ZNSt6__ndk17codecvtIcc9mbstate_tED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fe30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2948c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29478.md#insn-00c2948c)
- 新版 [`00c2cdc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cdb4.md#insn-00c2cdc8)

~~~diff
- 00c2948c ["INT_ADD", "register:40f0:8", ["const:c2948c:8", "const:4:8"]]
- 00c2948c ["CALL", null, ["callee:00c63750:8"]]
+ 00c2cdc8 ["INT_ADD", "register:40f0:8", ["const:c2cdc8:8", "const:4:8"]]
+ 00c2cdc8 ["CALL", null, ["callee:00c63750:8"]]
- 00c2948c bytes 69da0094
+ 00c2cdc8 bytes 62da0094
~~~


<a id="compare-c30f946be66f827135154feff9f46be4"></a>

### [`00c29698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29698.md) → [`00c2cfd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cfd4.md) _ZNSt6__ndk17codecvtIwc9mbstate_tED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fe40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe40.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63760.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c296ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29698.md#insn-00c296ac)
- 新版 [`00c2cfe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cfd4.md#insn-00c2cfe8)

~~~diff
- 00c296ac ["INT_ADD", "register:40f0:8", ["const:c296ac:8", "const:4:8"]]
- 00c296ac ["CALL", null, ["callee:00c63760:8"]]
+ 00c2cfe8 ["INT_ADD", "register:40f0:8", ["const:c2cfe8:8", "const:4:8"]]
+ 00c2cfe8 ["CALL", null, ["callee:00c63760:8"]]
- 00c296ac bytes e5d90094
+ 00c2cfe8 bytes ded90094
~~~


<a id="compare-db5d88c98b6bfd3bb3e488d190cba5c9"></a>

### [`00c296c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c296c4.md) → [`00c2d000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d000.md) _ZNKSt6__ndk17codecvtIwc9mbstate_tE6do_outERS1_PKwS5_RS5_PcS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe50.md) [`00c5fe60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe60.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c631c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631c0.md) [`00c63770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63770.md) [`00c63780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c296c4.md#insn-00c29778) · [`00c29798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c296c4.md#insn-00c29798) · [`00c297a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c296c4.md#insn-00c297a8)
- 新版 [`00c2d0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d000.md#insn-00c2d0b4) · [`00c2d0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d000.md#insn-00c2d0d4) · [`00c2d0e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d000.md#insn-00c2d0e4)

~~~diff
- 00c29778 ["INT_ADD", "register:40f0:8", ["const:c29778:8", "const:4:8"]]
- 00c29778 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2d0b4 ["INT_ADD", "register:40f0:8", ["const:c2d0b4:8", "const:4:8"]]
+ 00c2d0b4 ["CALL", null, ["callee:00c631c0:8"]]
- 00c29778 bytes 4ad80094
+ 00c2d0b4 bytes 43d80094
- 00c29798 ["INT_ADD", "register:40f0:8", ["const:c29798:8", "const:4:8"]]
- 00c29798 ["CALL", null, ["callee:00c63770:8"]]
+ 00c2d0d4 ["INT_ADD", "register:40f0:8", ["const:c2d0d4:8", "const:4:8"]]
+ 00c2d0d4 ["CALL", null, ["callee:00c63770:8"]]
- 00c29798 bytes aed90094
+ 00c2d0d4 bytes a7d90094
- 00c297a8 ["INT_ADD", "register:40f0:8", ["const:c297a8:8", "const:4:8"]]
- 00c297a8 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2d0e4 ["INT_ADD", "register:40f0:8", ["const:c2d0e4:8", "const:4:8"]]
+ 00c2d0e4 ["CALL", null, ["callee:00c631c0:8"]]
- 00c297a8 bytes 3ed80094
+ 00c2d0e4 bytes 37d80094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4fbe5c7f4c77306f4e232f7666e91f79"></a>

### [`00c29988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29988.md) → [`00c2d2c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d2c4.md) _ZNKSt6__ndk17codecvtIwc9mbstate_tE5do_inERS1_PKcS5_RS5_PwS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fe70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe70.md) [`00c5fe80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe80.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c631c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631c0.md) [`00c63790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63790.md) [`00c637a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c637a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29988.md#insn-00c29a28) · [`00c29a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29988.md#insn-00c29a48) · [`00c29a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29988.md#insn-00c29a58)
- 新版 [`00c2d364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d2c4.md#insn-00c2d364) · [`00c2d384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d2c4.md#insn-00c2d384) · [`00c2d394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d2c4.md#insn-00c2d394)

~~~diff
- 00c29a28 ["INT_ADD", "register:40f0:8", ["const:c29a28:8", "const:4:8"]]
- 00c29a28 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2d364 ["INT_ADD", "register:40f0:8", ["const:c2d364:8", "const:4:8"]]
+ 00c2d364 ["CALL", null, ["callee:00c631c0:8"]]
- 00c29a28 bytes 9ed70094
+ 00c2d364 bytes 97d70094
- 00c29a48 ["INT_ADD", "register:40f0:8", ["const:c29a48:8", "const:4:8"]]
- 00c29a48 ["CALL", null, ["callee:00c63790:8"]]
+ 00c2d384 ["INT_ADD", "register:40f0:8", ["const:c2d384:8", "const:4:8"]]
+ 00c2d384 ["CALL", null, ["callee:00c63790:8"]]
- 00c29a48 bytes 0ad90094
+ 00c2d384 bytes 03d90094
- 00c29a58 ["INT_ADD", "register:40f0:8", ["const:c29a58:8", "const:4:8"]]
- 00c29a58 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2d394 ["INT_ADD", "register:40f0:8", ["const:c2d394:8", "const:4:8"]]
+ 00c2d394 ["CALL", null, ["callee:00c631c0:8"]]
- 00c29a58 bytes 92d70094
+ 00c2d394 bytes 8bd70094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af5679ba6e360f7ffbff2ffed6473f21"></a>

### [`00c29c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29c3c.md) → [`00c2d578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d578.md) _ZNKSt6__ndk17codecvtIwc9mbstate_tE10do_unshiftERS1_PcS4_RS4_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fe60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe60.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c631c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631c0.md) [`00c63780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29c3c.md#insn-00c29c68) · [`00c29c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29c3c.md#insn-00c29c80) · [`00c29c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29c3c.md#insn-00c29c90)
- 新版 [`00c2d5a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d578.md#insn-00c2d5a4) · [`00c2d5bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d578.md#insn-00c2d5bc) · [`00c2d5cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d578.md#insn-00c2d5cc)

~~~diff
- 00c29c68 ["INT_ADD", "register:40f0:8", ["const:c29c68:8", "const:4:8"]]
- 00c29c68 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2d5a4 ["INT_ADD", "register:40f0:8", ["const:c2d5a4:8", "const:4:8"]]
+ 00c2d5a4 ["CALL", null, ["callee:00c631c0:8"]]
- 00c29c68 bytes 0ed70094
+ 00c2d5a4 bytes 07d70094
- 00c29c80 ["INT_ADD", "register:40f0:8", ["const:c29c80:8", "const:4:8"]]
- 00c29c80 ["CALL", null, ["callee:00c63780:8"]]
+ 00c2d5bc ["INT_ADD", "register:40f0:8", ["const:c2d5bc:8", "const:4:8"]]
+ 00c2d5bc ["CALL", null, ["callee:00c63780:8"]]
- 00c29c80 bytes 78d80094
+ 00c2d5bc bytes 71d80094
- 00c29c90 ["INT_ADD", "register:40f0:8", ["const:c29c90:8", "const:4:8"]]
- 00c29c90 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2d5cc ["INT_ADD", "register:40f0:8", ["const:c2d5cc:8", "const:4:8"]]
+ 00c2d5cc ["CALL", null, ["callee:00c631c0:8"]]
- 00c29c90 bytes 04d70094
+ 00c2d5cc bytes fdd60094
~~~


<a id="compare-544a364830c0397093ec77fa3426ea55"></a>

### [`00c29d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29d1c.md) → [`00c2d658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d658.md) _ZNKSt6__ndk17codecvtIwc9mbstate_tE11do_encodingEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fe90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe90.md) [`00c5fea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fea0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c631c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631c0.md) [`00c637b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c637b0.md) [`00c637c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c637c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29d1c.md#insn-00c29d38) · [`00c29d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29d1c.md#insn-00c29d50) · [`00c29d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29d1c.md#insn-00c29d60)
- 新版 [`00c2d674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d658.md#insn-00c2d674) · [`00c2d68c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d658.md#insn-00c2d68c) · [`00c2d69c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d658.md#insn-00c2d69c)

~~~diff
- 00c29d38 ["INT_ADD", "register:40f0:8", ["const:c29d38:8", "const:4:8"]]
- 00c29d38 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2d674 ["INT_ADD", "register:40f0:8", ["const:c2d674:8", "const:4:8"]]
+ 00c2d674 ["CALL", null, ["callee:00c631c0:8"]]
- 00c29d38 bytes dad60094
+ 00c2d674 bytes d3d60094
- 00c29d50 ["INT_ADD", "register:40f0:8", ["const:c29d50:8", "const:4:8"]]
- 00c29d50 ["CALL", null, ["callee:00c637b0:8"]]
+ 00c2d68c ["INT_ADD", "register:40f0:8", ["const:c2d68c:8", "const:4:8"]]
+ 00c2d68c ["CALL", null, ["callee:00c637b0:8"]]
- 00c29d50 bytes 50d80094
+ 00c2d68c bytes 49d80094
- 00c29d60 ["INT_ADD", "register:40f0:8", ["const:c29d60:8", "const:4:8"]]
- 00c29d60 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2d69c ["INT_ADD", "register:40f0:8", ["const:c2d69c:8", "const:4:8"]]
+ 00c2d69c ["CALL", null, ["callee:00c631c0:8"]]
- 00c29d60 bytes d0d60094
+ 00c2d69c bytes c9d60094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58e288a01f7cdcd2f33f9f60f13f7a07"></a>

### [`00c29dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29dec.md) → [`00c2d728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d728.md) _ZNKSt6__ndk17codecvtIwc9mbstate_tE9do_lengthERS1_PKcS5_m

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5feb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5feb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c631c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631c0.md) [`00c637d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c637d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29dec.md#insn-00c29e40) · [`00c29e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29dec.md#insn-00c29e58) · [`00c29e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29dec.md#insn-00c29e68)
- 新版 [`00c2d77c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d728.md#insn-00c2d77c) · [`00c2d794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d728.md#insn-00c2d794) · [`00c2d7a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d728.md#insn-00c2d7a4)

~~~diff
- 00c29e40 ["INT_ADD", "register:40f0:8", ["const:c29e40:8", "const:4:8"]]
- 00c29e40 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2d77c ["INT_ADD", "register:40f0:8", ["const:c2d77c:8", "const:4:8"]]
+ 00c2d77c ["CALL", null, ["callee:00c631c0:8"]]
- 00c29e40 bytes 98d60094
+ 00c2d77c bytes 91d60094
- 00c29e58 ["INT_ADD", "register:40f0:8", ["const:c29e58:8", "const:4:8"]]
- 00c29e58 ["CALL", null, ["callee:00c637d0:8"]]
+ 00c2d794 ["INT_ADD", "register:40f0:8", ["const:c2d794:8", "const:4:8"]]
+ 00c2d794 ["CALL", null, ["callee:00c637d0:8"]]
- 00c29e58 bytes 16d80094
+ 00c2d794 bytes 0fd80094
- 00c29e68 ["INT_ADD", "register:40f0:8", ["const:c29e68:8", "const:4:8"]]
- 00c29e68 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2d7a4 ["INT_ADD", "register:40f0:8", ["const:c2d7a4:8", "const:4:8"]]
+ 00c2d7a4 ["CALL", null, ["callee:00c631c0:8"]]
- 00c29e68 bytes 8ed60094
+ 00c2d7a4 bytes 87d60094
~~~


<a id="compare-5515c84de3cf42f3ef529cba7edc73c7"></a>

### [`00c29ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29ee4.md) → [`00c2d820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d820.md) _ZNKSt6__ndk17codecvtIwc9mbstate_tE13do_max_lengthEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fea0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c631c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631c0.md) [`00c637c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c637c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29ee4.md#insn-00c29f00) · [`00c29f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29ee4.md#insn-00c29f0c) · [`00c29f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29ee4.md#insn-00c29f1c)
- 新版 [`00c2d83c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d820.md#insn-00c2d83c) · [`00c2d848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d820.md#insn-00c2d848) · [`00c2d858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d820.md#insn-00c2d858)

~~~diff
- 00c29f00 ["INT_ADD", "register:40f0:8", ["const:c29f00:8", "const:4:8"]]
- 00c29f00 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2d83c ["INT_ADD", "register:40f0:8", ["const:c2d83c:8", "const:4:8"]]
+ 00c2d83c ["CALL", null, ["callee:00c631c0:8"]]
- 00c29f00 bytes 68d60094
+ 00c2d83c bytes 61d60094
- 00c29f0c ["INT_ADD", "register:40f0:8", ["const:c29f0c:8", "const:4:8"]]
- 00c29f0c ["CALL", null, ["callee:00c637c0:8"]]
+ 00c2d848 ["INT_ADD", "register:40f0:8", ["const:c2d848:8", "const:4:8"]]
+ 00c2d848 ["CALL", null, ["callee:00c637c0:8"]]
- 00c29f0c bytes e5d70094
+ 00c2d848 bytes ded70094
- 00c29f1c ["INT_ADD", "register:40f0:8", ["const:c29f1c:8", "const:4:8"]]
- 00c29f1c ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2d858 ["INT_ADD", "register:40f0:8", ["const:c2d858:8", "const:4:8"]]
+ 00c2d858 ["CALL", null, ["callee:00c631c0:8"]]
- 00c29f1c bytes 61d60094
+ 00c2d858 bytes 5ad60094
~~~


<a id="compare-f92f2b177a395cf2b84d1e4360f058cc"></a>

### [`00c29f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29f5c.md) → [`00c2d898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d898.md) _ZNSt6__ndk17codecvtIDsc9mbstate_tED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fec0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c637e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c637e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29f5c.md#insn-00c29f70)
- 新版 [`00c2d8ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d898.md#insn-00c2d8ac)

~~~diff
- 00c29f70 ["INT_ADD", "register:40f0:8", ["const:c29f70:8", "const:4:8"]]
- 00c29f70 ["CALL", null, ["callee:00c637e0:8"]]
+ 00c2d8ac ["INT_ADD", "register:40f0:8", ["const:c2d8ac:8", "const:4:8"]]
+ 00c2d8ac ["CALL", null, ["callee:00c637e0:8"]]
- 00c29f70 bytes d4d70094
+ 00c2d8ac bytes cdd70094
~~~


<a id="compare-2fc6f574f8f08156eee380f4be07b7ab"></a>

### [`00c29f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29f88.md) → [`00c2d8c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d8c4.md) _ZNKSt6__ndk17codecvtIDsc9mbstate_tE6do_outERS1_PKDsS5_RS5_PcS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c29ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2d92c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d92c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29f88.md#insn-00c29fcc)
- 新版 [`00c2d908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d8c4.md#insn-00c2d908)

~~~diff
- 00c29fcc ["INT_ADD", "register:40f0:8", ["const:c29fcc:8", "const:4:8"]]
- 00c29fcc ["CALL", null, ["callee:00c2d92c:8"]]
+ 00c2d908 ["INT_ADD", "register:40f0:8", ["const:c2d908:8", "const:4:8"]]
+ 00c2d908 ["CALL", null, ["callee:00c2d92c:8"]]
- 00c29fcc bytes 09000094
+ 00c2d908 bytes 09000094
~~~


<a id="compare-5cb138a8c33f9e8e03b99929dc605eff"></a>

### [`00c2a24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a24c.md) → [`00c2db88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2db88.md) _ZNKSt6__ndk17codecvtIDsc9mbstate_tE5do_inERS1_PKcS5_RS5_PDsS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2a2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a2b4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2dbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2dbf0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2a290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a24c.md#insn-00c2a290)
- 新版 [`00c2dbcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2db88.md#insn-00c2dbcc)

~~~diff
- 00c2a290 ["INT_ADD", "register:40f0:8", ["const:c2a290:8", "const:4:8"]]
- 00c2a290 ["CALL", null, ["callee:00c2dbf0:8"]]
+ 00c2dbcc ["INT_ADD", "register:40f0:8", ["const:c2dbcc:8", "const:4:8"]]
+ 00c2dbcc ["CALL", null, ["callee:00c2dbf0:8"]]
- 00c2a290 bytes 09000094
+ 00c2dbcc bytes 09000094
~~~


<a id="compare-563f2f7fe1cf2f95f3f3e123e32bb673"></a>

### [`00c2a798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a798.md) → [`00c2e0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e0d4.md) _ZNSt6__ndk17codecvtIDsDu9mbstate_tED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fed0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c637f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c637f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2a7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a798.md#insn-00c2a7ac)
- 新版 [`00c2e0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e0d4.md#insn-00c2e0e8)

~~~diff
- 00c2a7ac ["INT_ADD", "register:40f0:8", ["const:c2a7ac:8", "const:4:8"]]
- 00c2a7ac ["CALL", null, ["callee:00c637f0:8"]]
+ 00c2e0e8 ["INT_ADD", "register:40f0:8", ["const:c2e0e8:8", "const:4:8"]]
+ 00c2e0e8 ["CALL", null, ["callee:00c637f0:8"]]
- 00c2a7ac bytes c9d50094
+ 00c2e0e8 bytes c2d50094
~~~


<a id="compare-79d1e33fcc8597201349abd9ebd006b5"></a>

### [`00c2a7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a7c4.md) → [`00c2e100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e100.md) _ZNKSt6__ndk17codecvtIDsDu9mbstate_tE6do_outERS1_PKDsS5_RS5_PDuS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c29ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2d92c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d92c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2a808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a7c4.md#insn-00c2a808)
- 新版 [`00c2e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e100.md#insn-00c2e144)

~~~diff
- 00c2a808 ["INT_ADD", "register:40f0:8", ["const:c2a808:8", "const:4:8"]]
- 00c2a808 ["CALL", null, ["callee:00c2d92c:8"]]
+ 00c2e144 ["INT_ADD", "register:40f0:8", ["const:c2e144:8", "const:4:8"]]
+ 00c2e144 ["CALL", null, ["callee:00c2d92c:8"]]
- 00c2a808 bytes fafdff97
+ 00c2e144 bytes fafdff97
~~~


<a id="compare-1a4f3cb804d1fab8a0af739aa37e1a06"></a>

### [`00c2a82c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a82c.md) → [`00c2e168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e168.md) _ZNKSt6__ndk17codecvtIDsDu9mbstate_tE5do_inERS1_PKDuS5_RS5_PDsS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2a2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a2b4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2dbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2dbf0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2a870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a82c.md#insn-00c2a870)
- 新版 [`00c2e1ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e168.md#insn-00c2e1ac)

~~~diff
- 00c2a870 ["INT_ADD", "register:40f0:8", ["const:c2a870:8", "const:4:8"]]
- 00c2a870 ["CALL", null, ["callee:00c2dbf0:8"]]
+ 00c2e1ac ["INT_ADD", "register:40f0:8", ["const:c2e1ac:8", "const:4:8"]]
+ 00c2e1ac ["CALL", null, ["callee:00c2dbf0:8"]]
- 00c2a870 bytes 91feff97
+ 00c2e1ac bytes 91feff97
~~~


<a id="compare-c1a7787318065ca7b598a0384867d0f1"></a>

### [`00c2a8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a8e4.md) → [`00c2e220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e220.md) _ZNSt6__ndk17codecvtIDic9mbstate_tED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fee0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63800.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2a8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a8e4.md#insn-00c2a8f8)
- 新版 [`00c2e234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e220.md#insn-00c2e234)

~~~diff
- 00c2a8f8 ["INT_ADD", "register:40f0:8", ["const:c2a8f8:8", "const:4:8"]]
- 00c2a8f8 ["CALL", null, ["callee:00c63800:8"]]
+ 00c2e234 ["INT_ADD", "register:40f0:8", ["const:c2e234:8", "const:4:8"]]
+ 00c2e234 ["CALL", null, ["callee:00c63800:8"]]
- 00c2a8f8 bytes 7ad50094
+ 00c2e234 bytes 73d50094
~~~


<a id="compare-02cc064aa4165c8d457030948691f1d2"></a>

### [`00c2abc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2abc0.md) → [`00c2e4fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e4fc.md) _ZNKSt6__ndk17codecvtIDic9mbstate_tE5do_inERS1_PKcS5_RS5_PDiS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2ac28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2ac28.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2e564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e564.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2ac04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2abc0.md#insn-00c2ac04)
- 新版 [`00c2e540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e4fc.md#insn-00c2e540)

~~~diff
- 00c2ac04 ["INT_ADD", "register:40f0:8", ["const:c2ac04:8", "const:4:8"]]
- 00c2ac04 ["CALL", null, ["callee:00c2e564:8"]]
+ 00c2e540 ["INT_ADD", "register:40f0:8", ["const:c2e540:8", "const:4:8"]]
+ 00c2e540 ["CALL", null, ["callee:00c2e564:8"]]
- 00c2ac04 bytes 09000094
+ 00c2e540 bytes 09000094
~~~


<a id="compare-b5d6bb06e1385d69deb595ced4b5e63d"></a>

### [`00c2b0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b0a0.md) → [`00c2e9dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e9dc.md) _ZNSt6__ndk17codecvtIDiDu9mbstate_tED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fef0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63810.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2b0b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b0a0.md#insn-00c2b0b4)
- 新版 [`00c2e9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e9dc.md#insn-00c2e9f0)

~~~diff
- 00c2b0b4 ["INT_ADD", "register:40f0:8", ["const:c2b0b4:8", "const:4:8"]]
- 00c2b0b4 ["CALL", null, ["callee:00c63810:8"]]
+ 00c2e9f0 ["INT_ADD", "register:40f0:8", ["const:c2e9f0:8", "const:4:8"]]
+ 00c2e9f0 ["CALL", null, ["callee:00c63810:8"]]
- 00c2b0b4 bytes 8fd30094
+ 00c2e9f0 bytes 88d30094
~~~


<a id="compare-cc6fe525e121b280a829bf473b0df2c0"></a>

### [`00c2b1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b1f4.md) → [`00c2eb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2eb30.md) _ZNKSt6__ndk17codecvtIDiDu9mbstate_tE5do_inERS1_PKDuS5_RS5_PDiS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2ac28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2ac28.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2e564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e564.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2b238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b1f4.md#insn-00c2b238)
- 新版 [`00c2eb74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2eb30.md#insn-00c2eb74)

~~~diff
- 00c2b238 ["INT_ADD", "register:40f0:8", ["const:c2b238:8", "const:4:8"]]
- 00c2b238 ["CALL", null, ["callee:00c2e564:8"]]
+ 00c2eb74 ["INT_ADD", "register:40f0:8", ["const:c2eb74:8", "const:4:8"]]
+ 00c2eb74 ["CALL", null, ["callee:00c2e564:8"]]
- 00c2b238 bytes 7cfeff97
+ 00c2eb74 bytes 7cfeff97
~~~


<a id="compare-f88130782c14ba1b9c30374fba14cac7"></a>

### [`00c2b2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b2ac.md) → [`00c2ebe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2ebe8.md) _ZNKSt6__ndk114__codecvt_utf8IwE6do_outER9mbstate_tPKwS5_RS5_PcS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2aa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2aa38.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2e374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e374.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2b2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b2ac.md#insn-00c2b2f8)
- 新版 [`00c2ec34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2ebe8.md#insn-00c2ec34)

~~~diff
- 00c2b2f8 ["INT_ADD", "register:40f0:8", ["const:c2b2f8:8", "const:4:8"]]
- 00c2b2f8 ["CALL", null, ["callee:00c2e374:8"]]
+ 00c2ec34 ["INT_ADD", "register:40f0:8", ["const:c2ec34:8", "const:4:8"]]
+ 00c2ec34 ["CALL", null, ["callee:00c2e374:8"]]
- 00c2b2f8 bytes d0fdff97
+ 00c2ec34 bytes d0fdff97
~~~


<a id="compare-b5eda74aa2c8f67a0fe15074640f2b3b"></a>

### [`00c2b31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b31c.md) → [`00c2ec58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2ec58.md) _ZNKSt6__ndk114__codecvt_utf8IwE5do_inER9mbstate_tPKcS5_RS5_PwS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2ac28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2ac28.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2e564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e564.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2b368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b31c.md#insn-00c2b368)
- 新版 [`00c2eca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2ec58.md#insn-00c2eca4)

~~~diff
- 00c2b368 ["INT_ADD", "register:40f0:8", ["const:c2b368:8", "const:4:8"]]
- 00c2b368 ["CALL", null, ["callee:00c2e564:8"]]
+ 00c2eca4 ["INT_ADD", "register:40f0:8", ["const:c2eca4:8", "const:4:8"]]
+ 00c2eca4 ["CALL", null, ["callee:00c2e564:8"]]
- 00c2b368 bytes 30feff97
+ 00c2eca4 bytes 30feff97
~~~


<a id="compare-a902e7194f9ba3ff5f81ab766129bde4"></a>

### [`00c2b83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b83c.md) → [`00c2f178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2f/00c2f178.md) _ZNKSt6__ndk114__codecvt_utf8IDiE6do_outER9mbstate_tPKDiS5_RS5_PcS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2aa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2aa38.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2e374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e374.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2b888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b83c.md#insn-00c2b888)
- 新版 [`00c2f1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2f/00c2f178.md#insn-00c2f1c4)

~~~diff
- 00c2b888 ["INT_ADD", "register:40f0:8", ["const:c2b888:8", "const:4:8"]]
- 00c2b888 ["CALL", null, ["callee:00c2e374:8"]]
+ 00c2f1c4 ["INT_ADD", "register:40f0:8", ["const:c2f1c4:8", "const:4:8"]]
+ 00c2f1c4 ["CALL", null, ["callee:00c2e374:8"]]
- 00c2b888 bytes 6cfcff97
+ 00c2f1c4 bytes 6cfcff97
~~~


<a id="compare-334adcdd3f19e61b1d9fa8823c9b0c58"></a>

### [`00c2b8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b8ac.md) → [`00c2f1e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2f/00c2f1e8.md) _ZNKSt6__ndk114__codecvt_utf8IDiE5do_inER9mbstate_tPKcS5_RS5_PDiS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2ac28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2ac28.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2e564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2e/00c2e564.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2b8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b8ac.md#insn-00c2b8f8)
- 新版 [`00c2f234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2f/00c2f1e8.md#insn-00c2f234)

~~~diff
- 00c2b8f8 ["INT_ADD", "register:40f0:8", ["const:c2b8f8:8", "const:4:8"]]
- 00c2b8f8 ["CALL", null, ["callee:00c2e564:8"]]
+ 00c2f234 ["INT_ADD", "register:40f0:8", ["const:c2f234:8", "const:4:8"]]
+ 00c2f234 ["CALL", null, ["callee:00c2e564:8"]]
- 00c2b8f8 bytes ccfcff97
+ 00c2f234 bytes ccfcff97
~~~


<a id="compare-50fe58f902e2bcff7c197282cf4cc559"></a>

### [`00c2c850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2c/00c2c850.md) → [`00c3018c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c3018c.md) _ZNKSt6__ndk120__codecvt_utf8_utf16IwE6do_outER9mbstate_tPKwS5_RS5_PcS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2c8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2c/00c2c8c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c301fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c301fc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2c89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2c/00c2c850.md#insn-00c2c89c)
- 新版 [`00c301d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c3018c.md#insn-00c301d8)

~~~diff
- 00c2c89c ["INT_ADD", "register:40f0:8", ["const:c2c89c:8", "const:4:8"]]
- 00c2c89c ["CALL", null, ["callee:00c301fc:8"]]
+ 00c301d8 ["INT_ADD", "register:40f0:8", ["const:c301d8:8", "const:4:8"]]
+ 00c301d8 ["CALL", null, ["callee:00c301fc:8"]]
- 00c2c89c bytes 09000094
+ 00c301d8 bytes 09000094
~~~


<a id="compare-18d5ebb8e699b03a13ed21e045c9d174"></a>

### [`00c2cae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2c/00c2cae8.md) → [`00c30424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30424.md) _ZNKSt6__ndk120__codecvt_utf8_utf16IwE5do_inER9mbstate_tPKcS5_RS5_PwS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2cb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2c/00c2cb58.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c30494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30494.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2cb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2c/00c2cae8.md#insn-00c2cb34)
- 新版 [`00c30470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30424.md#insn-00c30470)

~~~diff
- 00c2cb34 ["INT_ADD", "register:40f0:8", ["const:c2cb34:8", "const:4:8"]]
- 00c2cb34 ["CALL", null, ["callee:00c30494:8"]]
+ 00c30470 ["INT_ADD", "register:40f0:8", ["const:c30470:8", "const:4:8"]]
+ 00c30470 ["CALL", null, ["callee:00c30494:8"]]
- 00c2cb34 bytes 09000094
+ 00c30470 bytes 09000094
~~~


<a id="compare-1d65b03a378a27cb586bef796c14cb1f"></a>

### [`00c2ce48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2c/00c2ce48.md) → [`00c30784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30784.md) _ZNKSt6__ndk120__codecvt_utf8_utf16IDsE6do_outER9mbstate_tPKDsS5_RS5_PcS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c29ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2d92c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2d92c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2ce94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2c/00c2ce48.md#insn-00c2ce94)
- 新版 [`00c307d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30784.md#insn-00c307d0)

~~~diff
- 00c2ce94 ["INT_ADD", "register:40f0:8", ["const:c2ce94:8", "const:4:8"]]
- 00c2ce94 ["CALL", null, ["callee:00c2d92c:8"]]
+ 00c307d0 ["INT_ADD", "register:40f0:8", ["const:c307d0:8", "const:4:8"]]
+ 00c307d0 ["CALL", null, ["callee:00c2d92c:8"]]
- 00c2ce94 bytes 57f4ff97
+ 00c307d0 bytes 57f4ff97
~~~


<a id="compare-dbde41a1c116cd7520bf3eebb767633f"></a>

### [`00c2ceb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2c/00c2ceb8.md) → [`00c307f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c307f4.md) _ZNKSt6__ndk120__codecvt_utf8_utf16IDsE5do_inER9mbstate_tPKcS5_RS5_PDsS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2a2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a2b4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2dbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2d/00c2dbf0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2cf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2c/00c2ceb8.md#insn-00c2cf04)
- 新版 [`00c30840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c307f4.md#insn-00c30840)

~~~diff
- 00c2cf04 ["INT_ADD", "register:40f0:8", ["const:c2cf04:8", "const:4:8"]]
- 00c2cf04 ["CALL", null, ["callee:00c2dbf0:8"]]
+ 00c30840 ["INT_ADD", "register:40f0:8", ["const:c30840:8", "const:4:8"]]
+ 00c30840 ["CALL", null, ["callee:00c2dbf0:8"]]
- 00c2cf04 bytes ecf4ff97
+ 00c30840 bytes ecf4ff97
~~~


<a id="compare-3d3dd4bd95eb9894d4c4b07ec117a807"></a>

### [`00c2cf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2c/00c2cf8c.md) → [`00c308c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c308c8.md) _ZNKSt6__ndk120__codecvt_utf8_utf16IDiE6do_outER9mbstate_tPKDiS5_RS5_PcS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2c8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2c/00c2c8c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c301fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c301fc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2cfd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2c/00c2cf8c.md#insn-00c2cfd8)
- 新版 [`00c30914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c308c8.md#insn-00c30914)

~~~diff
- 00c2cfd8 ["INT_ADD", "register:40f0:8", ["const:c2cfd8:8", "const:4:8"]]
- 00c2cfd8 ["CALL", null, ["callee:00c301fc:8"]]
+ 00c30914 ["INT_ADD", "register:40f0:8", ["const:c30914:8", "const:4:8"]]
+ 00c30914 ["CALL", null, ["callee:00c301fc:8"]]
- 00c2cfd8 bytes 3afeff97
+ 00c30914 bytes 3afeff97
~~~


<a id="compare-19a22d686eb55c168e01d56d73e10e4e"></a>

### [`00c2cffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2c/00c2cffc.md) → [`00c30938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30938.md) _ZNKSt6__ndk120__codecvt_utf8_utf16IDiE5do_inER9mbstate_tPKcS5_RS5_PDiS7_RS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2cb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2c/00c2cb58.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c30494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30494.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2d048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2c/00c2cffc.md#insn-00c2d048)
- 新版 [`00c30984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30938.md#insn-00c30984)

~~~diff
- 00c2d048 ["INT_ADD", "register:40f0:8", ["const:c2d048:8", "const:4:8"]]
- 00c2d048 ["CALL", null, ["callee:00c30494:8"]]
+ 00c30984 ["INT_ADD", "register:40f0:8", ["const:c30984:8", "const:4:8"]]
+ 00c30984 ["CALL", null, ["callee:00c30494:8"]]
- 00c2d048 bytes c4feff97
+ 00c30984 bytes c4feff97
~~~


<a id="compare-c7be605b1f474870b053f1f832425d79"></a>

### [`00c2d0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d0d0.md) → [`00c30a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30a0c.md) _ZNSt6__ndk116__narrow_to_utf8ILm16EED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5ff00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ff00.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63820.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2d0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d0d0.md#insn-00c2d0e4)
- 新版 [`00c30a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30a0c.md#insn-00c30a20)

~~~diff
- 00c2d0e4 ["INT_ADD", "register:40f0:8", ["const:c2d0e4:8", "const:4:8"]]
- 00c2d0e4 ["CALL", null, ["callee:00c63820:8"]]
+ 00c30a20 ["INT_ADD", "register:40f0:8", ["const:c30a20:8", "const:4:8"]]
+ 00c30a20 ["CALL", null, ["callee:00c63820:8"]]
- 00c2d0e4 bytes 87cb0094
+ 00c30a20 bytes 80cb0094
~~~


<a id="compare-398f35ead4114829a7c54ef653726334"></a>

### [`00c2d0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d0fc.md) → [`00c30a38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30a38.md) _ZNSt6__ndk116__narrow_to_utf8ILm32EED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5ff10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ff10.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63830.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2d110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d0fc.md#insn-00c2d110)
- 新版 [`00c30a4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30a38.md#insn-00c30a4c)

~~~diff
- 00c2d110 ["INT_ADD", "register:40f0:8", ["const:c2d110:8", "const:4:8"]]
- 00c2d110 ["CALL", null, ["callee:00c63830:8"]]
+ 00c30a4c ["INT_ADD", "register:40f0:8", ["const:c30a4c:8", "const:4:8"]]
+ 00c30a4c ["CALL", null, ["callee:00c63830:8"]]
- 00c2d110 bytes 80cb0094
+ 00c30a4c bytes 79cb0094
~~~


<a id="compare-1ad12b935e4d0c9ddf57b5743ea66224"></a>

### [`00c2d128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d128.md) → [`00c30a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30a64.md) _ZNSt6__ndk117__widen_from_utf8ILm16EED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5ff20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ff20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63840.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2d13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d128.md#insn-00c2d13c)
- 新版 [`00c30a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30a64.md#insn-00c30a78)

~~~diff
- 00c2d13c ["INT_ADD", "register:40f0:8", ["const:c2d13c:8", "const:4:8"]]
- 00c2d13c ["CALL", null, ["callee:00c63840:8"]]
+ 00c30a78 ["INT_ADD", "register:40f0:8", ["const:c30a78:8", "const:4:8"]]
+ 00c30a78 ["CALL", null, ["callee:00c63840:8"]]
- 00c2d13c bytes 79cb0094
+ 00c30a78 bytes 72cb0094
~~~


<a id="compare-acc0822187c8088656ec0ad2ff3914a1"></a>

### [`00c2d154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d154.md) → [`00c30a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30a90.md) _ZNSt6__ndk117__widen_from_utf8ILm32EED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5ff30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ff30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63850.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2d168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d154.md#insn-00c2d168)
- 新版 [`00c30aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30a90.md#insn-00c30aa4)

~~~diff
- 00c2d168 ["INT_ADD", "register:40f0:8", ["const:c2d168:8", "const:4:8"]]
- 00c2d168 ["CALL", null, ["callee:00c63850:8"]]
+ 00c30aa4 ["INT_ADD", "register:40f0:8", ["const:c30aa4:8", "const:4:8"]]
+ 00c30aa4 ["CALL", null, ["callee:00c63850:8"]]
- 00c2d168 bytes 72cb0094
+ 00c30aa4 bytes 6bcb0094
~~~


<a id="compare-51fc8372d4c53c17ccfd0e8933bedcbc"></a>

### [`00c2d22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d22c.md) → [`00c30b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30b68.md) _ZNSt6__ndk18numpunctIcED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5ff50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ff50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63870.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2d240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d22c.md#insn-00c2d240)
- 新版 [`00c30b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30b68.md#insn-00c30b7c)

~~~diff
- 00c2d240 ["INT_ADD", "register:40f0:8", ["const:c2d240:8", "const:4:8"]]
- 00c2d240 ["CALL", null, ["callee:00c63870:8"]]
+ 00c30b7c ["INT_ADD", "register:40f0:8", ["const:c30b7c:8", "const:4:8"]]
+ 00c30b7c ["CALL", null, ["callee:00c63870:8"]]
- 00c2d240 bytes 44cb0094
+ 00c30b7c bytes 3dcb0094
~~~


<a id="compare-54263db1ad52446714e07ea3e3d23014"></a>

### [`00c2d2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d2a8.md) → [`00c30be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30be4.md) _ZNSt6__ndk18numpunctIwED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5ff70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ff70.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63890.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2d2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d2a8.md#insn-00c2d2bc)
- 新版 [`00c30bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30be4.md#insn-00c30bf8)

~~~diff
- 00c2d2bc ["INT_ADD", "register:40f0:8", ["const:c2d2bc:8", "const:4:8"]]
- 00c2d2bc ["CALL", null, ["callee:00c63890:8"]]
+ 00c30bf8 ["INT_ADD", "register:40f0:8", ["const:c30bf8:8", "const:4:8"]]
+ 00c30bf8 ["CALL", null, ["callee:00c63890:8"]]
- 00c2d2bc bytes 2dcb0094
+ 00c30bf8 bytes 26cb0094
~~~


<a id="compare-853e604de1ca103cf421beff8d65c605"></a>

### [`00c2d3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d3a8.md) → [`00c30ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30ce4.md) FUN_00c30ce4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00c2f56c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f56c.md) [`00c2f678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f678.md) [`00c2f784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f784.md) [`00c2f890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f890.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5f330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f330.md)
- 新版 呼出元 4件 [`00c32ea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32ea8.md) [`00c32fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32fb4.md) [`00c330c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c330c0.md) [`00c331cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c331cc.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`006d9b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9b98.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c62c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2d3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d3a8.md#insn-00c2d3c8) · [`00c2d41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d3a8.md#insn-00c2d41c) · [`00c2d43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d3a8.md#insn-00c2d43c)
- 新版 [`00c30d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30ce4.md#insn-00c30d04) · [`00c30d58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30ce4.md#insn-00c30d58) · [`00c30d78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30ce4.md#insn-00c30d78)

~~~diff
- 00c2d3c8 ["INT_ADD", "register:40f0:8", ["const:c2d3c8:8", "const:4:8"]]
- 00c2d3c8 ["CALL", null, ["callee:00c62c50:8"]]
+ 00c30d04 ["INT_ADD", "register:40f0:8", ["const:c30d04:8", "const:4:8"]]
+ 00c30d04 ["CALL", null, ["callee:00c62c50:8"]]
- 00c2d3c8 bytes dac70094
+ 00c30d04 bytes d3c70094
- 00c2d41c ["INT_ADD", "register:40f0:8", ["const:c2d41c:8", "const:4:8"]]
- 00c2d41c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00c30d58 ["INT_ADD", "register:40f0:8", ["const:c30d58:8", "const:4:8"]]
+ 00c30d58 ["CALL", null, ["callee:00c5cae0:8"]]
- 00c2d41c bytes 69af0094
+ 00c30d58 bytes 62af0094
- 00c2d43c ["INT_ADD", "register:40f0:8", ["const:c2d43c:8", "const:4:8"]]
- 00c2d43c ["CALL", null, ["callee:00c5cb90:8"]]
+ 00c30d78 ["INT_ADD", "register:40f0:8", ["const:c30d78:8", "const:4:8"]]
+ 00c30d78 ["CALL", null, ["callee:00c5cb90:8"]]
- 00c2d43c bytes 8daf0094
+ 00c30d78 bytes 86af0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d89aa8f6f044864c0444d49bd6d098fc"></a>

### [`00c2d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d880.md) → [`00c311bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c311bc.md) _ZNSt6__ndk115numpunct_bynameIcED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5ffa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ffa0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c638c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c638c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2d894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d880.md#insn-00c2d894)
- 新版 [`00c311d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c311bc.md#insn-00c311d0)

~~~diff
- 00c2d894 ["INT_ADD", "register:40f0:8", ["const:c2d894:8", "const:4:8"]]
- 00c2d894 ["CALL", null, ["callee:00c638c0:8"]]
+ 00c311d0 ["INT_ADD", "register:40f0:8", ["const:c311d0:8", "const:4:8"]]
+ 00c311d0 ["CALL", null, ["callee:00c638c0:8"]]
- 00c2d894 bytes c3c90094
+ 00c311d0 bytes bcc90094
~~~


<a id="compare-9d03b3f21367df5f89205531a5bd48fc"></a>

### [`00c2d8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d8ac.md) → [`00c311e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c311e8.md) FUN_00c311e8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00c2d938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d938.md) [`00c34a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c34/00c34a94.md) [`00c35790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35790.md) · 呼出先 1件 [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md)
- 新版 呼出元 3件 [`00c31274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31274.md) [`00c383d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c38/00c383d0.md) [`00c390cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c390cc.md) · 呼出先 1件 [`00c61e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2d8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d8ac.md#insn-00c2d8c0)
- 新版 [`00c311fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c311e8.md#insn-00c311fc)

~~~diff
- 00c2d8c0 ["INT_ADD", "register:40f0:8", ["const:c2d8c0:8", "const:4:8"]]
- 00c2d8c0 ["CALL", null, ["callee:00c61e20:8"]]
+ 00c311fc ["INT_ADD", "register:40f0:8", ["const:c311fc:8", "const:4:8"]]
+ 00c311fc ["CALL", null, ["callee:00c61e20:8"]]
- 00c2d8c0 bytes 10c30094
+ 00c311fc bytes 09c30094
~~~


<a id="compare-cd6a069ee3d04b8a171aa9921fd04abf"></a>

### [`00c2dbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2dbb8.md) → [`00c314f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c314f4.md) _ZNSt6__ndk115numpunct_bynameIwED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5ffc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ffc0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c638e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c638e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2dbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2dbb8.md#insn-00c2dbcc)
- 新版 [`00c31508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c314f4.md#insn-00c31508)

~~~diff
- 00c2dbcc ["INT_ADD", "register:40f0:8", ["const:c2dbcc:8", "const:4:8"]]
- 00c2dbcc ["CALL", null, ["callee:00c638e0:8"]]
+ 00c31508 ["INT_ADD", "register:40f0:8", ["const:c31508:8", "const:4:8"]]
+ 00c31508 ["CALL", null, ["callee:00c638e0:8"]]
- 00c2dbcc bytes fdc80094
+ 00c31508 bytes f6c80094
~~~


<a id="compare-fd79fc2df5231887a0480a4bc499ea78"></a>

### [`00c2fa94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2fa94.md) → [`00c333d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c333d0.md) _ZNSt6__ndk110__time_getD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5fff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fff0.md) · 呼出先 1件 [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md)
- 新版 呼出元 1件 [`00c63910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63910.md) · 呼出先 1件 [`00c61e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2faa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2fa94.md#insn-00c2faa4)
- 新版 [`00c333e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c333d0.md#insn-00c333e0)

~~~diff
- 00c2faa4 ["INT_ADD", "register:40f0:8", ["const:c2faa4:8", "const:4:8"]]
- 00c2faa4 ["CALL", null, ["callee:00c61e20:8"]]
+ 00c333e0 ["INT_ADD", "register:40f0:8", ["const:c333e0:8", "const:4:8"]]
+ 00c333e0 ["CALL", null, ["callee:00c61e20:8"]]
- 00c2faa4 bytes 97ba0094
+ 00c333e0 bytes 90ba0094
~~~


<a id="compare-488f283d07072f45356a7db932a5cd61"></a>

### [`00c300a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c30/00c300a0.md) → [`00c339dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c339dc.md) FUN_00c339dc

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2fab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2fab8.md) · 呼出先 3件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md) [`00c5f2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2b0.md)
- 新版 呼出元 1件 [`00c333f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c333f4.md) · 呼出先 3件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md) [`00c62bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62bd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c30100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c30/00c300a0.md#insn-00c30100) · [`00c30110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c30/00c300a0.md#insn-00c30110) · [`00c301a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c30/00c300a0.md#insn-00c301a4)
- 新版 [`00c33a3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c339dc.md#insn-00c33a3c) · [`00c33a4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c339dc.md#insn-00c33a4c) · [`00c33ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c339dc.md#insn-00c33ae0)

~~~diff
- 00c30100 ["INT_ADD", "register:40f0:8", ["const:c30100:8", "const:4:8"]]
- 00c30100 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c33a3c ["INT_ADD", "register:40f0:8", ["const:c33a3c:8", "const:4:8"]]
+ 00c33a3c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c30100 bytes 94ac0094
+ 00c33a3c bytes 8dac0094
- 00c30110 ["INT_ADD", "register:40f0:8", ["const:c30110:8", "const:4:8"]]
- 00c30110 ["CALL", null, ["callee:00c62bd0:8"]]
+ 00c33a4c ["INT_ADD", "register:40f0:8", ["const:c33a4c:8", "const:4:8"]]
+ 00c33a4c ["CALL", null, ["callee:00c62bd0:8"]]
- 00c30110 bytes 68bc0094
+ 00c33a4c bytes 61bc0094
- 00c301a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c301a4 ["INT_ADD", "register:40f0:8", ["const:c301a4:8", "const:4:8"]]
- 00c301a4 ["CALLIND", null, ["register:0:8"]]
+ 00c33ae0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c33ae0 ["INT_ADD", "register:40f0:8", ["const:c33ae0:8", "const:4:8"]]
+ 00c33ae0 ["CALLIND", null, ["register:0:8"]]
- 00c301a4 bytes 00013fd6
+ 00c33ae0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-930658210ed58c774dfb5dbe2f43e9fc"></a>

### [`00c31a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31a58.md) → [`00c35394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c35/00c35394.md) FUN_00c35394

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c303b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c30/00c303b0.md) · 呼出先 3件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md) [`00c5f2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2b0.md)
- 新版 呼出元 1件 [`00c33cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c33cec.md) · 呼出先 3件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md) [`00c62bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62bd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c31ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31a58.md#insn-00c31ab8) · [`00c31ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31a58.md#insn-00c31ac8) · [`00c31b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31a58.md#insn-00c31b70)
- 新版 [`00c353f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c35/00c35394.md#insn-00c353f4) · [`00c35404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c35/00c35394.md#insn-00c35404) · [`00c354ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c35/00c35394.md#insn-00c354ac)

~~~diff
- 00c31ab8 ["INT_ADD", "register:40f0:8", ["const:c31ab8:8", "const:4:8"]]
- 00c31ab8 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c353f4 ["INT_ADD", "register:40f0:8", ["const:c353f4:8", "const:4:8"]]
+ 00c353f4 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c31ab8 bytes 26a60094
+ 00c353f4 bytes 1fa60094
- 00c31ac8 ["INT_ADD", "register:40f0:8", ["const:c31ac8:8", "const:4:8"]]
- 00c31ac8 ["CALL", null, ["callee:00c62bd0:8"]]
+ 00c35404 ["INT_ADD", "register:40f0:8", ["const:c35404:8", "const:4:8"]]
+ 00c35404 ["CALL", null, ["callee:00c62bd0:8"]]
- 00c31ac8 bytes fab50094
+ 00c35404 bytes f3b50094
- 00c31b70 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c31b70 ["INT_ADD", "register:40f0:8", ["const:c31b70:8", "const:4:8"]]
- 00c31b70 ["CALLIND", null, ["register:0:8"]]
+ 00c354ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c354ac ["INT_ADD", "register:40f0:8", ["const:c354ac:8", "const:4:8"]]
+ 00c354ac ["CALLIND", null, ["register:0:8"]]
- 00c31b70 bytes 00013fd6
+ 00c354ac bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea5df806f94c025356cf64040d44aa63"></a>

### [`00c35f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35f44.md) → [`00c39880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39880.md) FUN_00c39880

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c35f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35f44.md#insn-00c35f58)
- 新版 [`00c39894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39880.md#insn-00c39894)

~~~diff
- 00c35f58 ["INT_ADD", "register:40f0:8", ["const:c35f58:8", "const:4:8"]]
- 00c35f58 ["CALL", null, ["callee:00c5f4d0:8"]]
+ 00c39894 ["INT_ADD", "register:40f0:8", ["const:c39894:8", "const:4:8"]]
+ 00c39894 ["CALL", null, ["callee:00c5f4d0:8"]]
- 00c35f58 bytes 16970094
+ 00c39894 bytes 0f970094
~~~


<a id="compare-064b177972554fce62082fa58cd88ab5"></a>

### [`00c35f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35f70.md) → [`00c398ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c398ac.md) FUN_00c398ac

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fa90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fa90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c633b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c633b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c35f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35f70.md#insn-00c35f84)
- 新版 [`00c398c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c398ac.md#insn-00c398c0)

~~~diff
- 00c35f84 ["INT_ADD", "register:40f0:8", ["const:c35f84:8", "const:4:8"]]
- 00c35f84 ["CALL", null, ["callee:00c633b0:8"]]
+ 00c398c0 ["INT_ADD", "register:40f0:8", ["const:c398c0:8", "const:4:8"]]
+ 00c398c0 ["CALL", null, ["callee:00c633b0:8"]]
- 00c35f84 bytes c3a60094
+ 00c398c0 bytes bca60094
~~~


<a id="compare-55c7243f06adf352a25b4e8db603b1c7"></a>

### [`00c35f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35f9c.md) → [`00c398d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c398d8.md) FUN_00c398d8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fab0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c633d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c633d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c35fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35f9c.md#insn-00c35fb0)
- 新版 [`00c398ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c398d8.md#insn-00c398ec)

~~~diff
- 00c35fb0 ["INT_ADD", "register:40f0:8", ["const:c35fb0:8", "const:4:8"]]
- 00c35fb0 ["CALL", null, ["callee:00c633d0:8"]]
+ 00c398ec ["INT_ADD", "register:40f0:8", ["const:c398ec:8", "const:4:8"]]
+ 00c398ec ["CALL", null, ["callee:00c633d0:8"]]
- 00c35fb0 bytes c0a60094
+ 00c398ec bytes b9a60094
~~~


<a id="compare-a8d4a5e919b141832455a2473a2f87c5"></a>

### [`00c35fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35fc8.md) → [`00c39904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39904.md) FUN_00c39904

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c35fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35fc8.md#insn-00c35fdc)
- 新版 [`00c39918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39904.md#insn-00c39918)

~~~diff
- 00c35fdc ["INT_ADD", "register:40f0:8", ["const:c35fdc:8", "const:4:8"]]
- 00c35fdc ["CALL", null, ["callee:00c5f4d0:8"]]
+ 00c39918 ["INT_ADD", "register:40f0:8", ["const:c39918:8", "const:4:8"]]
+ 00c39918 ["CALL", null, ["callee:00c5f4d0:8"]]
- 00c35fdc bytes f5960094
+ 00c39918 bytes ee960094
~~~


<a id="compare-8df8df884c060cc3790ae3b10df5d099"></a>

### [`00c35ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35ff4.md) → [`00c39930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39930.md) FUN_00c39930

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35ff4.md#insn-00c36008)
- 新版 [`00c39944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39930.md#insn-00c39944)

~~~diff
- 00c36008 ["INT_ADD", "register:40f0:8", ["const:c36008:8", "const:4:8"]]
- 00c36008 ["CALL", null, ["callee:00c5f4d0:8"]]
+ 00c39944 ["INT_ADD", "register:40f0:8", ["const:c39944:8", "const:4:8"]]
+ 00c39944 ["CALL", null, ["callee:00c5f4d0:8"]]
- 00c36008 bytes ea960094
+ 00c39944 bytes e3960094
~~~


<a id="compare-37b24da82e99d6928331a0399d3e615c"></a>

### [`00c36020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36020.md) → [`00c3995c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c3995c.md) FUN_00c3995c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fa90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fa90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c633b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c633b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36020.md#insn-00c36034)
- 新版 [`00c39970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c3995c.md#insn-00c39970)

~~~diff
- 00c36034 ["INT_ADD", "register:40f0:8", ["const:c36034:8", "const:4:8"]]
- 00c36034 ["CALL", null, ["callee:00c633b0:8"]]
+ 00c39970 ["INT_ADD", "register:40f0:8", ["const:c39970:8", "const:4:8"]]
+ 00c39970 ["CALL", null, ["callee:00c633b0:8"]]
- 00c36034 bytes 97a60094
+ 00c39970 bytes 90a60094
~~~


<a id="compare-0861dd15e52234352f11e564d5d14464"></a>

### [`00c3604c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3604c.md) → [`00c39988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39988.md) FUN_00c39988

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fa90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fa90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c633b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c633b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3604c.md#insn-00c36060)
- 新版 [`00c3999c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39988.md#insn-00c3999c)

~~~diff
- 00c36060 ["INT_ADD", "register:40f0:8", ["const:c36060:8", "const:4:8"]]
- 00c36060 ["CALL", null, ["callee:00c633b0:8"]]
+ 00c3999c ["INT_ADD", "register:40f0:8", ["const:c3999c:8", "const:4:8"]]
+ 00c3999c ["CALL", null, ["callee:00c633b0:8"]]
- 00c36060 bytes 8ca60094
+ 00c3999c bytes 85a60094
~~~


<a id="compare-a9f8d25564be55c2ff724d87cc009ebb"></a>

### [`00c36078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36078.md) → [`00c399b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c399b4.md) FUN_00c399b4

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fab0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c633d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c633d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36078.md#insn-00c3608c)
- 新版 [`00c399c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c399b4.md#insn-00c399c8)

~~~diff
- 00c3608c ["INT_ADD", "register:40f0:8", ["const:c3608c:8", "const:4:8"]]
- 00c3608c ["CALL", null, ["callee:00c633d0:8"]]
+ 00c399c8 ["INT_ADD", "register:40f0:8", ["const:c399c8:8", "const:4:8"]]
+ 00c399c8 ["CALL", null, ["callee:00c633d0:8"]]
- 00c3608c bytes 89a60094
+ 00c399c8 bytes 82a60094
~~~


<a id="compare-508aecd8823e85ff12c01a46f65407b0"></a>

### [`00c360a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c360a4.md) → [`00c399e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c399e0.md) FUN_00c399e0

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fab0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c633d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c633d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c360b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c360a4.md#insn-00c360b8)
- 新版 [`00c399f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c399e0.md#insn-00c399f4)

~~~diff
- 00c360b8 ["INT_ADD", "register:40f0:8", ["const:c360b8:8", "const:4:8"]]
- 00c360b8 ["CALL", null, ["callee:00c633d0:8"]]
+ 00c399f4 ["INT_ADD", "register:40f0:8", ["const:c399f4:8", "const:4:8"]]
+ 00c399f4 ["CALL", null, ["callee:00c633d0:8"]]
- 00c360b8 bytes 7ea60094
+ 00c399f4 bytes 77a60094
~~~


<a id="compare-c356b9db1a26f1bcd3c5c94f9d9b03ef"></a>

### [`00c36190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36190.md) → [`00c39acc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39acc.md) FUN_00c39acc

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c361a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36190.md#insn-00c361a4)
- 新版 [`00c39ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39acc.md#insn-00c39ae0)

~~~diff
- 00c361a4 ["INT_ADD", "register:40f0:8", ["const:c361a4:8", "const:4:8"]]
- 00c361a4 ["CALL", null, ["callee:00c5f4d0:8"]]
+ 00c39ae0 ["INT_ADD", "register:40f0:8", ["const:c39ae0:8", "const:4:8"]]
+ 00c39ae0 ["CALL", null, ["callee:00c5f4d0:8"]]
- 00c361a4 bytes 83960094
+ 00c39ae0 bytes 7c960094
~~~


<a id="compare-d16491abb1fb26d1aa91a1801aca4aea"></a>

### [`00c361bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c361bc.md) → [`00c39af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39af8.md) FUN_00c39af8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fab0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c633d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c633d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c361d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c361bc.md#insn-00c361d0)
- 新版 [`00c39b0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39af8.md#insn-00c39b0c)

~~~diff
- 00c361d0 ["INT_ADD", "register:40f0:8", ["const:c361d0:8", "const:4:8"]]
- 00c361d0 ["CALL", null, ["callee:00c633d0:8"]]
+ 00c39b0c ["INT_ADD", "register:40f0:8", ["const:c39b0c:8", "const:4:8"]]
+ 00c39b0c ["CALL", null, ["callee:00c633d0:8"]]
- 00c361d0 bytes 38a60094
+ 00c39b0c bytes 31a60094
~~~


<a id="compare-4488994cfc71b40e24e35a6ce43993d2"></a>

### [`00c361e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c361e8.md) → [`00c39b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39b24.md) FUN_00c39b24

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fa90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fa90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c633b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c633b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c361fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c361e8.md#insn-00c361fc)
- 新版 [`00c39b38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39b24.md#insn-00c39b38)

~~~diff
- 00c361fc ["INT_ADD", "register:40f0:8", ["const:c361fc:8", "const:4:8"]]
- 00c361fc ["CALL", null, ["callee:00c633b0:8"]]
+ 00c39b38 ["INT_ADD", "register:40f0:8", ["const:c39b38:8", "const:4:8"]]
+ 00c39b38 ["CALL", null, ["callee:00c633b0:8"]]
- 00c361fc bytes 25a60094
+ 00c39b38 bytes 1ea60094
~~~


<a id="compare-a1657f88eb1ff12cf4fd4b671003b4f5"></a>

### [`00c36214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36214.md) → [`00c39b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39b50.md) FUN_00c39b50

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36214.md#insn-00c36228)
- 新版 [`00c39b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39b50.md#insn-00c39b64)

~~~diff
- 00c36228 ["INT_ADD", "register:40f0:8", ["const:c36228:8", "const:4:8"]]
- 00c36228 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c39b64 ["INT_ADD", "register:40f0:8", ["const:c39b64:8", "const:4:8"]]
+ 00c39b64 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c36228 bytes 028d0094
+ 00c39b64 bytes fb8c0094
~~~


<a id="compare-062e1a86d11eeee8fcf7219d2e05fe66"></a>

### [`00c36240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36240.md) → [`00c39b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39b7c.md) FUN_00c39b7c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36240.md#insn-00c36254)
- 新版 [`00c39b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39b7c.md#insn-00c39b90)

~~~diff
- 00c36254 ["INT_ADD", "register:40f0:8", ["const:c36254:8", "const:4:8"]]
- 00c36254 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c39b90 ["INT_ADD", "register:40f0:8", ["const:c39b90:8", "const:4:8"]]
+ 00c39b90 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c36254 bytes f78c0094
+ 00c39b90 bytes f08c0094
~~~


<a id="compare-99efd9864f89aa2387daef342adb218f"></a>

### [`00c3626c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3626c.md) → [`00c39ba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39ba8.md) FUN_00c39ba8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3626c.md#insn-00c36280)
- 新版 [`00c39bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39ba8.md#insn-00c39bbc)

~~~diff
- 00c36280 ["INT_ADD", "register:40f0:8", ["const:c36280:8", "const:4:8"]]
- 00c36280 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c39bbc ["INT_ADD", "register:40f0:8", ["const:c39bbc:8", "const:4:8"]]
+ 00c39bbc ["CALL", null, ["callee:00c5cf50:8"]]
- 00c36280 bytes ec8c0094
+ 00c39bbc bytes e58c0094
~~~


<a id="compare-425fda2b433570989463c80d228c6588"></a>

### [`00c36298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36298.md) → [`00c39bd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39bd4.md) FUN_00c39bd4

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c362ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36298.md#insn-00c362ac)
- 新版 [`00c39be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39bd4.md#insn-00c39be8)

~~~diff
- 00c362ac ["INT_ADD", "register:40f0:8", ["const:c362ac:8", "const:4:8"]]
- 00c362ac ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c39be8 ["INT_ADD", "register:40f0:8", ["const:c39be8:8", "const:4:8"]]
+ 00c39be8 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c362ac bytes e18c0094
+ 00c39be8 bytes da8c0094
~~~


<a id="compare-fd05542218f39439bee47bba67b1610a"></a>

### [`00c362cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c362cc.md) → [`00c39c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39c08.md) FUN_00c39c08

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c362e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c362cc.md#insn-00c362e0)
- 新版 [`00c39c1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39c08.md#insn-00c39c1c)

~~~diff
- 00c362e0 ["INT_ADD", "register:40f0:8", ["const:c362e0:8", "const:4:8"]]
- 00c362e0 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c39c1c ["INT_ADD", "register:40f0:8", ["const:c39c1c:8", "const:4:8"]]
+ 00c39c1c ["CALL", null, ["callee:00c5cf50:8"]]
- 00c362e0 bytes d48c0094
+ 00c39c1c bytes cd8c0094
~~~


<a id="compare-61fb575ed5e3912e4e3404c5271ea427"></a>

### [`00c36300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36300.md) → [`00c39c3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39c3c.md) FUN_00c39c3c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36300.md#insn-00c36314)
- 新版 [`00c39c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39c3c.md#insn-00c39c50)

~~~diff
- 00c36314 ["INT_ADD", "register:40f0:8", ["const:c36314:8", "const:4:8"]]
- 00c36314 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c39c50 ["INT_ADD", "register:40f0:8", ["const:c39c50:8", "const:4:8"]]
+ 00c39c50 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c36314 bytes c78c0094
+ 00c39c50 bytes c08c0094
~~~


<a id="compare-7bb184322cec8e27c5d8b107cb143ccf"></a>

### [`00c3632c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3632c.md) → [`00c39c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39c68.md) FUN_00c39c68

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c37f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37f60.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c3b89c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b89c.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3632c.md#insn-00c36344)
- 新版 [`00c39c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39c68.md#insn-00c39c80)

~~~diff
- 00c36344 ["INT_ADD", "register:40f0:8", ["const:c36344:8", "const:4:8"]]
- 00c36344 ["CALL", null, ["callee:00c3b89c:8"]]
+ 00c39c80 ["INT_ADD", "register:40f0:8", ["const:c39c80:8", "const:4:8"]]
+ 00c39c80 ["CALL", null, ["callee:00c3b89c:8"]]
- 00c36344 bytes 07070094
+ 00c39c80 bytes 07070094
~~~


<a id="compare-192aa2aba182018ae2800990f876df3f"></a>

### [`00c3635c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3635c.md) → [`00c39c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39c98.md) FUN_00c39c98

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c37f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37f60.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c3b89c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b89c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3635c.md#insn-00c36374) · [`00c3637c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3635c.md#insn-00c3637c)
- 新版 [`00c39cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39c98.md#insn-00c39cb0) · [`00c39cb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39c98.md#insn-00c39cb8)

~~~diff
- 00c36374 ["INT_ADD", "register:40f0:8", ["const:c36374:8", "const:4:8"]]
- 00c36374 ["CALL", null, ["callee:00c3b89c:8"]]
+ 00c39cb0 ["INT_ADD", "register:40f0:8", ["const:c39cb0:8", "const:4:8"]]
+ 00c39cb0 ["CALL", null, ["callee:00c3b89c:8"]]
- 00c36374 bytes fb060094
+ 00c39cb0 bytes fb060094
- 00c3637c ["INT_ADD", "register:40f0:8", ["const:c3637c:8", "const:4:8"]]
- 00c3637c ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c39cb8 ["INT_ADD", "register:40f0:8", ["const:c39cb8:8", "const:4:8"]]
+ 00c39cb8 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c3637c bytes ad8c0094
+ 00c39cb8 bytes a68c0094
~~~


<a id="compare-49b531ee914361a3dbf28f7067457146"></a>

### [`00c36448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36448.md) → [`00c39d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39d84.md) FUN_00c39d84

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c38190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38190.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c3bacc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bacc.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36448.md#insn-00c36460)
- 新版 [`00c39d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39d84.md#insn-00c39d9c)

~~~diff
- 00c36460 ["INT_ADD", "register:40f0:8", ["const:c36460:8", "const:4:8"]]
- 00c36460 ["CALL", null, ["callee:00c3bacc:8"]]
+ 00c39d9c ["INT_ADD", "register:40f0:8", ["const:c39d9c:8", "const:4:8"]]
+ 00c39d9c ["CALL", null, ["callee:00c3bacc:8"]]
- 00c36460 bytes 4c070094
+ 00c39d9c bytes 4c070094
~~~


<a id="compare-75603842d9f50e89274e7503820f78f5"></a>

### [`00c36478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36478.md) → [`00c39db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39db4.md) FUN_00c39db4

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c38190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38190.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c3bacc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bacc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36478.md#insn-00c36490) · [`00c36498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36478.md#insn-00c36498)
- 新版 [`00c39dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39db4.md#insn-00c39dcc) · [`00c39dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39db4.md#insn-00c39dd4)

~~~diff
- 00c36490 ["INT_ADD", "register:40f0:8", ["const:c36490:8", "const:4:8"]]
- 00c36490 ["CALL", null, ["callee:00c3bacc:8"]]
+ 00c39dcc ["INT_ADD", "register:40f0:8", ["const:c39dcc:8", "const:4:8"]]
+ 00c39dcc ["CALL", null, ["callee:00c3bacc:8"]]
- 00c36490 bytes 40070094
+ 00c39dcc bytes 40070094
- 00c36498 ["INT_ADD", "register:40f0:8", ["const:c36498:8", "const:4:8"]]
- 00c36498 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c39dd4 ["INT_ADD", "register:40f0:8", ["const:c39dd4:8", "const:4:8"]]
+ 00c39dd4 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c36498 bytes 668c0094
+ 00c39dd4 bytes 5f8c0094
~~~


<a id="compare-ae5adbd19291019cd89dadf4b82e7eb8"></a>

### [`00c36564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36564.md) → [`00c39ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39ea0.md) FUN_00c39ea0

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c60080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60080.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md) [`00c639a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3657c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36564.md#insn-00c3657c) · [`00c36584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36564.md#insn-00c36584)
- 新版 [`00c39eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39ea0.md#insn-00c39eb8) · [`00c39ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39ea0.md#insn-00c39ec0)

~~~diff
- 00c3657c ["INT_ADD", "register:40f0:8", ["const:c3657c:8", "const:4:8"]]
- 00c3657c ["CALL", null, ["callee:00c639a0:8"]]
+ 00c39eb8 ["INT_ADD", "register:40f0:8", ["const:c39eb8:8", "const:4:8"]]
+ 00c39eb8 ["CALL", null, ["callee:00c639a0:8"]]
- 00c3657c bytes c1a60094
+ 00c39eb8 bytes baa60094
- 00c36584 ["INT_ADD", "register:40f0:8", ["const:c36584:8", "const:4:8"]]
- 00c36584 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c39ec0 ["INT_ADD", "register:40f0:8", ["const:c39ec0:8", "const:4:8"]]
+ 00c39ec0 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c36584 bytes 2b8c0094
+ 00c39ec0 bytes 248c0094
~~~


<a id="compare-6b9f785330bfc71ad746adffe2127c7d"></a>

### [`00c3659c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3659c.md) → [`00c39ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39ed8.md) FUN_00c39ed8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c60080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60080.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md) [`00c639a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c365b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3659c.md#insn-00c365b4) · [`00c365bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3659c.md#insn-00c365bc)
- 新版 [`00c39ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39ed8.md#insn-00c39ef0) · [`00c39ef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39ed8.md#insn-00c39ef8)

~~~diff
- 00c365b4 ["INT_ADD", "register:40f0:8", ["const:c365b4:8", "const:4:8"]]
- 00c365b4 ["CALL", null, ["callee:00c639a0:8"]]
+ 00c39ef0 ["INT_ADD", "register:40f0:8", ["const:c39ef0:8", "const:4:8"]]
+ 00c39ef0 ["CALL", null, ["callee:00c639a0:8"]]
- 00c365b4 bytes b3a60094
+ 00c39ef0 bytes aca60094
- 00c365bc ["INT_ADD", "register:40f0:8", ["const:c365bc:8", "const:4:8"]]
- 00c365bc ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c39ef8 ["INT_ADD", "register:40f0:8", ["const:c39ef8:8", "const:4:8"]]
+ 00c39ef8 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c365bc bytes 1d8c0094
+ 00c39ef8 bytes 168c0094
~~~


<a id="compare-0d3da713e35f5242d4db5cc7270d3135"></a>

### [`00c365d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c365d4.md) → [`00c39f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39f10.md) FUN_00c39f10

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c60080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60080.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md) [`00c639a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c365ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c365d4.md#insn-00c365ec)
- 新版 [`00c39f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39f10.md#insn-00c39f28)

~~~diff
- 00c365ec ["INT_ADD", "register:40f0:8", ["const:c365ec:8", "const:4:8"]]
- 00c365ec ["CALL", null, ["callee:00c639a0:8"]]
+ 00c39f28 ["INT_ADD", "register:40f0:8", ["const:c39f28:8", "const:4:8"]]
+ 00c39f28 ["CALL", null, ["callee:00c639a0:8"]]
- 00c365ec bytes a5a60094
+ 00c39f28 bytes 9ea60094
~~~


<a id="compare-6e8415170ed2aeeb84034ac043333ad7"></a>

### [`00c36604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36604.md) → [`00c39f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39f40.md) FUN_00c39f40

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c60080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60080.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md) [`00c639a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3661c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36604.md#insn-00c3661c) · [`00c36624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36604.md#insn-00c36624)
- 新版 [`00c39f58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39f40.md#insn-00c39f58) · [`00c39f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39f40.md#insn-00c39f60)

~~~diff
- 00c3661c ["INT_ADD", "register:40f0:8", ["const:c3661c:8", "const:4:8"]]
- 00c3661c ["CALL", null, ["callee:00c639a0:8"]]
+ 00c39f58 ["INT_ADD", "register:40f0:8", ["const:c39f58:8", "const:4:8"]]
+ 00c39f58 ["CALL", null, ["callee:00c639a0:8"]]
- 00c3661c bytes 99a60094
+ 00c39f58 bytes 92a60094
- 00c36624 ["INT_ADD", "register:40f0:8", ["const:c36624:8", "const:4:8"]]
- 00c36624 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c39f60 ["INT_ADD", "register:40f0:8", ["const:c39f60:8", "const:4:8"]]
+ 00c39f60 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c36624 bytes 038c0094
+ 00c39f60 bytes fc8b0094
~~~


<a id="compare-bea7c129e7bbf8dc0293b12e7b6b7e26"></a>

### [`00c3663c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3663c.md) → [`00c39f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39f78.md) FUN_00c39f78

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c60080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60080.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md) [`00c639a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3663c.md#insn-00c36654)
- 新版 [`00c39f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39f78.md#insn-00c39f90)

~~~diff
- 00c36654 ["INT_ADD", "register:40f0:8", ["const:c36654:8", "const:4:8"]]
- 00c36654 ["CALL", null, ["callee:00c639a0:8"]]
+ 00c39f90 ["INT_ADD", "register:40f0:8", ["const:c39f90:8", "const:4:8"]]
+ 00c39f90 ["CALL", null, ["callee:00c639a0:8"]]
- 00c36654 bytes 8ba60094
+ 00c39f90 bytes 84a60094
~~~


<a id="compare-f28df61116b7970fec48ca0d6c7d716f"></a>

### [`00c3666c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3666c.md) → [`00c39fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39fa8.md) FUN_00c39fa8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c60080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60080.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md) [`00c639a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3666c.md#insn-00c36684) · [`00c3668c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3666c.md#insn-00c3668c)
- 新版 [`00c39fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39fa8.md#insn-00c39fc0) · [`00c39fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39fa8.md#insn-00c39fc8)

~~~diff
- 00c36684 ["INT_ADD", "register:40f0:8", ["const:c36684:8", "const:4:8"]]
- 00c36684 ["CALL", null, ["callee:00c639a0:8"]]
+ 00c39fc0 ["INT_ADD", "register:40f0:8", ["const:c39fc0:8", "const:4:8"]]
+ 00c39fc0 ["CALL", null, ["callee:00c639a0:8"]]
- 00c36684 bytes 7fa60094
+ 00c39fc0 bytes 78a60094
- 00c3668c ["INT_ADD", "register:40f0:8", ["const:c3668c:8", "const:4:8"]]
- 00c3668c ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c39fc8 ["INT_ADD", "register:40f0:8", ["const:c39fc8:8", "const:4:8"]]
+ 00c39fc8 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c3668c bytes e98b0094
+ 00c39fc8 bytes e28b0094
~~~


<a id="compare-4245f4ef581c9a1d8a1bc03fa5eb84bc"></a>

### [`00c366a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c366a4.md) → [`00c39fe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39fe0.md) FUN_00c39fe0

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c366b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c366a4.md#insn-00c366b8)
- 新版 [`00c39ff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39fe0.md#insn-00c39ff4)

~~~diff
- 00c366b8 ["INT_ADD", "register:40f0:8", ["const:c366b8:8", "const:4:8"]]
- 00c366b8 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c39ff4 ["INT_ADD", "register:40f0:8", ["const:c39ff4:8", "const:4:8"]]
+ 00c39ff4 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c366b8 bytes de8b0094
+ 00c39ff4 bytes d78b0094
~~~


<a id="compare-449084b2c31987e82e93ba6a231ef5f1"></a>

### [`00c366d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c366d0.md) → [`00c3a00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a00c.md) FUN_00c3a00c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c366e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c366d0.md#insn-00c366e4)
- 新版 [`00c3a020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a00c.md#insn-00c3a020)

~~~diff
- 00c366e4 ["INT_ADD", "register:40f0:8", ["const:c366e4:8", "const:4:8"]]
- 00c366e4 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c3a020 ["INT_ADD", "register:40f0:8", ["const:c3a020:8", "const:4:8"]]
+ 00c3a020 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c366e4 bytes d38b0094
+ 00c3a020 bytes cc8b0094
~~~


<a id="compare-f8a22ddfe0378ba868b59bd81f93e7fe"></a>

### [`00c366fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c366fc.md) → [`00c3a038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a038.md) FUN_00c3a038

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c366fc.md#insn-00c36710)
- 新版 [`00c3a04c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a038.md#insn-00c3a04c)

~~~diff
- 00c36710 ["INT_ADD", "register:40f0:8", ["const:c36710:8", "const:4:8"]]
- 00c36710 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c3a04c ["INT_ADD", "register:40f0:8", ["const:c3a04c:8", "const:4:8"]]
+ 00c3a04c ["CALL", null, ["callee:00c5cf50:8"]]
- 00c36710 bytes c88b0094
+ 00c3a04c bytes c18b0094
~~~


<a id="compare-b56cceecb84f74ed17cad0b892fd1a9d"></a>

### [`00c36728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36728.md) → [`00c3a064`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a064.md) FUN_00c3a064

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3673c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36728.md#insn-00c3673c)
- 新版 [`00c3a078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a064.md#insn-00c3a078)

~~~diff
- 00c3673c ["INT_ADD", "register:40f0:8", ["const:c3673c:8", "const:4:8"]]
- 00c3673c ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c3a078 ["INT_ADD", "register:40f0:8", ["const:c3a078:8", "const:4:8"]]
+ 00c3a078 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c3673c bytes bd8b0094
+ 00c3a078 bytes b68b0094
~~~


<a id="compare-f1217a74a748e257634e8f7598117844"></a>

### [`00c367e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c367e8.md) → [`00c3a124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a124.md) FUN_00c3a124

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c36754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36754.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c3a090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a090.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c367fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c367e8.md#insn-00c367fc)
- 新版 [`00c3a138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a124.md#insn-00c3a138)

~~~diff
- 00c367fc ["INT_ADD", "register:40f0:8", ["const:c367fc:8", "const:4:8"]]
- 00c367fc ["CALL", null, ["callee:00c3a090:8"]]
+ 00c3a138 ["INT_ADD", "register:40f0:8", ["const:c3a138:8", "const:4:8"]]
+ 00c3a138 ["CALL", null, ["callee:00c3a090:8"]]
- 00c367fc bytes d6ffff97
+ 00c3a138 bytes d6ffff97
~~~


<a id="compare-ca8b413e7d4edbd3f819e67bab4bb4c8"></a>

### [`00c368a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c368a8.md) → [`00c3a1e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a1e4.md) FUN_00c3a1e4

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c36814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36814.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c3a150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a150.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c368bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c368a8.md#insn-00c368bc)
- 新版 [`00c3a1f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a1e4.md#insn-00c3a1f8)

~~~diff
- 00c368bc ["INT_ADD", "register:40f0:8", ["const:c368bc:8", "const:4:8"]]
- 00c368bc ["CALL", null, ["callee:00c3a150:8"]]
+ 00c3a1f8 ["INT_ADD", "register:40f0:8", ["const:c3a1f8:8", "const:4:8"]]
+ 00c3a1f8 ["CALL", null, ["callee:00c3a150:8"]]
- 00c368bc bytes d6ffff97
+ 00c3a1f8 bytes d6ffff97
~~~


<a id="compare-e9b2f16030f35bc00d798503764aa81a"></a>

### [`00c36968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36968.md) → [`00c3a2a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a2a4.md) FUN_00c3a2a4

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c368d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c368d4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c3a210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a210.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3697c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36968.md#insn-00c3697c)
- 新版 [`00c3a2b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a2a4.md#insn-00c3a2b8)

~~~diff
- 00c3697c ["INT_ADD", "register:40f0:8", ["const:c3697c:8", "const:4:8"]]
- 00c3697c ["CALL", null, ["callee:00c3a210:8"]]
+ 00c3a2b8 ["INT_ADD", "register:40f0:8", ["const:c3a2b8:8", "const:4:8"]]
+ 00c3a2b8 ["CALL", null, ["callee:00c3a210:8"]]
- 00c3697c bytes d6ffff97
+ 00c3a2b8 bytes d6ffff97
~~~


<a id="compare-8a8762554da936a4599142a5019bf38a"></a>

### [`00c36a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36a28.md) → [`00c3a364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a364.md) FUN_00c3a364

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c36994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36994.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c3a2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a2d0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36a28.md#insn-00c36a3c)
- 新版 [`00c3a378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a364.md#insn-00c3a378)

~~~diff
- 00c36a3c ["INT_ADD", "register:40f0:8", ["const:c36a3c:8", "const:4:8"]]
- 00c36a3c ["CALL", null, ["callee:00c3a2d0:8"]]
+ 00c3a378 ["INT_ADD", "register:40f0:8", ["const:c3a378:8", "const:4:8"]]
+ 00c3a378 ["CALL", null, ["callee:00c3a2d0:8"]]
- 00c36a3c bytes d6ffff97
+ 00c3a378 bytes d6ffff97
~~~


<a id="compare-279c696af74877e4e95d67a325f16f3d"></a>

### [`00c36a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36a54.md) → [`00c3a390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a390.md) FUN_00c3a390

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36a54.md#insn-00c36a68)
- 新版 [`00c3a3a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a390.md#insn-00c3a3a4)

~~~diff
- 00c36a68 ["INT_ADD", "register:40f0:8", ["const:c36a68:8", "const:4:8"]]
- 00c36a68 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c3a3a4 ["INT_ADD", "register:40f0:8", ["const:c3a3a4:8", "const:4:8"]]
+ 00c3a3a4 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c36a68 bytes f28a0094
+ 00c3a3a4 bytes eb8a0094
~~~


<a id="compare-def0311196b4a30c0a9e1279820da98d"></a>

### [`00c36a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36a80.md) → [`00c3a3bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a3bc.md) FUN_00c3a3bc

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36a80.md#insn-00c36a94)
- 新版 [`00c3a3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a3bc.md#insn-00c3a3d0)

~~~diff
- 00c36a94 ["INT_ADD", "register:40f0:8", ["const:c36a94:8", "const:4:8"]]
- 00c36a94 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c3a3d0 ["INT_ADD", "register:40f0:8", ["const:c3a3d0:8", "const:4:8"]]
+ 00c3a3d0 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c36a94 bytes e78a0094
+ 00c3a3d0 bytes e08a0094
~~~


<a id="compare-53380409b3e6ed397e90ebd6bff3d2bf"></a>

### [`00c36aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36aac.md) → [`00c3a3e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a3e8.md) FUN_00c3a3e8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36aac.md#insn-00c36ac0)
- 新版 [`00c3a3fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a3e8.md#insn-00c3a3fc)

~~~diff
- 00c36ac0 ["INT_ADD", "register:40f0:8", ["const:c36ac0:8", "const:4:8"]]
- 00c36ac0 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c3a3fc ["INT_ADD", "register:40f0:8", ["const:c3a3fc:8", "const:4:8"]]
+ 00c3a3fc ["CALL", null, ["callee:00c5cf50:8"]]
- 00c36ac0 bytes dc8a0094
+ 00c3a3fc bytes d58a0094
~~~


<a id="compare-589f6f23490780377eed377c9cd39f7f"></a>

### [`00c36ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36ad8.md) → [`00c3a414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a414.md) FUN_00c3a414

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36ad8.md#insn-00c36aec)
- 新版 [`00c3a428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a414.md#insn-00c3a428)

~~~diff
- 00c36aec ["INT_ADD", "register:40f0:8", ["const:c36aec:8", "const:4:8"]]
- 00c36aec ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c3a428 ["INT_ADD", "register:40f0:8", ["const:c3a428:8", "const:4:8"]]
+ 00c3a428 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c36aec bytes d18a0094
+ 00c3a428 bytes ca8a0094
~~~


<a id="compare-33c51b3fd7b7f827c33b4afe9835abb7"></a>

### [`00c36b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36b04.md) → [`00c3a440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a440.md) FUN_00c3a440

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36b04.md#insn-00c36b18)
- 新版 [`00c3a454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a440.md#insn-00c3a454)

~~~diff
- 00c36b18 ["INT_ADD", "register:40f0:8", ["const:c36b18:8", "const:4:8"]]
- 00c36b18 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c3a454 ["INT_ADD", "register:40f0:8", ["const:c3a454:8", "const:4:8"]]
+ 00c3a454 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c36b18 bytes c68a0094
+ 00c3a454 bytes bf8a0094
~~~


<a id="compare-c81ab2ef3108097e6980bb7f39a3b7b8"></a>

### [`00c36b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36b30.md) → [`00c3a46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a46c.md) FUN_00c3a46c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36b30.md#insn-00c36b44)
- 新版 [`00c3a480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a46c.md#insn-00c3a480)

~~~diff
- 00c36b44 ["INT_ADD", "register:40f0:8", ["const:c36b44:8", "const:4:8"]]
- 00c36b44 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c3a480 ["INT_ADD", "register:40f0:8", ["const:c3a480:8", "const:4:8"]]
+ 00c3a480 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c36b44 bytes bb8a0094
+ 00c3a480 bytes b48a0094
~~~


<a id="compare-df862fa77863dc49b40a6044bc4fad4f"></a>

### [`00c36b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36b5c.md) → [`00c3a498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a498.md) FUN_00c3a498

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36b5c.md#insn-00c36b70)
- 新版 [`00c3a4ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a498.md#insn-00c3a4ac)

~~~diff
- 00c36b70 ["INT_ADD", "register:40f0:8", ["const:c36b70:8", "const:4:8"]]
- 00c36b70 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c3a4ac ["INT_ADD", "register:40f0:8", ["const:c3a4ac:8", "const:4:8"]]
+ 00c3a4ac ["CALL", null, ["callee:00c5cf50:8"]]
- 00c36b70 bytes b08a0094
+ 00c3a4ac bytes a98a0094
~~~


<a id="compare-75288af3931979af38bc64f11654d178"></a>

### [`00c36b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36b90.md) → [`00c3a4cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a4cc.md) FUN_00c3a4cc

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36b90.md#insn-00c36ba4)
- 新版 [`00c3a4e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a4cc.md#insn-00c3a4e0)

~~~diff
- 00c36ba4 ["INT_ADD", "register:40f0:8", ["const:c36ba4:8", "const:4:8"]]
- 00c36ba4 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00c3a4e0 ["INT_ADD", "register:40f0:8", ["const:c3a4e0:8", "const:4:8"]]
+ 00c3a4e0 ["CALL", null, ["callee:00c5cf50:8"]]
- 00c36ba4 bytes a38a0094
+ 00c3a4e0 bytes 9c8a0094
~~~


<a id="compare-f35bc6acf52a3585c32b812b43e7eee4"></a>

### [`00c36bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36bbc.md) → [`00c3a4f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a4f8.md) FUN_00c3a4f8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c631c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36bbc.md#insn-00c36bd0)
- 新版 [`00c3a50c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a4f8.md#insn-00c3a50c)

~~~diff
- 00c36bd0 ["INT_ADD", "register:40f0:8", ["const:c36bd0:8", "const:4:8"]]
- 00c36bd0 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c3a50c ["INT_ADD", "register:40f0:8", ["const:c3a50c:8", "const:4:8"]]
+ 00c3a50c ["CALL", null, ["callee:00c631c0:8"]]
- 00c36bd0 bytes 34a30094
+ 00c3a50c bytes 2da30094
~~~


<a id="compare-336bf2854248c216d2eb353b987492dd"></a>

### [`00c36bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36bfc.md) → [`00c3a538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a538.md) FUN_00c3a538

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00c207a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c20/00c207a0.md) [`00c22c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22c3c.md) [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) [`00c25be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25be8.md) · 呼出先 4件 [`00c36be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36be4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 4件 [`00c240dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c24/00c240dc.md) [`00c26578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26578.md) [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) [`00c29524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29524.md) · 呼出先 4件 [`00c3a520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a520.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36bfc.md#insn-00c36c4c) · [`00c36c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36bfc.md#insn-00c36c7c) · [`00c36d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36bfc.md#insn-00c36d08)
- 新版 [`00c3a588`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a538.md#insn-00c3a588) · [`00c3a5b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a538.md#insn-00c3a5b8) · [`00c3a644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a538.md#insn-00c3a644)

~~~diff
- 00c36c4c ["INT_ADD", "register:40f0:8", ["const:c36c4c:8", "const:4:8"]]
- 00c36c4c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00c3a588 ["INT_ADD", "register:40f0:8", ["const:c3a588:8", "const:4:8"]]
+ 00c3a588 ["CALL", null, ["callee:00c5cb00:8"]]
- 00c36c4c bytes 65890094
+ 00c3a588 bytes 5e890094
- 00c36c7c ["INT_ADD", "register:40f0:8", ["const:c36c7c:8", "const:4:8"]]
- 00c36c7c ["CALL", null, ["callee:00c5cb90:8"]]
+ 00c3a5b8 ["INT_ADD", "register:40f0:8", ["const:c3a5b8:8", "const:4:8"]]
+ 00c3a5b8 ["CALL", null, ["callee:00c5cb90:8"]]
- 00c36c7c bytes 7d890094
+ 00c3a5b8 bytes 76890094
- 00c36d08 ["INT_ADD", "register:40f0:8", ["const:c36d08:8", "const:4:8"]]
- 00c36d08 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00c3a644 ["INT_ADD", "register:40f0:8", ["const:c3a644:8", "const:4:8"]]
+ 00c3a644 ["CALL", null, ["callee:00c5cae0:8"]]
- 00c36d08 bytes 2e890094
+ 00c3a644 bytes 27890094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9655e550f46146c6075b30e1cbbc740"></a>

### [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) → [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) FUN_00c3a694

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 54件 [`00c1e9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e9b0.md) [`00c20ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c20/00c20ee4.md) [`00c21010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c21/00c21010.md) [`00c2113c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c21/00c2113c.md) [`00c21268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c21/00c21268.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c36be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36be4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 54件 [`00c222ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c22/00c222ec.md) [`00c24820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c24/00c24820.md) [`00c2494c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c24/00c2494c.md) [`00c24a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c24/00c24a78.md) [`00c24ba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c24/00c24ba4.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c3a520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a520.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c36df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md#insn-00c36df8) · [`00c36e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md#insn-00c36e20) · [`00c36e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md#insn-00c36e40)
- 新版 [`00c3a734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md#insn-00c3a734) · [`00c3a75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md#insn-00c3a75c) · [`00c3a77c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md#insn-00c3a77c)

~~~diff
- 00c36df8 ["INT_ADD", "register:40f0:8", ["const:c36df8:8", "const:4:8"]]
- 00c36df8 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00c3a734 ["INT_ADD", "register:40f0:8", ["const:c3a734:8", "const:4:8"]]
+ 00c3a734 ["CALL", null, ["callee:00c5cce0:8"]]
- 00c36df8 bytes 72890094
+ 00c3a734 bytes 6b890094
- 00c36e20 ["INT_ADD", "register:40f0:8", ["const:c36e20:8", "const:4:8"]]
- 00c36e20 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00c3a75c ["INT_ADD", "register:40f0:8", ["const:c3a75c:8", "const:4:8"]]
+ 00c3a75c ["CALL", null, ["callee:00c5cae0:8"]]
- 00c36e20 bytes e8880094
+ 00c3a75c bytes e1880094
- 00c36e40 ["INT_ADD", "register:40f0:8", ["const:c36e40:8", "const:4:8"]]
- 00c36e40 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00c3a77c ["INT_ADD", "register:40f0:8", ["const:c3a77c:8", "const:4:8"]]
+ 00c3a77c ["CALL", null, ["callee:00c5cce0:8"]]
- 00c36e40 bytes 60890094
+ 00c3a77c bytes 59890094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20f84c834f5106f105dd8b47d33b07b8"></a>

### [`00c373cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c373cc.md) → [`00c3ad08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ad08.md) FUN_00c3ad08

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c34180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c34/00c34180.md) · 呼出先 2件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00bf2f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2f20.md)
- 新版 呼出元 1件 [`00c37abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c37/00c37abc.md) · 呼出先 2件 [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00bf685c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf685c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c37408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c373cc.md#insn-00c37408) · [`00c37420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c373cc.md#insn-00c37420)
- 新版 [`00c3ad44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ad08.md#insn-00c3ad44) · [`00c3ad5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ad08.md#insn-00c3ad5c)

~~~diff
- 00c37408 ["INT_ADD", "register:40f0:8", ["const:c37408:8", "const:4:8"]]
- 00c37408 ["CALL", null, ["callee:00bf685c:8"]]
+ 00c3ad44 ["INT_ADD", "register:40f0:8", ["const:c3ad44:8", "const:4:8"]]
+ 00c3ad44 ["CALL", null, ["callee:00bf685c:8"]]
- 00c37408 bytes c6eefe97
+ 00c3ad44 bytes c6eefe97
- 00c37420 ["INT_ADD", "register:40f0:8", ["const:c37420:8", "const:4:8"]]
- 00c37420 ["CALL", null, ["callee:00444ebc:8"]]
+ 00c3ad5c ["INT_ADD", "register:40f0:8", ["const:c3ad5c:8", "const:4:8"]]
+ 00c3ad5c ["CALL", null, ["callee:00444ebc:8"]]
- 00c37420 bytes 1b2ee097
+ 00c3ad5c bytes 5828e097
~~~


<a id="compare-e16a8d9e2f7c6080c92c8fd6ece03134"></a>

### [`00c37424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37424.md) → [`00c3ad60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ad60.md) FUN_00c3ad60

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c35248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35248.md) · 呼出先 2件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00bf5334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5334.md)
- 新版 呼出元 1件 [`00c38b84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c38/00c38b84.md) · 呼出先 2件 [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md) [`00bf8c70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8c70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c37464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37424.md#insn-00c37464) · [`00c3747c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37424.md#insn-00c3747c)
- 新版 [`00c3ada0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ad60.md#insn-00c3ada0) · [`00c3adb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ad60.md#insn-00c3adb8)

~~~diff
- 00c37464 ["INT_ADD", "register:40f0:8", ["const:c37464:8", "const:4:8"]]
- 00c37464 ["CALL", null, ["callee:00bf8c70:8"]]
+ 00c3ada0 ["INT_ADD", "register:40f0:8", ["const:c3ada0:8", "const:4:8"]]
+ 00c3ada0 ["CALL", null, ["callee:00bf8c70:8"]]
- 00c37464 bytes b4f7fe97
+ 00c3ada0 bytes b4f7fe97
- 00c3747c ["INT_ADD", "register:40f0:8", ["const:c3747c:8", "const:4:8"]]
- 00c3747c ["CALL", null, ["callee:00bf7528:8"]]
+ 00c3adb8 ["INT_ADD", "register:40f0:8", ["const:c3adb8:8", "const:4:8"]]
+ 00c3adb8 ["CALL", null, ["callee:00bf7528:8"]]
- 00c3747c bytes dcf1fe97
+ 00c3adb8 bytes dcf1fe97
~~~


<a id="compare-4ce177af9e430d37df4998d03d791d20"></a>

### [`00c37f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37f60.md) → [`00c3b89c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b89c.md) FUN_00c3b89c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00c3632c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3632c.md) [`00c3635c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c3635c.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md)
- 新版 呼出元 2件 [`00c39c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39c68.md) [`00c39c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39c98.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c37fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37f60.md#insn-00c37fa8) · [`00c37fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37f60.md#insn-00c37fcc) · [`00c38048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37f60.md#insn-00c38048)
- 新版 [`00c3b8e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b89c.md#insn-00c3b8e4) · [`00c3b908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b89c.md#insn-00c3b908) · [`00c3b984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b89c.md#insn-00c3b984)

~~~diff
- 00c37fa8 ["INT_ADD", "register:40f0:8", ["const:c37fa8:8", "const:4:8"]]
- 00c37fa8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00c3b8e4 ["INT_ADD", "register:40f0:8", ["const:c3b8e4:8", "const:4:8"]]
+ 00c3b8e4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00c37fa8 bytes 8e840094
+ 00c3b8e4 bytes 87840094
- 00c37fcc ["INT_ADD", "register:40f0:8", ["const:c37fcc:8", "const:4:8"]]
- 00c37fcc ["CALL", null, ["callee:00c5cb00:8"]]
+ 00c3b908 ["INT_ADD", "register:40f0:8", ["const:c3b908:8", "const:4:8"]]
+ 00c3b908 ["CALL", null, ["callee:00c5cb00:8"]]
- 00c37fcc bytes 85840094
+ 00c3b908 bytes 7e840094
- 00c38048 ["INT_ADD", "register:40f0:8", ["const:c38048:8", "const:4:8"]]
- 00c38048 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00c3b984 ["INT_ADD", "register:40f0:8", ["const:c3b984:8", "const:4:8"]]
+ 00c3b984 ["CALL", null, ["callee:00c5cb00:8"]]
- 00c38048 bytes 66840094
+ 00c3b984 bytes 5f840094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-818ecbf39bdaaa7f41d2cbbca9e47912"></a>

### [`00c38190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38190.md) → [`00c3bacc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bacc.md) FUN_00c3bacc

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00c36448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36448.md) [`00c36478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36478.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md)
- 新版 呼出元 2件 [`00c39d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39d84.md) [`00c39db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39db4.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c381d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38190.md#insn-00c381d8) · [`00c381fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38190.md#insn-00c381fc) · [`00c38278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38190.md#insn-00c38278)
- 新版 [`00c3bb14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bacc.md#insn-00c3bb14) · [`00c3bb38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bacc.md#insn-00c3bb38) · [`00c3bbb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bacc.md#insn-00c3bbb4)

~~~diff
- 00c381d8 ["INT_ADD", "register:40f0:8", ["const:c381d8:8", "const:4:8"]]
- 00c381d8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00c3bb14 ["INT_ADD", "register:40f0:8", ["const:c3bb14:8", "const:4:8"]]
+ 00c3bb14 ["CALL", null, ["callee:00c5cb00:8"]]
- 00c381d8 bytes 02840094
+ 00c3bb14 bytes fb830094
- 00c381fc ["INT_ADD", "register:40f0:8", ["const:c381fc:8", "const:4:8"]]
- 00c381fc ["CALL", null, ["callee:00c5cb00:8"]]
+ 00c3bb38 ["INT_ADD", "register:40f0:8", ["const:c3bb38:8", "const:4:8"]]
+ 00c3bb38 ["CALL", null, ["callee:00c5cb00:8"]]
- 00c381fc bytes f9830094
+ 00c3bb38 bytes f2830094
- 00c38278 ["INT_ADD", "register:40f0:8", ["const:c38278:8", "const:4:8"]]
- 00c38278 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00c3bbb4 ["INT_ADD", "register:40f0:8", ["const:c3bbb4:8", "const:4:8"]]
+ 00c3bbb4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00c38278 bytes da830094
+ 00c3bbb4 bytes d3830094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ce8cced7185d1cf5cdc9b759388e02a"></a>

### [`00c385a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c385a4.md) → [`00c3bee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bee0.md) _ZNSt6__ndk111regex_errorD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5baf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5baf0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f410.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c385b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c385a4.md#insn-00c385b8)
- 新版 [`00c3bef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bee0.md#insn-00c3bef4)

~~~diff
- 00c385b8 ["INT_ADD", "register:40f0:8", ["const:c385b8:8", "const:4:8"]]
- 00c385b8 ["CALL", null, ["callee:00c5f410:8"]]
+ 00c3bef4 ["INT_ADD", "register:40f0:8", ["const:c3bef4:8", "const:4:8"]]
+ 00c3bef4 ["CALL", null, ["callee:00c5f410:8"]]
- 00c385b8 bytes 4e8d0094
+ 00c3bef4 bytes 478d0094
~~~


<a id="compare-16178d880db366dcca198fe244063de1"></a>

### [`00c38ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ec0.md) → [`00c3c7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7fc.md) _ZNSt9exceptionD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60130.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63a50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c38ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ec0.md#insn-00c38ed4)
- 新版 [`00c3c810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7fc.md#insn-00c3c810)

~~~diff
- 00c38ed4 ["INT_ADD", "register:40f0:8", ["const:c38ed4:8", "const:4:8"]]
- 00c38ed4 ["CALL", null, ["callee:00c63a50:8"]]
+ 00c3c810 ["INT_ADD", "register:40f0:8", ["const:c3c810:8", "const:4:8"]]
+ 00c3c810 ["CALL", null, ["callee:00c63a50:8"]]
- 00c38ed4 bytes 979c0094
+ 00c3c810 bytes 909c0094
~~~


<a id="compare-e93f0373c139fe39423eaaa330c5fc40"></a>

### [`00c38efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38efc.md) → [`00c3c838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c838.md) _ZNSt13bad_exceptionD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60140.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63a60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c38f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38efc.md#insn-00c38f10)
- 新版 [`00c3c84c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c838.md#insn-00c3c84c)

~~~diff
- 00c38f10 ["INT_ADD", "register:40f0:8", ["const:c38f10:8", "const:4:8"]]
- 00c38f10 ["CALL", null, ["callee:00c63a60:8"]]
+ 00c3c84c ["INT_ADD", "register:40f0:8", ["const:c3c84c:8", "const:4:8"]]
+ 00c3c84c ["CALL", null, ["callee:00c63a60:8"]]
- 00c38f10 bytes 8c9c0094
+ 00c3c84c bytes 859c0094
~~~


<a id="compare-b2dbe13a61d4ac9914ec4a91dadde16d"></a>

### [`00c38f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38f50.md) → [`00c3c88c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c88c.md) _ZNSt9bad_allocD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d6a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c38f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38f50.md#insn-00c38f64)
- 新版 [`00c3c8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c88c.md#insn-00c3c8a0)

~~~diff
- 00c38f64 ["INT_ADD", "register:40f0:8", ["const:c38f64:8", "const:4:8"]]
- 00c38f64 ["CALL", null, ["callee:00c5d6a0:8"]]
+ 00c3c8a0 ["INT_ADD", "register:40f0:8", ["const:c3c8a0:8", "const:4:8"]]
+ 00c3c8a0 ["CALL", null, ["callee:00c5d6a0:8"]]
- 00c38f64 bytes 87830094
+ 00c3c8a0 bytes 80830094
~~~


<a id="compare-dced0512048d7e34a0b5f8d78ff52df0"></a>

### [`00c38fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38fa4.md) → [`00c3c8e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c8e0.md) _ZNSt20bad_array_new_lengthD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59370.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c38fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38fa4.md#insn-00c38fb8)
- 新版 [`00c3c8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c8e0.md#insn-00c3c8f4)

~~~diff
- 00c38fb8 ["INT_ADD", "register:40f0:8", ["const:c38fb8:8", "const:4:8"]]
- 00c38fb8 ["CALL", null, ["callee:00c5cc90:8"]]
+ 00c3c8f4 ["INT_ADD", "register:40f0:8", ["const:c3c8f4:8", "const:4:8"]]
+ 00c3c8f4 ["CALL", null, ["callee:00c5cc90:8"]]
- 00c38fb8 bytes ee800094
+ 00c3c8f4 bytes e7800094
~~~


<a id="compare-0193cf0b5a71a97d10f3ff522e9cc740"></a>

### [`00c39038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39038.md) → [`00c3c974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c974.md) _ZNSt11logic_errorD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60150.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63a70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3904c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39038.md#insn-00c3904c)
- 新版 [`00c3c988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c974.md#insn-00c3c988)

~~~diff
- 00c3904c ["INT_ADD", "register:40f0:8", ["const:c3904c:8", "const:4:8"]]
- 00c3904c ["CALL", null, ["callee:00c63a70:8"]]
+ 00c3c988 ["INT_ADD", "register:40f0:8", ["const:c3c988:8", "const:4:8"]]
+ 00c3c988 ["CALL", null, ["callee:00c63a70:8"]]
- 00c3904c bytes 419c0094
+ 00c3c988 bytes 3a9c0094
~~~


<a id="compare-fce1153a84668ce223b54e13f99557e1"></a>

### [`00c390c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c390c8.md) → [`00c3ca04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ca04.md) _ZNSt13runtime_errorD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f300.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c390dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c390c8.md#insn-00c390dc)
- 新版 [`00c3ca18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ca04.md#insn-00c3ca18)

~~~diff
- 00c390dc ["INT_ADD", "register:40f0:8", ["const:c390dc:8", "const:4:8"]]
- 00c390dc ["CALL", null, ["callee:00c62c20:8"]]
+ 00c3ca18 ["INT_ADD", "register:40f0:8", ["const:c3ca18:8", "const:4:8"]]
+ 00c3ca18 ["CALL", null, ["callee:00c62c20:8"]]
- 00c390dc bytes 89980094
+ 00c3ca18 bytes 82980094
~~~


<a id="compare-e6ba9455d936868cf431fa4366ad334b"></a>

### [`00c39100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39100.md) → [`00c3ca3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ca3c.md) _ZNSt12domain_errorD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60160.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63a80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c39114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39100.md#insn-00c39114)
- 新版 [`00c3ca50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ca3c.md#insn-00c3ca50)

~~~diff
- 00c39114 ["INT_ADD", "register:40f0:8", ["const:c39114:8", "const:4:8"]]
- 00c39114 ["CALL", null, ["callee:00c63a80:8"]]
+ 00c3ca50 ["INT_ADD", "register:40f0:8", ["const:c3ca50:8", "const:4:8"]]
+ 00c3ca50 ["CALL", null, ["callee:00c63a80:8"]]
- 00c39114 bytes 139c0094
+ 00c3ca50 bytes 0c9c0094
~~~



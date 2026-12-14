# v16.0.4 → v16.1.0 · 要調査の変更候補 (25)

[一覧の目次](README.md)

<a id="compare-beb086b88c52e16d1839c007219f71dd"></a>

### [`00bd0fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0fec.md) → [`00bd4928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd4/00bd4928.md) _ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth10AuthResultEEEvPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00bcf5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf5a0.md) [`00bdce80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdce80.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd20.md) [`00c5bd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd80.md) [`00c5d150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d150.md)
- 新版 呼出元 2件 [`00bd2edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd2/00bd2edc.md) [`00be07bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be07bc.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f640.md) [`00c5f6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6a0.md) [`00c60a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bd1004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0fec.md#insn-00bd1004) · [`00bd100c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0fec.md#insn-00bd100c) · [`00bd1014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0fec.md#insn-00bd1014)
- 新版 [`00bd4940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd4/00bd4928.md#insn-00bd4940) · [`00bd4948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd4/00bd4928.md#insn-00bd4948) · [`00bd4950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd4/00bd4928.md#insn-00bd4950)

~~~diff
- 00bd1004 ["INT_ADD", "register:40f0:8", ["const:bd1004:8", "const:4:8"]]
- 00bd1004 ["CALL", null, ["callee:00c5f6a0:8"]]
+ 00bd4940 ["INT_ADD", "register:40f0:8", ["const:bd4940:8", "const:4:8"]]
+ 00bd4940 ["CALL", null, ["callee:00c5f6a0:8"]]
- 00bd1004 bytes 5f2b0294
+ 00bd4940 bytes 582b0294
- 00bd100c ["INT_ADD", "register:40f0:8", ["const:bd100c:8", "const:4:8"]]
- 00bd100c ["CALL", null, ["callee:00c5f640:8"]]
+ 00bd4948 ["INT_ADD", "register:40f0:8", ["const:bd4948:8", "const:4:8"]]
+ 00bd4948 ["CALL", null, ["callee:00c5f640:8"]]
- 00bd100c bytes 452b0294
+ 00bd4948 bytes 3e2b0294
- 00bd1014 ["INT_ADD", "register:40f0:8", ["const:bd1014:8", "const:4:8"]]
- 00bd1014 ["CALL", null, ["callee:00c5f640:8"]]
+ 00bd4950 ["INT_ADD", "register:40f0:8", ["const:bd4950:8", "const:4:8"]]
+ 00bd4950 ["CALL", null, ["callee:00c5f640:8"]]
- 00bd1014 bytes 432b0294
+ 00bd4950 bytes 3c2b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16d5083876821074ab6d697f6231a0fa"></a>

### [`00bd5ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5ac4.md) → [`00bd9400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9400.md) _ZN8firebase4auth19SetImplFromLocalRefEP7_JNIEnvP8_jobjectPPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5efb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5efb0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c628d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c628d0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bd5af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5ac4.md#insn-00bd5af4) · [`00bd5b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5ac4.md#insn-00bd5b10) · [`00bd5b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5ac4.md#insn-00bd5b28)
- 新版 [`00bd9430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9400.md#insn-00bd9430) · [`00bd944c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9400.md#insn-00bd944c) · [`00bd9464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9400.md#insn-00bd9464)

~~~diff
- 00bd5af4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd5af4 ["INT_ADD", "register:40f0:8", ["const:bd5af4:8", "const:4:8"]]
- 00bd5af4 ["CALLIND", null, ["register:0:8"]]
+ 00bd9430 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd9430 ["INT_ADD", "register:40f0:8", ["const:bd9430:8", "const:4:8"]]
+ 00bd9430 ["CALLIND", null, ["register:0:8"]]
- 00bd5af4 bytes 00013fd6
+ 00bd9430 bytes 00013fd6
- 00bd5b10 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd5b10 ["INT_ADD", "register:40f0:8", ["const:bd5b10:8", "const:4:8"]]
- 00bd5b10 ["CALLIND", null, ["register:0:8"]]
+ 00bd944c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd944c ["INT_ADD", "register:40f0:8", ["const:bd944c:8", "const:4:8"]]
+ 00bd944c ["CALLIND", null, ["register:0:8"]]
- 00bd5b10 bytes 00013fd6
+ 00bd944c bytes 00013fd6
- 00bd5b28 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd5b28 ["INT_ADD", "register:40f0:8", ["const:bd5b28:8", "const:4:8"]]
- 00bd5b28 ["CALLIND", null, ["register:0:8"]]
+ 00bd9464 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd9464 ["INT_ADD", "register:40f0:8", ["const:bd9464:8", "const:4:8"]]
+ 00bd9464 ["CALLIND", null, ["register:0:8"]]
- 00bd5b28 bytes 00013fd6
+ 00bd9464 bytes 00013fd6
~~~


<a id="compare-a8c6fa285113f18c20760d923855f640"></a>

### [`00bda584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda584.md) → [`00bddec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bddec0.md) _ZN8firebase4auth10CredentialC2ERKS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f090.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c629b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c629b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bda5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda584.md#insn-00bda5a8)
- 新版 [`00bddee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bddec0.md#insn-00bddee4)

~~~diff
- 00bda5a8 ["INT_ADD", "register:40f0:8", ["const:bda5a8:8", "const:4:8"]]
- 00bda5a8 ["CALL", null, ["callee:00c629b0:8"]]
+ 00bddee4 ["INT_ADD", "register:40f0:8", ["const:bddee4:8", "const:4:8"]]
+ 00bddee4 ["CALL", null, ["callee:00c629b0:8"]]
- 00bda5a8 bytes ba120294
+ 00bddee4 bytes b3120294
~~~


<a id="compare-b72744f8db97694448eed66d17dae2d2"></a>

### [`00bdaa28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdaa28.md) → [`00bde364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde364.md) _ZN8firebase4auth19PhoneAuthCredentialaSERKS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f160.md) · 呼出先 2件 [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5f090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f090.md)
- 新版 呼出元 1件 [`00c62a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62a80.md) · 呼出先 2件 [`00c5fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd00.md) [`00c629b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c629b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdaa3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdaa28.md#insn-00bdaa3c) · [`00bdaa68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdaa28.md#insn-00bdaa68)
- 新版 [`00bde378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde364.md#insn-00bde378) · [`00bde3a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde364.md#insn-00bde3a4)

~~~diff
- 00bdaa3c ["INT_ADD", "register:40f0:8", ["const:bdaa3c:8", "const:4:8"]]
- 00bdaa3c ["CALL", null, ["callee:00c629b0:8"]]
+ 00bde378 ["INT_ADD", "register:40f0:8", ["const:bde378:8", "const:4:8"]]
+ 00bde378 ["CALL", null, ["callee:00c629b0:8"]]
- 00bdaa3c bytes 95110294
+ 00bde378 bytes 8e110294
- 00bdaa68 ["INT_ADD", "register:40f0:8", ["const:bdaa68:8", "const:4:8"]]
- 00bdaa68 ["CALL", null, ["callee:00c5fd00:8"]]
+ 00bde3a4 ["INT_ADD", "register:40f0:8", ["const:bde3a4:8", "const:4:8"]]
+ 00bde3a4 ["CALL", null, ["callee:00c5fd00:8"]]
- 00bdaa68 bytes 5e060294
+ 00bde3a4 bytes 57060294
~~~


<a id="compare-2e62f1065ee61a0a015b75863d967f6b"></a>

### [`00bdb848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb848.md) → [`00bdf184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf184.md) _ZN8firebase4auth22GameCenterAuthProvider23GetCredentialLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 8件 [`0087c728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087c/0087c728.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0087ef10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087e/0087ef10.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdb86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb848.md#insn-00bdb86c) · [`00bdb87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb848.md#insn-00bdb87c) · [`00bdb888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb848.md#insn-00bdb888)
- 新版 [`00bdf1a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf184.md#insn-00bdf1a8) · [`00bdf1b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf184.md#insn-00bdf1b8) · [`00bdf1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf184.md#insn-00bdf1c4)

~~~diff
- 00bdb86c ["INT_ADD", "register:40f0:8", ["const:bdb86c:8", "const:4:8"]]
- 00bdb86c ["CALL", null, ["callee:00c627a0:8"]]
+ 00bdf1a8 ["INT_ADD", "register:40f0:8", ["const:bdf1a8:8", "const:4:8"]]
+ 00bdf1a8 ["CALL", null, ["callee:00c627a0:8"]]
- 00bdb86c bytes 850d0294
+ 00bdf1a8 bytes 7e0d0294
- 00bdb87c ["INT_ADD", "register:40f0:8", ["const:bdb87c:8", "const:4:8"]]
- 00bdb87c ["CALL", null, ["callee:00c5f650:8"]]
+ 00bdf1b8 ["INT_ADD", "register:40f0:8", ["const:bdf1b8:8", "const:4:8"]]
+ 00bdf1b8 ["CALL", null, ["callee:00c5f650:8"]]
- 00bdb87c bytes 2d010294
+ 00bdf1b8 bytes 26010294
- 00bdb888 ["INT_ADD", "register:40f0:8", ["const:bdb888:8", "const:4:8"]]
- 00bdb888 ["CALL", null, ["callee:00c5f660:8"]]
+ 00bdf1c4 ["INT_ADD", "register:40f0:8", ["const:bdf1c4:8", "const:4:8"]]
+ 00bdf1c4 ["CALL", null, ["callee:00c5f660:8"]]
- 00bdb888 bytes 2e010294
+ 00bdf1c4 bytes 27010294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c7556657448a5fb0ca33a19ba57db14"></a>

### [`00bdb98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb98c.md) → [`00bdf2c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf2c8.md) _ZN8firebase4auth17PhoneAuthProvider19ForceResendingTokenC2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdb9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb98c.md#insn-00bdb9a0)
- 新版 [`00bdf2dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf2c8.md#insn-00bdf2dc)

~~~diff
- 00bdb9a0 ["INT_ADD", "register:40f0:8", ["const:bdb9a0:8", "const:4:8"]]
- 00bdb9a0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bdf2dc ["INT_ADD", "register:40f0:8", ["const:bdf2dc:8", "const:4:8"]]
+ 00bdf2dc ["CALL", null, ["callee:00c5cae0:8"]]
- 00bdb9a0 bytes 08f60194
+ 00bdf2dc bytes 01f60194
~~~


<a id="compare-ee5e17fa67807bc750caee54c0c82162"></a>

### [`00bdba24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdba24.md) → [`00bdf360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf360.md) _ZN8firebase4auth17PhoneAuthProvider19ForceResendingTokenC1ERKS2_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5f170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f170.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c62a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62a90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdba3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdba24.md#insn-00bdba3c)
- 新版 [`00bdf378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf360.md#insn-00bdf378)

~~~diff
- 00bdba3c ["INT_ADD", "register:40f0:8", ["const:bdba3c:8", "const:4:8"]]
- 00bdba3c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bdf378 ["INT_ADD", "register:40f0:8", ["const:bdf378:8", "const:4:8"]]
+ 00bdf378 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bdba3c bytes e1f50194
+ 00bdf378 bytes daf50194
~~~


<a id="compare-e59160510275686388e35be859dc10a9"></a>

### [`00bdbb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb00.md) → [`00bdf43c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf43c.md) _ZN8firebase4auth17PhoneAuthProvider19ForceResendingTokenaSERKS2_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f170.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62a90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdbb1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb00.md#insn-00bdbb1c)
- 新版 [`00bdf458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf43c.md#insn-00bdf458)

~~~diff
- 00bdbb1c ["INT_ADD", "register:40f0:8", ["const:bdbb1c:8", "const:4:8"]]
- 00bdbb1c ["CALL", null, ["callee:00c62a90:8"]]
+ 00bdf458 ["INT_ADD", "register:40f0:8", ["const:bdf458:8", "const:4:8"]]
+ 00bdf458 ["CALL", null, ["callee:00c62a90:8"]]
- 00bdbb1c bytes 950d0294
+ 00bdf458 bytes 8e0d0294
~~~


<a id="compare-ee9de4388dd2c2f2f0e5d177b846c76c"></a>

### [`00bdc5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc5f4.md) → [`00bdff30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdff30.md) _ZN8firebase4auth20JniAuthPhoneListener26nativeOnVerificationFailedEP7_JNIEnvP8_jobjectlP8_jstring

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c250.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdc61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc5f4.md#insn-00bdc61c) · [`00bdc630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc5f4.md#insn-00bdc630) · [`00bdc640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc5f4.md#insn-00bdc640)
- 新版 [`00bdff58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdff30.md#insn-00bdff58) · [`00bdff6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdff30.md#insn-00bdff6c) · [`00bdff7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdff30.md#insn-00bdff7c)

~~~diff
- 00bdc61c ["INT_ADD", "register:40f0:8", ["const:bdc61c:8", "const:4:8"]]
- 00bdc61c ["CALL", null, ["callee:00c5fb70:8"]]
+ 00bdff58 ["INT_ADD", "register:40f0:8", ["const:bdff58:8", "const:4:8"]]
+ 00bdff58 ["CALL", null, ["callee:00c5fb70:8"]]
- 00bdc61c bytes 0dff0194
+ 00bdff58 bytes 06ff0194
- 00bdc630 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdc630 ["INT_ADD", "register:40f0:8", ["const:bdc630:8", "const:4:8"]]
- 00bdc630 ["CALLIND", null, ["register:0:8"]]
+ 00bdff6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdff6c ["INT_ADD", "register:40f0:8", ["const:bdff6c:8", "const:4:8"]]
+ 00bdff6c ["CALLIND", null, ["register:0:8"]]
- 00bdc630 bytes 00013fd6
+ 00bdff6c bytes 00013fd6
- 00bdc640 ["INT_ADD", "register:40f0:8", ["const:bdc640:8", "const:4:8"]]
- 00bdc640 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00bdff7c ["INT_ADD", "register:40f0:8", ["const:bdff7c:8", "const:4:8"]]
+ 00bdff7c ["CALL", null, ["callee:00c5cb00:8"]]
- 00bdc640 bytes e8f20194
+ 00bdff7c bytes e1f20194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f4274b515eeb83429e96d2faf11acca"></a>

### [`00bdc804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc804.md) → [`00be0140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0140.md) _ZN8firebase4auth20JniAuthPhoneListener32nativeOnCodeAutoRetrievalTimeOutEP7_JNIEnvP8_jobjectlP8_jstring

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5ffe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ffe0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdc82c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc804.md#insn-00bdc82c) · [`00bdc840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc804.md#insn-00bdc840) · [`00bdc850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc804.md#insn-00bdc850)
- 新版 [`00be0168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0140.md#insn-00be0168) · [`00be017c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0140.md#insn-00be017c) · [`00be018c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0140.md#insn-00be018c)

~~~diff
- 00bdc82c ["INT_ADD", "register:40f0:8", ["const:bdc82c:8", "const:4:8"]]
- 00bdc82c ["CALL", null, ["callee:00c5ffe0:8"]]
+ 00be0168 ["INT_ADD", "register:40f0:8", ["const:be0168:8", "const:4:8"]]
+ 00be0168 ["CALL", null, ["callee:00c5ffe0:8"]]
- 00bdc82c bytes a5ff0194
+ 00be0168 bytes 9eff0194
- 00bdc840 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdc840 ["INT_ADD", "register:40f0:8", ["const:bdc840:8", "const:4:8"]]
- 00bdc840 ["CALLIND", null, ["register:0:8"]]
+ 00be017c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00be017c ["INT_ADD", "register:40f0:8", ["const:be017c:8", "const:4:8"]]
+ 00be017c ["CALLIND", null, ["register:0:8"]]
- 00bdc840 bytes 00013fd6
+ 00be017c bytes 00013fd6
- 00bdc850 ["INT_ADD", "register:40f0:8", ["const:bdc850:8", "const:4:8"]]
- 00bdc850 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00be018c ["INT_ADD", "register:40f0:8", ["const:be018c:8", "const:4:8"]]
+ 00be018c ["CALL", null, ["callee:00c5cb00:8"]]
- 00bdc850 bytes 64f20194
+ 00be018c bytes 5df20194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f9ec526abd183453e3712aac4e78e76"></a>

### [`00bdd73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd73c.md) → [`00be1078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1078.md) _ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth10CredentialEEEvPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bdb724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb724.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f130.md)
- 新版 呼出元 1件 [`00bdf060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf060.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62a50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdd750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd73c.md#insn-00bdd750)
- 新版 [`00be108c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1078.md#insn-00be108c)

~~~diff
- 00bdd750 ["INT_ADD", "register:40f0:8", ["const:bdd750:8", "const:4:8"]]
- 00bdd750 ["CALL", null, ["callee:00c62a50:8"]]
+ 00be108c ["INT_ADD", "register:40f0:8", ["const:be108c:8", "const:4:8"]]
+ 00be108c ["CALL", null, ["callee:00c62a50:8"]]
- 00bdd750 bytes 78060294
+ 00be108c bytes 71060294
~~~


<a id="compare-5e3b7ece874dd273684bcf9d6f8c6ff0"></a>

### [`00bdd870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd870.md) → [`00be11ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be11ac.md) _ZN8firebase6FutureINS_4auth10CredentialEEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f180.md) · 呼出先 3件 [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c120.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)
- 新版 呼出元 1件 [`00c62aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62aa0.md) · 呼出先 3件 [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5fa40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa40.md) [`00c5fa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdd890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd870.md#insn-00bdd890) · [`00bdd8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd870.md#insn-00bdd8a4) · [`00bdd8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd870.md#insn-00bdd8b8)
- 新版 [`00be11cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be11ac.md#insn-00be11cc) · [`00be11e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be11ac.md#insn-00be11e0) · [`00be11f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be11ac.md#insn-00be11f4)

~~~diff
- 00bdd890 ["INT_ADD", "register:40f0:8", ["const:bdd890:8", "const:4:8"]]
- 00bdd890 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00be11cc ["INT_ADD", "register:40f0:8", ["const:be11cc:8", "const:4:8"]]
+ 00be11cc ["CALL", null, ["callee:00c5f8c0:8"]]
- 00bdd890 bytes c4f90194
+ 00be11cc bytes bdf90194
- 00bdd8a4 ["INT_ADD", "register:40f0:8", ["const:bdd8a4:8", "const:4:8"]]
- 00bdd8a4 ["CALL", null, ["callee:00c5fa50:8"]]
+ 00be11e0 ["INT_ADD", "register:40f0:8", ["const:be11e0:8", "const:4:8"]]
+ 00be11e0 ["CALL", null, ["callee:00c5fa50:8"]]
- 00bdd8a4 bytes 23fa0194
+ 00be11e0 bytes 1cfa0194
- 00bdd8b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdd8b8 ["INT_ADD", "register:40f0:8", ["const:bdd8b8:8", "const:4:8"]]
- 00bdd8b8 ["CALLIND", null, ["register:0:8"]]
+ 00be11f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00be11f4 ["INT_ADD", "register:40f0:8", ["const:be11f4:8", "const:4:8"]]
+ 00be11f4 ["CALLIND", null, ["register:0:8"]]
- 00bdd8b8 bytes 00013fd6
+ 00be11f4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f116bf84afdb8054246c246ebcd707d1"></a>

### [`00bdde90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdde90.md) → [`00be17cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be17cc.md) _ZN8firebase4auth35FederatedAuthProviderFutureCallbackINS0_10AuthResultEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00bdcba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcba8.md) [`00bdd18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd18c.md) [`00bdd464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd464.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md) [`00c5f050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f050.md)
- 新版 呼出元 3件 [`00be04e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be04e4.md) [`00be0ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0ac8.md) [`00be0da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0da0.md) · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md) [`00c5fa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa50.md) [`00c62970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62970.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bddec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdde90.md#insn-00bddec8) · [`00bddee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdde90.md#insn-00bddee8) · [`00bddf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdde90.md#insn-00bddf10)
- 新版 [`00be1804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be17cc.md#insn-00be1804) · [`00be1824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be17cc.md#insn-00be1824) · [`00be184c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be17cc.md#insn-00be184c)

~~~diff
- 00bddec8 ["INT_ADD", "register:40f0:8", ["const:bddec8:8", "const:4:8"]]
- 00bddec8 ["CALL", null, ["callee:00c62970:8"]]
+ 00be1804 ["INT_ADD", "register:40f0:8", ["const:be1804:8", "const:4:8"]]
+ 00be1804 ["CALL", null, ["callee:00c62970:8"]]
- 00bddec8 bytes 62040294
+ 00be1804 bytes 5b040294
- 00bddee8 ["INT_ADD", "register:40f0:8", ["const:bddee8:8", "const:4:8"]]
- 00bddee8 ["CALL", null, ["callee:00c5fa50:8"]]
+ 00be1824 ["INT_ADD", "register:40f0:8", ["const:be1824:8", "const:4:8"]]
+ 00be1824 ["CALL", null, ["callee:00c5fa50:8"]]
- 00bddee8 bytes 92f80194
+ 00be1824 bytes 8bf80194
- 00bddf10 ["INT_ADD", "register:40f0:8", ["const:bddf10:8", "const:4:8"]]
- 00bddf10 ["CALL", null, ["callee:00c62a10:8"]]
+ 00be184c ["INT_ADD", "register:40f0:8", ["const:be184c:8", "const:4:8"]]
+ 00be184c ["CALL", null, ["callee:00c62a10:8"]]
- 00bddf10 bytes 78040294
+ 00be184c bytes 71040294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ecc324f392982c581806f58d30f1ffef"></a>

### [`00bde0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde0d4.md) → [`00be1a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1a10.md) _ZN8firebase4auth19PhoneAuthCredentialC2ERKS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f160.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62a80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bde0f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde0d4.md#insn-00bde0f8)
- 新版 [`00be1a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1a10.md#insn-00be1a34)

~~~diff
- 00bde0f8 ["INT_ADD", "register:40f0:8", ["const:bde0f8:8", "const:4:8"]]
- 00bde0f8 ["CALL", null, ["callee:00c62a80:8"]]
+ 00be1a34 ["INT_ADD", "register:40f0:8", ["const:be1a34:8", "const:4:8"]]
+ 00be1a34 ["CALL", null, ["callee:00c62a80:8"]]
- 00bde0f8 bytes 1a040294
+ 00be1a34 bytes 13040294
~~~


<a id="compare-af2c6d148ba7ce1a0eabaca11d915543"></a>

### [`00bdfd8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfd8c.md) → [`00be36c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be36c8.md) _ZN8firebase4auth29CheckAndCompleteFutureOnErrorINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEbP7_JNIEnvPNS_26Refere

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f1e0.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md) [`00c5f040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f040.md)
- 新版 呼出元 1件 [`00c62b00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b00.md) · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md) [`00c5fa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa50.md) [`00c62960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62960.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdfdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfd8c.md#insn-00bdfdc0) · [`00bdfdd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfd8c.md#insn-00bdfdd4) · [`00bdfe00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfd8c.md#insn-00bdfe00)
- 新版 [`00be36fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be36c8.md#insn-00be36fc) · [`00be3710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be36c8.md#insn-00be3710) · [`00be373c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be36c8.md#insn-00be373c)

~~~diff
- 00bdfdc0 ["INT_ADD", "register:40f0:8", ["const:bdfdc0:8", "const:4:8"]]
- 00bdfdc0 ["CALL", null, ["callee:00c62960:8"]]
+ 00be36fc ["INT_ADD", "register:40f0:8", ["const:be36fc:8", "const:4:8"]]
+ 00be36fc ["CALL", null, ["callee:00c62960:8"]]
- 00bdfdc0 bytes a0fc0194
+ 00be36fc bytes 99fc0194
- 00bdfdd4 ["INT_ADD", "register:40f0:8", ["const:bdfdd4:8", "const:4:8"]]
- 00bdfdd4 ["CALL", null, ["callee:00c5fa50:8"]]
+ 00be3710 ["INT_ADD", "register:40f0:8", ["const:be3710:8", "const:4:8"]]
+ 00be3710 ["CALL", null, ["callee:00c5fa50:8"]]
- 00bdfdd4 bytes d7f00194
+ 00be3710 bytes d0f00194
- 00bdfe00 ["INT_ADD", "register:40f0:8", ["const:bdfe00:8", "const:4:8"]]
- 00bdfe00 ["CALL", null, ["callee:00c62ae0:8"]]
+ 00be373c ["INT_ADD", "register:40f0:8", ["const:be373c:8", "const:4:8"]]
+ 00be373c ["CALL", null, ["callee:00c62ae0:8"]]
- 00bdfe00 bytes f0fc0194
+ 00be373c bytes e9fc0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97f06b2feec7e243c3e2b541583ea9fb"></a>

### [`00be2a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2a3c.md) → [`00be6378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6378.md) _ZNSt6__ndk16vectorIN8firebase4auth17UserInfoInterfaceENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f1f0.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md) [`00c5f1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f1d0.md)
- 新版 呼出元 1件 [`00c62b10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b10.md) · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f960.md) [`00c62af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62af0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2a3c.md#insn-00be2ad8) · [`00be2af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2a3c.md#insn-00be2af0) · [`00be2b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2a3c.md#insn-00be2b10)
- 新版 [`00be6414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6378.md#insn-00be6414) · [`00be642c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6378.md#insn-00be642c) · [`00be644c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6378.md#insn-00be644c)

~~~diff
- 00be2ad8 ["INT_ADD", "register:40f0:8", ["const:be2ad8:8", "const:4:8"]]
- 00be2ad8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00be6414 ["INT_ADD", "register:40f0:8", ["const:be6414:8", "const:4:8"]]
+ 00be6414 ["CALL", null, ["callee:00c5cae0:8"]]
- 00be2ad8 bytes bad90194
+ 00be6414 bytes b3d90194
- 00be2af0 ["INT_ADD", "register:40f0:8", ["const:be2af0:8", "const:4:8"]]
- 00be2af0 ["CALL", null, ["callee:00c62af0:8"]]
+ 00be642c ["INT_ADD", "register:40f0:8", ["const:be642c:8", "const:4:8"]]
+ 00be642c ["CALL", null, ["callee:00c62af0:8"]]
- 00be2af0 bytes b8f10194
+ 00be642c bytes b1f10194
- 00be2b10 ["INT_ADD", "register:40f0:8", ["const:be2b10:8", "const:4:8"]]
- 00be2b10 ["CALL", null, ["callee:00c62af0:8"]]
+ 00be644c ["INT_ADD", "register:40f0:8", ["const:be644c:8", "const:4:8"]]
+ 00be644c ["CALL", null, ["callee:00c62af0:8"]]
- 00be2b10 bytes b0f10194
+ 00be644c bytes a9f10194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43e822aaf119d06a7af5a8526a6f69cc"></a>

### [`00be2d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2d9c.md) → [`00be66d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be66d8.md) _ZNK8firebase4auth4User24ReauthenticateLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2d9c.md#insn-00be2dbc) · [`00be2dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2d9c.md#insn-00be2dc8) · [`00be2dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2d9c.md#insn-00be2dd4)
- 新版 [`00be66f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be66d8.md#insn-00be66f8) · [`00be6704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be66d8.md#insn-00be6704) · [`00be6710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be66d8.md#insn-00be6710)

~~~diff
- 00be2dbc ["INT_ADD", "register:40f0:8", ["const:be2dbc:8", "const:4:8"]]
- 00be2dbc ["CALL", null, ["callee:00c5f650:8"]]
+ 00be66f8 ["INT_ADD", "register:40f0:8", ["const:be66f8:8", "const:4:8"]]
+ 00be66f8 ["CALL", null, ["callee:00c5f650:8"]]
- 00be2dbc bytes dde30194
+ 00be66f8 bytes d6e30194
- 00be2dc8 ["INT_ADD", "register:40f0:8", ["const:be2dc8:8", "const:4:8"]]
- 00be2dc8 ["CALL", null, ["callee:00c5f660:8"]]
+ 00be6704 ["INT_ADD", "register:40f0:8", ["const:be6704:8", "const:4:8"]]
+ 00be6704 ["CALL", null, ["callee:00c5f660:8"]]
- 00be2dc8 bytes dee30194
+ 00be6704 bytes d7e30194
- 00be2dd4 ["INT_ADD", "register:40f0:8", ["const:be2dd4:8", "const:4:8"]]
- 00be2dd4 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00be6710 ["INT_ADD", "register:40f0:8", ["const:be6710:8", "const:4:8"]]
+ 00be6710 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00be2dd4 bytes 73e40194
+ 00be6710 bytes 6ce40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82a5a8d3026ebcf5423067be093321fc"></a>

### [`00be2e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2e2c.md) → [`00be6768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6768.md) _ZNK8firebase4auth4User39ReauthenticateAndRetrieveDataLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2e2c.md#insn-00be2e4c) · [`00be2e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2e2c.md#insn-00be2e58) · [`00be2e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2e2c.md#insn-00be2e64)
- 新版 [`00be6788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6768.md#insn-00be6788) · [`00be6794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6768.md#insn-00be6794) · [`00be67a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6768.md#insn-00be67a0)

~~~diff
- 00be2e4c ["INT_ADD", "register:40f0:8", ["const:be2e4c:8", "const:4:8"]]
- 00be2e4c ["CALL", null, ["callee:00c5f650:8"]]
+ 00be6788 ["INT_ADD", "register:40f0:8", ["const:be6788:8", "const:4:8"]]
+ 00be6788 ["CALL", null, ["callee:00c5f650:8"]]
- 00be2e4c bytes b9e30194
+ 00be6788 bytes b2e30194
- 00be2e58 ["INT_ADD", "register:40f0:8", ["const:be2e58:8", "const:4:8"]]
- 00be2e58 ["CALL", null, ["callee:00c5f660:8"]]
+ 00be6794 ["INT_ADD", "register:40f0:8", ["const:be6794:8", "const:4:8"]]
+ 00be6794 ["CALL", null, ["callee:00c5f660:8"]]
- 00be2e58 bytes bae30194
+ 00be6794 bytes b3e30194
- 00be2e64 ["INT_ADD", "register:40f0:8", ["const:be2e64:8", "const:4:8"]]
- 00be2e64 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00be67a0 ["INT_ADD", "register:40f0:8", ["const:be67a0:8", "const:4:8"]]
+ 00be67a0 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00be2e64 bytes 4fe40194
+ 00be67a0 bytes 48e40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da109dcee786d66410e537ef27508713"></a>

### [`00be2ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2ebc.md) → [`00be67f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be67f8.md) _ZNK8firebase4auth4User31SendEmailVerificationLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2ebc.md#insn-00be2edc) · [`00be2ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2ebc.md#insn-00be2ee8) · [`00be2ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2ebc.md#insn-00be2ef4)
- 新版 [`00be6818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be67f8.md#insn-00be6818) · [`00be6824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be67f8.md#insn-00be6824) · [`00be6830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be67f8.md#insn-00be6830)

~~~diff
- 00be2edc ["INT_ADD", "register:40f0:8", ["const:be2edc:8", "const:4:8"]]
- 00be2edc ["CALL", null, ["callee:00c5f650:8"]]
+ 00be6818 ["INT_ADD", "register:40f0:8", ["const:be6818:8", "const:4:8"]]
+ 00be6818 ["CALL", null, ["callee:00c5f650:8"]]
- 00be2edc bytes 95e30194
+ 00be6818 bytes 8ee30194
- 00be2ee8 ["INT_ADD", "register:40f0:8", ["const:be2ee8:8", "const:4:8"]]
- 00be2ee8 ["CALL", null, ["callee:00c5f660:8"]]
+ 00be6824 ["INT_ADD", "register:40f0:8", ["const:be6824:8", "const:4:8"]]
+ 00be6824 ["CALL", null, ["callee:00c5f660:8"]]
- 00be2ee8 bytes 96e30194
+ 00be6824 bytes 8fe30194
- 00be2ef4 ["INT_ADD", "register:40f0:8", ["const:be2ef4:8", "const:4:8"]]
- 00be2ef4 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00be6830 ["INT_ADD", "register:40f0:8", ["const:be6830:8", "const:4:8"]]
+ 00be6830 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00be2ef4 bytes 2be40194
+ 00be6830 bytes 24e40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a0e5fedb82dc91f3b90f9f30318c007"></a>

### [`00be2fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2fdc.md) → [`00be6918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6918.md) _ZNK8firebase4auth4User16UnlinkLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2fdc.md#insn-00be2ffc) · [`00be3008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2fdc.md#insn-00be3008) · [`00be3014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2fdc.md#insn-00be3014)
- 新版 [`00be6938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6918.md#insn-00be6938) · [`00be6944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6918.md#insn-00be6944) · [`00be6950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6918.md#insn-00be6950)

~~~diff
- 00be2ffc ["INT_ADD", "register:40f0:8", ["const:be2ffc:8", "const:4:8"]]
- 00be2ffc ["CALL", null, ["callee:00c5f650:8"]]
+ 00be6938 ["INT_ADD", "register:40f0:8", ["const:be6938:8", "const:4:8"]]
+ 00be6938 ["CALL", null, ["callee:00c5f650:8"]]
- 00be2ffc bytes 4de30194
+ 00be6938 bytes 46e30194
- 00be3008 ["INT_ADD", "register:40f0:8", ["const:be3008:8", "const:4:8"]]
- 00be3008 ["CALL", null, ["callee:00c5f660:8"]]
+ 00be6944 ["INT_ADD", "register:40f0:8", ["const:be6944:8", "const:4:8"]]
+ 00be6944 ["CALL", null, ["callee:00c5f660:8"]]
- 00be3008 bytes 4ee30194
+ 00be6944 bytes 47e30194
- 00be3014 ["INT_ADD", "register:40f0:8", ["const:be3014:8", "const:4:8"]]
- 00be3014 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00be6950 ["INT_ADD", "register:40f0:8", ["const:be6950:8", "const:4:8"]]
+ 00be6950 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00be3014 bytes e3e30194
+ 00be6950 bytes dce30194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f528dd78b29b5f537bf2edd613d8eca7"></a>

### [`00be306c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be306c.md) → [`00be69a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be69a8.md) _ZNK8firebase4auth4User27UpdateUserProfileLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be308c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be306c.md#insn-00be308c) · [`00be3098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be306c.md#insn-00be3098) · [`00be30a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be306c.md#insn-00be30a4)
- 新版 [`00be69c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be69a8.md#insn-00be69c8) · [`00be69d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be69a8.md#insn-00be69d4) · [`00be69e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be69a8.md#insn-00be69e0)

~~~diff
- 00be308c ["INT_ADD", "register:40f0:8", ["const:be308c:8", "const:4:8"]]
- 00be308c ["CALL", null, ["callee:00c5f650:8"]]
+ 00be69c8 ["INT_ADD", "register:40f0:8", ["const:be69c8:8", "const:4:8"]]
+ 00be69c8 ["CALL", null, ["callee:00c5f650:8"]]
- 00be308c bytes 29e30194
+ 00be69c8 bytes 22e30194
- 00be3098 ["INT_ADD", "register:40f0:8", ["const:be3098:8", "const:4:8"]]
- 00be3098 ["CALL", null, ["callee:00c5f660:8"]]
+ 00be69d4 ["INT_ADD", "register:40f0:8", ["const:be69d4:8", "const:4:8"]]
+ 00be69d4 ["CALL", null, ["callee:00c5f660:8"]]
- 00be3098 bytes 2ae30194
+ 00be69d4 bytes 23e30194
- 00be30a4 ["INT_ADD", "register:40f0:8", ["const:be30a4:8", "const:4:8"]]
- 00be30a4 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00be69e0 ["INT_ADD", "register:40f0:8", ["const:be69e0:8", "const:4:8"]]
+ 00be69e0 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00be30a4 bytes bfe30194
+ 00be69e0 bytes b8e30194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f7afcb023e559a01a327b344a056ceb3"></a>

### [`00be30fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be30fc.md) → [`00be6a38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6a38.md) _ZNK8firebase4auth4User16ReloadLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be311c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be30fc.md#insn-00be311c) · [`00be3128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be30fc.md#insn-00be3128) · [`00be3134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be30fc.md#insn-00be3134)
- 新版 [`00be6a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6a38.md#insn-00be6a58) · [`00be6a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6a38.md#insn-00be6a64) · [`00be6a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6a38.md#insn-00be6a70)

~~~diff
- 00be311c ["INT_ADD", "register:40f0:8", ["const:be311c:8", "const:4:8"]]
- 00be311c ["CALL", null, ["callee:00c5f650:8"]]
+ 00be6a58 ["INT_ADD", "register:40f0:8", ["const:be6a58:8", "const:4:8"]]
+ 00be6a58 ["CALL", null, ["callee:00c5f650:8"]]
- 00be311c bytes 05e30194
+ 00be6a58 bytes fee20194
- 00be3128 ["INT_ADD", "register:40f0:8", ["const:be3128:8", "const:4:8"]]
- 00be3128 ["CALL", null, ["callee:00c5f660:8"]]
+ 00be6a64 ["INT_ADD", "register:40f0:8", ["const:be6a64:8", "const:4:8"]]
+ 00be6a64 ["CALL", null, ["callee:00c5f660:8"]]
- 00be3128 bytes 06e30194
+ 00be6a64 bytes ffe20194
- 00be3134 ["INT_ADD", "register:40f0:8", ["const:be3134:8", "const:4:8"]]
- 00be3134 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00be6a70 ["INT_ADD", "register:40f0:8", ["const:be6a70:8", "const:4:8"]]
+ 00be6a70 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00be3134 bytes 9be30194
+ 00be6a70 bytes 94e30194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2dc277c401a8454ffa5f6514db866cc"></a>

### [`00be318c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be318c.md) → [`00be6ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6ac8.md) _ZNK8firebase4auth4User16DeleteLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be31ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be318c.md#insn-00be31ac) · [`00be31b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be318c.md#insn-00be31b8) · [`00be31c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be318c.md#insn-00be31c4)
- 新版 [`00be6ae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6ac8.md#insn-00be6ae8) · [`00be6af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6ac8.md#insn-00be6af4) · [`00be6b00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6ac8.md#insn-00be6b00)

~~~diff
- 00be31ac ["INT_ADD", "register:40f0:8", ["const:be31ac:8", "const:4:8"]]
- 00be31ac ["CALL", null, ["callee:00c5f650:8"]]
+ 00be6ae8 ["INT_ADD", "register:40f0:8", ["const:be6ae8:8", "const:4:8"]]
+ 00be6ae8 ["CALL", null, ["callee:00c5f650:8"]]
- 00be31ac bytes e1e20194
+ 00be6ae8 bytes dae20194
- 00be31b8 ["INT_ADD", "register:40f0:8", ["const:be31b8:8", "const:4:8"]]
- 00be31b8 ["CALL", null, ["callee:00c5f660:8"]]
+ 00be6af4 ["INT_ADD", "register:40f0:8", ["const:be6af4:8", "const:4:8"]]
+ 00be6af4 ["CALL", null, ["callee:00c5f660:8"]]
- 00be31b8 bytes e2e20194
+ 00be6af4 bytes dbe20194
- 00be31c4 ["INT_ADD", "register:40f0:8", ["const:be31c4:8", "const:4:8"]]
- 00be31c4 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00be6b00 ["INT_ADD", "register:40f0:8", ["const:be6b00:8", "const:4:8"]]
+ 00be6b00 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00be31c4 bytes 77e30194
+ 00be6b00 bytes 70e30194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe80fc70b9ffe3191d59e6b014ed5cef"></a>

### [`00be321c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be321c.md) → [`00be6b58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6b58.md) _ZNK8firebase4auth4User37UpdatePhoneNumberCredentialLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be323c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be321c.md#insn-00be323c) · [`00be3248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be321c.md#insn-00be3248) · [`00be3254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be321c.md#insn-00be3254)
- 新版 [`00be6b78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6b58.md#insn-00be6b78) · [`00be6b84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6b58.md#insn-00be6b84) · [`00be6b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6b58.md#insn-00be6b90)

~~~diff
- 00be323c ["INT_ADD", "register:40f0:8", ["const:be323c:8", "const:4:8"]]
- 00be323c ["CALL", null, ["callee:00c5f650:8"]]
+ 00be6b78 ["INT_ADD", "register:40f0:8", ["const:be6b78:8", "const:4:8"]]
+ 00be6b78 ["CALL", null, ["callee:00c5f650:8"]]
- 00be323c bytes bde20194
+ 00be6b78 bytes b6e20194
- 00be3248 ["INT_ADD", "register:40f0:8", ["const:be3248:8", "const:4:8"]]
- 00be3248 ["CALL", null, ["callee:00c5f660:8"]]
+ 00be6b84 ["INT_ADD", "register:40f0:8", ["const:be6b84:8", "const:4:8"]]
+ 00be6b84 ["CALL", null, ["callee:00c5f660:8"]]
- 00be3248 bytes bee20194
+ 00be6b84 bytes b7e20194
- 00be3254 ["INT_ADD", "register:40f0:8", ["const:be3254:8", "const:4:8"]]
- 00be3254 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00be6b90 ["INT_ADD", "register:40f0:8", ["const:be6b90:8", "const:4:8"]]
+ 00be6b90 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00be3254 bytes 53e30194
+ 00be6b90 bytes 4ce30194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f809b09837594292b04c6d920c4d9529"></a>

### [`00be32ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be32ac.md) → [`00be6be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6be8.md) _ZN8firebase4auth4User18GetTokenThreadSafeEb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 10件 [`0087c728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087c/0087c728.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bda0.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0087ef10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087e/0087ef10.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be32dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be32ac.md#insn-00be32dc) · [`00be32e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be32ac.md#insn-00be32e4) · [`00be3300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be32ac.md#insn-00be3300)
- 新版 [`00be6c18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6be8.md#insn-00be6c18) · [`00be6c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6be8.md#insn-00be6c20) · [`00be6c3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6be8.md#insn-00be6c3c)

~~~diff
- 00be32dc ["INT_ADD", "register:40f0:8", ["const:be32dc:8", "const:4:8"]]
- 00be32dc ["CALL", null, ["callee:00c5f6c0:8"]]
+ 00be6c18 ["INT_ADD", "register:40f0:8", ["const:be6c18:8", "const:4:8"]]
+ 00be6c18 ["CALL", null, ["callee:00c5f6c0:8"]]
- 00be32dc bytes b1e20194
+ 00be6c18 bytes aae20194
- 00be32e4 ["INT_ADD", "register:40f0:8", ["const:be32e4:8", "const:4:8"]]
- 00be32e4 ["CALL", null, ["callee:00c5f650:8"]]
+ 00be6c20 ["INT_ADD", "register:40f0:8", ["const:be6c20:8", "const:4:8"]]
+ 00be6c20 ["CALL", null, ["callee:00c5f650:8"]]
- 00be32e4 bytes 93e20194
+ 00be6c20 bytes 8ce20194
- 00be3300 ["COPY", "register:0:8", ["register:4040:8"]]
- 00be3300 ["INT_ADD", "register:40f0:8", ["const:be3300:8", "const:4:8"]]
- 00be3300 ["CALLIND", null, ["register:0:8"]]
+ 00be6c3c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00be6c3c ["INT_ADD", "register:40f0:8", ["const:be6c3c:8", "const:4:8"]]
+ 00be6c3c ["CALLIND", null, ["register:0:8"]]
- 00be3300 bytes 00013fd6
+ 00be6c3c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff8855ba8a5acaef87e11d6605badba1"></a>

### [`00be34f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be34f4.md) → [`00be6e30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6e30.md) _ZN8firebase4auth17UserInfoInterfaceD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5eeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eeb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c627d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c627d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be3504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be34f4.md#insn-00be3504)
- 新版 [`00be6e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6e30.md#insn-00be6e40)

~~~diff
- 00be3504 ["INT_ADD", "register:40f0:8", ["const:be3504:8", "const:4:8"]]
- 00be3504 ["CALL", null, ["callee:00c627d0:8"]]
+ 00be6e40 ["INT_ADD", "register:40f0:8", ["const:be6e40:8", "const:4:8"]]
+ 00be6e40 ["CALL", null, ["callee:00c627d0:8"]]
- 00be3504 bytes 6bee0194
+ 00be6e40 bytes 64ee0194
~~~


<a id="compare-39aae7d0d84355fcadbc30edffecc3b3"></a>

### [`00bf0d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0d74.md) → [`00bf46b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf46b0.md) _ZSt18uncaught_exceptionv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e420.md) · 呼出先 1件 [`00c5f230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f230.md)
- 新版 呼出元 1件 [`00c61d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d40.md) · 呼出先 1件 [`00c62b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf0d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0d74.md#insn-00bf0d80)
- 新版 [`00bf46bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf46b0.md#insn-00bf46bc)

~~~diff
- 00bf0d80 ["INT_ADD", "register:40f0:8", ["const:bf0d80:8", "const:4:8"]]
- 00bf0d80 ["CALL", null, ["callee:00c62b50:8"]]
+ 00bf46bc ["INT_ADD", "register:40f0:8", ["const:bf46bc:8", "const:4:8"]]
+ 00bf46bc ["CALL", null, ["callee:00c62b50:8"]]
- 00bf0d80 bytes 2cb90194
+ 00bf46bc bytes 25b90194
~~~


<a id="compare-e43644451c6adb7fccb02e3a9b4c97af"></a>

### [`00bf0e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0e5c.md) → [`00bf4798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4798.md) _ZSt17current_exceptionv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59890.md) · 呼出先 1件 [`00c5f270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f270.md)
- 新版 呼出元 1件 [`00c5d1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d1b0.md) · 呼出先 1件 [`00c62b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf0e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0e5c.md#insn-00bf0e70)
- 新版 [`00bf47ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4798.md#insn-00bf47ac)

~~~diff
- 00bf0e70 ["INT_ADD", "register:40f0:8", ["const:bf0e70:8", "const:4:8"]]
- 00bf0e70 ["CALL", null, ["callee:00c62b90:8"]]
+ 00bf47ac ["INT_ADD", "register:40f0:8", ["const:bf47ac:8", "const:4:8"]]
+ 00bf47ac ["CALL", null, ["callee:00c62b90:8"]]
- 00bf0e70 bytes 00b90194
+ 00bf47ac bytes f9b80194
~~~


<a id="compare-9a291fa9a994aab657badf81b2ec1d51"></a>

### [`00bf0ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0ea0.md) → [`00bf47dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf47dc.md) _ZNSt16nested_exceptionD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f280.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62ba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ba0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf0eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0ea0.md#insn-00bf0eb4)
- 新版 [`00bf47f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf47dc.md#insn-00bf47f0)

~~~diff
- 00bf0eb4 ["INT_ADD", "register:40f0:8", ["const:bf0eb4:8", "const:4:8"]]
- 00bf0eb4 ["CALL", null, ["callee:00c62ba0:8"]]
+ 00bf47f0 ["INT_ADD", "register:40f0:8", ["const:bf47f0:8", "const:4:8"]]
+ 00bf47f0 ["CALL", null, ["callee:00c62ba0:8"]]
- 00bf0eb4 bytes f3b80194
+ 00bf47f0 bytes ecb80194
~~~


<a id="compare-78eda0f7d0fa6a019b3f4ac26f4e7293"></a>

### [`00bf0ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0ecc.md) → [`00bf4808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4808.md) _ZNKSt16nested_exception14rethrow_nestedEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c597e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597e0.md) [`00c597f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597f0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md) [`00c5d100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d100.md) [`00c5d110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d110.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf0ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0ecc.md#insn-00bf0ef0) · [`00bf0ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0ecc.md#insn-00bf0ef8) · [`00bf0f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0ecc.md#insn-00bf0f04)
- 新版 [`00bf482c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4808.md#insn-00bf482c) · [`00bf4834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4808.md#insn-00bf4834) · [`00bf4840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4808.md#insn-00bf4840)

~~~diff
- 00bf0ef0 ["INT_ADD", "register:40f0:8", ["const:bf0ef0:8", "const:4:8"]]
- 00bf0ef0 ["CALL", null, ["callee:00c5cf40:8"]]
+ 00bf482c ["INT_ADD", "register:40f0:8", ["const:bf482c:8", "const:4:8"]]
+ 00bf482c ["CALL", null, ["callee:00c5cf40:8"]]
- 00bf0ef0 bytes cca10194
+ 00bf482c bytes c5a10194
- 00bf0ef8 ["INT_ADD", "register:40f0:8", ["const:bf0ef8:8", "const:4:8"]]
- 00bf0ef8 ["CALL", null, ["callee:00c5cc70:8"]]
+ 00bf4834 ["INT_ADD", "register:40f0:8", ["const:bf4834:8", "const:4:8"]]
+ 00bf4834 ["CALL", null, ["callee:00c5cc70:8"]]
- 00bf0ef8 bytes 16a10194
+ 00bf4834 bytes 0fa10194
- 00bf0f04 ["INT_ADD", "register:40f0:8", ["const:bf0f04:8", "const:4:8"]]
- 00bf0f04 ["CALL", null, ["callee:00c5d100:8"]]
+ 00bf4840 ["INT_ADD", "register:40f0:8", ["const:bf4840:8", "const:4:8"]]
+ 00bf4840 ["CALL", null, ["callee:00c5d100:8"]]
- 00bf0f04 bytes 37a20194
+ 00bf4840 bytes 30a20194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c8c399b50f9742c1640debb68b62b81"></a>

### [`00bf0f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0f24.md) → [`00bf4860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4860.md) _ZSt17rethrow_exceptionSt13exception_ptr

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c597f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597f0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5f290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f290.md)
- 新版 呼出元 1件 [`00c5d110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d110.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c62bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62bb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf0f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0f24.md#insn-00bf0f34) · [`00bf0f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0f24.md#insn-00bf0f38)
- 新版 [`00bf4870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4860.md#insn-00bf4870) · [`00bf4874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4860.md#insn-00bf4874)

~~~diff
- 00bf0f34 ["INT_ADD", "register:40f0:8", ["const:bf0f34:8", "const:4:8"]]
- 00bf0f34 ["CALL", null, ["callee:00c62bb0:8"]]
+ 00bf4870 ["INT_ADD", "register:40f0:8", ["const:bf4870:8", "const:4:8"]]
+ 00bf4870 ["CALL", null, ["callee:00c62bb0:8"]]
- 00bf0f34 bytes d7b80194
+ 00bf4870 bytes d0b80194
- 00bf0f38 ["INT_ADD", "register:40f0:8", ["const:bf0f38:8", "const:4:8"]]
- 00bf0f38 ["CALL", null, ["callee:00c5cc70:8"]]
+ 00bf4874 ["INT_ADD", "register:40f0:8", ["const:bf4874:8", "const:4:8"]]
+ 00bf4874 ["CALL", null, ["callee:00c5cc70:8"]]
- 00bf0f38 bytes 06a10194
+ 00bf4874 bytes ffa00194
~~~


<a id="compare-161664cab7bcdb3cdc278acfb8fcb941"></a>

### [`00bf17dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf17dc.md) → [`00bf5118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5118.md) _ZNSt6__ndk119__shared_weak_count10__add_weakEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf17f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf17dc.md#insn-00bf17f0)
- 新版 [`00bf512c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5118.md#insn-00bf512c)

~~~diff
- 00bf17f0 ["INT_ADD", "register:40f0:8", ["const:bf17f0:8", "const:4:8"]]
- 00bf17f0 ["CALL", null, ["callee:00c58920:8"]]
+ 00bf512c ["INT_ADD", "register:40f0:8", ["const:bf512c:8", "const:4:8"]]
+ 00bf512c ["CALL", null, ["callee:00c58920:8"]]
- 00bf17f0 bytes 008e0194
+ 00bf512c bytes fd8d0194
~~~


<a id="compare-9b1dd618338660d0c8a739cbeac16606"></a>

### [`00bf187c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf187c.md) → [`00bf51b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf51b8.md) _ZNSt6__ndk119__shared_weak_count14__release_weakEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) · 呼出先 1件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) · 呼出先 1件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf18a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf187c.md#insn-00bf18a0)
- 新版 [`00bf51dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf51b8.md#insn-00bf51dc)

~~~diff
- 00bf18a0 ["INT_ADD", "register:40f0:8", ["const:bf18a0:8", "const:4:8"]]
- 00bf18a0 ["CALL", null, ["callee:00c58950:8"]]
+ 00bf51dc ["INT_ADD", "register:40f0:8", ["const:bf51dc:8", "const:4:8"]]
+ 00bf51dc ["CALL", null, ["callee:00c58950:8"]]
- 00bf18a0 bytes e08d0194
+ 00bf51dc bytes dd8d0194
~~~


<a id="compare-1c9b89daa02427965f3a53be19f58393"></a>

### [`00bf18d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf18d4.md) → [`00bf5210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5210.md) _ZNSt6__ndk119__shared_weak_count4lockEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59820.md) · 呼出先 1件 [`00c54f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54f20.md)
- 新版 呼出元 1件 [`00c5d140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d140.md) · 呼出先 1件 [`00c58850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58850.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf1904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf18d4.md#insn-00bf1904)
- 新版 [`00bf5240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5210.md#insn-00bf5240)

~~~diff
- 00bf1904 ["INT_ADD", "register:40f0:8", ["const:bf1904:8", "const:4:8"]]
- 00bf1904 ["CALL", null, ["callee:00c58850:8"]]
+ 00bf5240 ["INT_ADD", "register:40f0:8", ["const:bf5240:8", "const:4:8"]]
+ 00bf5240 ["CALL", null, ["callee:00c58850:8"]]
- 00bf1904 bytes 878d0194
+ 00bf5240 bytes 848d0194
~~~


<a id="compare-01da753b642697aa8cc9027c6f85e854"></a>

### [`00bf1940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1940.md) → [`00bf527c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf527c.md) _ZNSt6__ndk18__sp_mut4lockEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf1950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1940.md#insn-00bf1950)
- 新版 [`00bf528c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf527c.md#insn-00bf528c)

~~~diff
- 00bf1950 ["INT_ADD", "register:40f0:8", ["const:bf1950:8", "const:4:8"]]
- 00bf1950 ["CALL", null, ["callee:00c602f0:8"]]
+ 00bf528c ["INT_ADD", "register:40f0:8", ["const:bf528c:8", "const:4:8"]]
+ 00bf528c ["CALL", null, ["callee:00c602f0:8"]]
- 00bf1950 bytes 20ac0194
+ 00bf528c bytes 19ac0194
~~~


<a id="compare-0ac77c46c43b5ebc70ec4ed3cf8bdd39"></a>

### [`00bf1964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1964.md) → [`00bf52a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf52a0.md) _ZNSt6__ndk18__sp_mut6unlockEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf1974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1964.md#insn-00bf1974)
- 新版 [`00bf52b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf52a0.md#insn-00bf52b0)

~~~diff
- 00bf1974 ["INT_ADD", "register:40f0:8", ["const:bf1974:8", "const:4:8"]]
- 00bf1974 ["CALL", null, ["callee:00c60300:8"]]
+ 00bf52b0 ["INT_ADD", "register:40f0:8", ["const:bf52b0:8", "const:4:8"]]
+ 00bf52b0 ["CALL", null, ["callee:00c60300:8"]]
- 00bf1974 bytes 1bac0194
+ 00bf52b0 bytes 14ac0194
~~~


<a id="compare-dc06342cb5237ad3c43240ac01804f07"></a>

### [`00bf1988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1988.md) → [`00bf52c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf52c4.md) _ZNSt6__ndk112__get_sp_mutEPKv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bf5310",
      "incomplete_value": true,
      "site": "00bf5314",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca9738:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "INT_AND",
              [
                "leaf",
                "const:3:4"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf19d4",
      "incomplete_value": true,
      "site": "00bf19d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca5a18:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "INT_AND",
              [
                "leaf",
                "const:3:4"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bf19c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1988.md#insn-00bf19c8)
- 新版 [`00bf5304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf52c4.md#insn-00bf5304)

~~~diff
- 00bf19c8 ["COPY", "register:4048:8", ["const:ca5a18:8"]]
+ 00bf5304 ["COPY", "register:4048:8", ["const:ca9738:8"]]
- 00bf19c8 bytes 89025a10
+ 00bf5304 bytes a9215a10
~~~


<a id="compare-7fa4217310847dfdd1301152f189c560"></a>

### [`00bf1bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1bb8.md) → [`00bf54f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf54f4.md) _ZNSt11logic_erroraSERKS_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54fc0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c588f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c588f0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf1be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1bb8.md#insn-00bf1be0) · [`00bf1bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1bb8.md#insn-00bf1bec) · [`00bf1bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1bb8.md#insn-00bf1bfc)
- 新版 [`00bf551c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf54f4.md#insn-00bf551c) · [`00bf5528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf54f4.md#insn-00bf5528) · [`00bf5538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf54f4.md#insn-00bf5538)

~~~diff
- 00bf1be0 ["INT_ADD", "register:40f0:8", ["const:bf1be0:8", "const:4:8"]]
- 00bf1be0 ["CALL", null, ["callee:00c588f0:8"]]
+ 00bf551c ["INT_ADD", "register:40f0:8", ["const:bf551c:8", "const:4:8"]]
+ 00bf551c ["CALL", null, ["callee:00c588f0:8"]]
- 00bf1be0 bytes f88c0194
+ 00bf551c bytes f58c0194
- 00bf1bec ["INT_ADD", "register:40f0:8", ["const:bf1bec:8", "const:4:8"]]
- 00bf1bec ["CALL", null, ["callee:00c588f0:8"]]
+ 00bf5528 ["INT_ADD", "register:40f0:8", ["const:bf5528:8", "const:4:8"]]
+ 00bf5528 ["CALL", null, ["callee:00c588f0:8"]]
- 00bf1bec bytes f58c0194
+ 00bf5528 bytes f28c0194
- 00bf1bfc ["INT_ADD", "register:40f0:8", ["const:bf1bfc:8", "const:4:8"]]
- 00bf1bfc ["CALL", null, ["callee:00c5cb00:8"]]
+ 00bf5538 ["INT_ADD", "register:40f0:8", ["const:bf5538:8", "const:4:8"]]
+ 00bf5538 ["CALL", null, ["callee:00c5cb00:8"]]
- 00bf1bfc bytes 799d0194
+ 00bf5538 bytes 729d0194
~~~


<a id="compare-90f080a990b48c1d31cfe8914646fa89"></a>

### [`00bf20a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf20a4.md) → [`00bf59e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf59e0.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6__initEPKcmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf20a4.md#insn-00bf2100) · [`00bf2124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf20a4.md#insn-00bf2124) · [`00bf2144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf20a4.md#insn-00bf2144)
- 新版 [`00bf5a3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf59e0.md#insn-00bf5a3c) · [`00bf5a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf59e0.md#insn-00bf5a60) · [`00bf5a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf59e0.md#insn-00bf5a80)

~~~diff
- 00bf2100 ["INT_ADD", "register:40f0:8", ["const:bf2100:8", "const:4:8"]]
- 00bf2100 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bf5a3c ["INT_ADD", "register:40f0:8", ["const:bf5a3c:8", "const:4:8"]]
+ 00bf5a3c ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf2100 bytes 309c0194
+ 00bf5a3c bytes 299c0194
- 00bf2124 ["INT_ADD", "register:40f0:8", ["const:bf2124:8", "const:4:8"]]
- 00bf2124 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf5a60 ["INT_ADD", "register:40f0:8", ["const:bf5a60:8", "const:4:8"]]
+ 00bf5a60 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf2124 bytes 539c0194
+ 00bf5a60 bytes 4c9c0194
- 00bf2144 ["INT_ADD", "register:40f0:8", ["const:bf2144:8", "const:4:8"]]
- 00bf2144 ["CALL", null, ["callee:0043dd04:8"]]
+ 00bf5a80 ["INT_ADD", "register:40f0:8", ["const:bf5a80:8", "const:4:8"]]
+ 00bf5a80 ["CALL", null, ["callee:0043dd04:8"]]
- 00bf2144 bytes 6426e197
+ 00bf5a80 bytes a120e197
~~~


<a id="compare-9d74bec8391365a345fe7a41df4ac9d3"></a>

### [`00bf2174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2174.md) → [`00bf5ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5ab0.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7replaceEmmPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c593b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593b0.md) · 呼出先 2件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c593a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593a0.md)
- 新版 呼出元 1件 [`00c5ccd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ccd0.md) · 呼出先 2件 [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5ccc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ccc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf219c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2174.md#insn-00bf219c)
- 新版 [`00bf5ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5ab0.md#insn-00bf5ad8)

~~~diff
- 00bf219c ["INT_ADD", "register:40f0:8", ["const:bf219c:8", "const:4:8"]]
- 00bf219c ["CALL", null, ["callee:00c5cc30:8"]]
+ 00bf5ad8 ["INT_ADD", "register:40f0:8", ["const:bf5ad8:8", "const:4:8"]]
+ 00bf5ad8 ["CALL", null, ["callee:00c5cc30:8"]]
- 00bf219c bytes 5d9c0194
+ 00bf5ad8 bytes 569c0194
~~~


<a id="compare-6723d4db5f08023417bb85cd534f9b98"></a>

### [`00bf21f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf21f4.md) → [`00bf5b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5b30.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE16find_last_not_ofEPKcmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf21f4.md#insn-00bf2250)
- 新版 [`00bf5b8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5b30.md#insn-00bf5b8c)

~~~diff
- 00bf2250 ["INT_ADD", "register:40f0:8", ["const:bf2250:8", "const:4:8"]]
- 00bf2250 ["CALL", null, ["callee:00c5cc20:8"]]
+ 00bf5b8c ["INT_ADD", "register:40f0:8", ["const:bf5b8c:8", "const:4:8"]]
+ 00bf5b8c ["CALL", null, ["callee:00c5cc20:8"]]
- 00bf2250 bytes 2c9c0194
+ 00bf5b8c bytes 259c0194
~~~


<a id="compare-c2d5f8f8b73caa8f80a663b52a1a4310"></a>

### [`00bf228c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf228c.md) → [`00bf5bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5bc8.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE17find_first_not_ofEPKcmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf22e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf228c.md#insn-00bf22e0)
- 新版 [`00bf5c1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5bc8.md#insn-00bf5c1c)

~~~diff
- 00bf22e0 ["INT_ADD", "register:40f0:8", ["const:bf22e0:8", "const:4:8"]]
- 00bf22e0 ["CALL", null, ["callee:00c5cc20:8"]]
+ 00bf5c1c ["INT_ADD", "register:40f0:8", ["const:bf5c1c:8", "const:4:8"]]
+ 00bf5c1c ["CALL", null, ["callee:00c5cc20:8"]]
- 00bf22e0 bytes 089c0194
+ 00bf5c1c bytes 019c0194
~~~


<a id="compare-27790e8a6bd9ba380e0ab9380606b852"></a>

### [`00bf2318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2318.md) → [`00bf5c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5c54.md) FUN_00bf5c54

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bf25e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf25e0.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00bf5f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5f1c.md) · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf23c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2318.md#insn-00bf23c4) · [`00bf23dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2318.md#insn-00bf23dc) · [`00bf23fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2318.md#insn-00bf23fc)
- 新版 [`00bf5d00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5c54.md#insn-00bf5d00) · [`00bf5d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5c54.md#insn-00bf5d18) · [`00bf5d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5c54.md#insn-00bf5d38)

~~~diff
- 00bf23c4 ["INT_ADD", "register:40f0:8", ["const:bf23c4:8", "const:4:8"]]
- 00bf23c4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bf5d00 ["INT_ADD", "register:40f0:8", ["const:bf5d00:8", "const:4:8"]]
+ 00bf5d00 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf23c4 bytes 7f9b0194
+ 00bf5d00 bytes 789b0194
- 00bf23dc ["INT_ADD", "register:40f0:8", ["const:bf23dc:8", "const:4:8"]]
- 00bf23dc ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf5d18 ["INT_ADD", "register:40f0:8", ["const:bf5d18:8", "const:4:8"]]
+ 00bf5d18 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf23dc bytes a59b0194
+ 00bf5d18 bytes 9e9b0194
- 00bf23fc ["INT_ADD", "register:40f0:8", ["const:bf23fc:8", "const:4:8"]]
- 00bf23fc ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf5d38 ["INT_ADD", "register:40f0:8", ["const:bf5d38:8", "const:4:8"]]
+ 00bf5d38 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf23fc bytes 9d9b0194
+ 00bf5d38 bytes 969b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca37b2847d4db4d040cc230838f7caa1"></a>

### [`00bf2480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2480.md) → [`00bf5dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5dbc.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6__initEPKcm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf24dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2480.md#insn-00bf24dc) · [`00bf24fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2480.md#insn-00bf24fc) · [`00bf251c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2480.md#insn-00bf251c)
- 新版 [`00bf5e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5dbc.md#insn-00bf5e18) · [`00bf5e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5dbc.md#insn-00bf5e38) · [`00bf5e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5dbc.md#insn-00bf5e58)

~~~diff
- 00bf24dc ["INT_ADD", "register:40f0:8", ["const:bf24dc:8", "const:4:8"]]
- 00bf24dc ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bf5e18 ["INT_ADD", "register:40f0:8", ["const:bf5e18:8", "const:4:8"]]
+ 00bf5e18 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf24dc bytes 399b0194
+ 00bf5e18 bytes 329b0194
- 00bf24fc ["INT_ADD", "register:40f0:8", ["const:bf24fc:8", "const:4:8"]]
- 00bf24fc ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf5e38 ["INT_ADD", "register:40f0:8", ["const:bf5e38:8", "const:4:8"]]
+ 00bf5e38 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf24fc bytes 5d9b0194
+ 00bf5e38 bytes 569b0194
- 00bf251c ["INT_ADD", "register:40f0:8", ["const:bf251c:8", "const:4:8"]]
- 00bf251c ["CALL", null, ["callee:0043dd04:8"]]
+ 00bf5e58 ["INT_ADD", "register:40f0:8", ["const:bf5e58:8", "const:4:8"]]
+ 00bf5e58 ["CALL", null, ["callee:0043dd04:8"]]
- 00bf251c bytes 6e25e197
+ 00bf5e58 bytes ab1fe197
~~~


<a id="compare-d8b8bedcc25734cd23aa986b23e4fd27"></a>

### [`00bf2520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2520.md) → [`00bf5e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5e5c.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE2atEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2520.md#insn-00bf2560)
- 新版 [`00bf5e9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5e5c.md#insn-00bf5e9c)

~~~diff
- 00bf2560 ["INT_ADD", "register:40f0:8", ["const:bf2560:8", "const:4:8"]]
- 00bf2560 ["CALL", null, ["callee:00444ebc:8"]]
+ 00bf5e9c ["INT_ADD", "register:40f0:8", ["const:bf5e9c:8", "const:4:8"]]
+ 00bf5e9c ["CALL", null, ["callee:00444ebc:8"]]
- 00bf2560 bytes cb41e197
+ 00bf5e9c bytes 083ce197
~~~


<a id="compare-3450b04f9efc5228cfdc5a9c9385cc63"></a>

### [`00bf25e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf25e0.md) → [`00bf5f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5f1c.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7replaceEmmmc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00bf2318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2318.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00bf5c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5c54.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf25e0.md#insn-00bf2678) · [`00bf26b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf25e0.md#insn-00bf26b0) · [`00bf26c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf25e0.md#insn-00bf26c4)
- 新版 [`00bf5fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5f1c.md#insn-00bf5fb4) · [`00bf5fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5f1c.md#insn-00bf5fec) · [`00bf6000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5f1c.md#insn-00bf6000)

~~~diff
- 00bf2678 ["INT_ADD", "register:40f0:8", ["const:bf2678:8", "const:4:8"]]
- 00bf2678 ["CALL", null, ["callee:00bf5c54:8"]]
+ 00bf5fb4 ["INT_ADD", "register:40f0:8", ["const:bf5fb4:8", "const:4:8"]]
+ 00bf5fb4 ["CALL", null, ["callee:00bf5c54:8"]]
- 00bf2678 bytes 28ffff97
+ 00bf5fb4 bytes 28ffff97
- 00bf26b0 ["INT_ADD", "register:40f0:8", ["const:bf26b0:8", "const:4:8"]]
- 00bf26b0 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf5fec ["INT_ADD", "register:40f0:8", ["const:bf5fec:8", "const:4:8"]]
+ 00bf5fec ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf26b0 bytes f09a0194
+ 00bf5fec bytes e99a0194
- 00bf26c4 ["INT_ADD", "register:40f0:8", ["const:bf26c4:8", "const:4:8"]]
- 00bf26c4 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00bf6000 ["INT_ADD", "register:40f0:8", ["const:bf6000:8", "const:4:8"]]
+ 00bf6000 ["CALL", null, ["callee:00c5cce0:8"]]
- 00bf26c4 bytes 3f9b0194
+ 00bf6000 bytes 389b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ddc6df75921eac42edcdc802459292d7"></a>

### [`00bf2714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2714.md) → [`00bf6050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6050.md) FUN_00bf6050

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00bf2860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2860.md) [`00bf32ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32ac.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 2件 [`00bf619c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf619c.md) [`00bf6be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6be8.md) · 呼出先 5件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2714.md#insn-00bf27c4) · [`00bf2804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2714.md#insn-00bf2804) · [`00bf2814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2714.md#insn-00bf2814)
- 新版 [`00bf6100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6050.md#insn-00bf6100) · [`00bf6140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6050.md#insn-00bf6140) · [`00bf6150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6050.md#insn-00bf6150)

~~~diff
- 00bf27c4 ["INT_ADD", "register:40f0:8", ["const:bf27c4:8", "const:4:8"]]
- 00bf27c4 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf6100 ["INT_ADD", "register:40f0:8", ["const:bf6100:8", "const:4:8"]]
+ 00bf6100 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf27c4 bytes ab9a0194
+ 00bf6100 bytes a49a0194
- 00bf2804 ["INT_ADD", "register:40f0:8", ["const:bf2804:8", "const:4:8"]]
- 00bf2804 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bf6140 ["INT_ADD", "register:40f0:8", ["const:bf6140:8", "const:4:8"]]
+ 00bf6140 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf2804 bytes 6f9a0194
+ 00bf6140 bytes 689a0194
- 00bf2814 ["INT_ADD", "register:40f0:8", ["const:bf2814:8", "const:4:8"]]
- 00bf2814 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00bf6150 ["INT_ADD", "register:40f0:8", ["const:bf6150:8", "const:4:8"]]
+ 00bf6150 ["CALL", null, ["callee:00c5cc50:8"]]
- 00bf2814 bytes c79a0194
+ 00bf6150 bytes c09a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c361bcee3f7b4f36b4c2b9f62424db26"></a>

### [`00bf2860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2860.md) → [`00bf619c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf619c.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignERKS5_mm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00bf2714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2714.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00bf6050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6050.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf28ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2860.md#insn-00bf28ac)
- 新版 [`00bf61e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf619c.md#insn-00bf61e8)

~~~diff
- 00bf28ac ["INT_ADD", "register:40f0:8", ["const:bf28ac:8", "const:4:8"]]
- 00bf28ac ["CALL", null, ["callee:00444ebc:8"]]
+ 00bf61e8 ["INT_ADD", "register:40f0:8", ["const:bf61e8:8", "const:4:8"]]
+ 00bf61e8 ["CALL", null, ["callee:00444ebc:8"]]
- 00bf28ac bytes f840e197
+ 00bf61e8 bytes 353be197
~~~


<a id="compare-dbc0ac96554075852b5039700232135e"></a>

### [`00bf28b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf28b0.md) → [`00bf61ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf61ec.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4copyEPcmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf28b0.md#insn-00bf2904) · [`00bf291c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf28b0.md#insn-00bf291c)
- 新版 [`00bf6240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf61ec.md#insn-00bf6240) · [`00bf6258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf61ec.md#insn-00bf6258)

~~~diff
- 00bf2904 ["INT_ADD", "register:40f0:8", ["const:bf2904:8", "const:4:8"]]
- 00bf2904 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf6240 ["INT_ADD", "register:40f0:8", ["const:bf6240:8", "const:4:8"]]
+ 00bf6240 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf2904 bytes 5b9a0194
+ 00bf6240 bytes 549a0194
- 00bf291c ["INT_ADD", "register:40f0:8", ["const:bf291c:8", "const:4:8"]]
- 00bf291c ["CALL", null, ["callee:00444ebc:8"]]
+ 00bf6258 ["INT_ADD", "register:40f0:8", ["const:bf6258:8", "const:4:8"]]
+ 00bf6258 ["CALL", null, ["callee:00444ebc:8"]]
- 00bf291c bytes dc40e197
+ 00bf6258 bytes 193be197
~~~


<a id="compare-232b980e3f00207161568ce5340bd163"></a>

### [`00bf2920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2920.md) → [`00bf625c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf625c.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC1ERKS5_mmRKS4_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf29ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2920.md#insn-00bf29ac) · [`00bf29cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2920.md#insn-00bf29cc) · [`00bf29f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2920.md#insn-00bf29f0)
- 新版 [`00bf62e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf625c.md#insn-00bf62e8) · [`00bf6308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf625c.md#insn-00bf6308) · [`00bf632c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf625c.md#insn-00bf632c)

~~~diff
- 00bf29ac ["INT_ADD", "register:40f0:8", ["const:bf29ac:8", "const:4:8"]]
- 00bf29ac ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bf62e8 ["INT_ADD", "register:40f0:8", ["const:bf62e8:8", "const:4:8"]]
+ 00bf62e8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf29ac bytes 059a0194
+ 00bf62e8 bytes fe990194
- 00bf29cc ["INT_ADD", "register:40f0:8", ["const:bf29cc:8", "const:4:8"]]
- 00bf29cc ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf6308 ["INT_ADD", "register:40f0:8", ["const:bf6308:8", "const:4:8"]]
+ 00bf6308 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf29cc bytes 299a0194
+ 00bf6308 bytes 229a0194
- 00bf29f0 ["INT_ADD", "register:40f0:8", ["const:bf29f0:8", "const:4:8"]]
- 00bf29f0 ["CALL", null, ["callee:00444ebc:8"]]
+ 00bf632c ["INT_ADD", "register:40f0:8", ["const:bf632c:8", "const:4:8"]]
+ 00bf632c ["CALL", null, ["callee:00444ebc:8"]]
- 00bf29f0 bytes a740e197
+ 00bf632c bytes e43ae197
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76e5371954b5f81567d077859b1d94a4"></a>

### [`00bf29fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf29fc.md) → [`00bf6338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6338.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59900.md) · 呼出先 1件 [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md)
- 新版 呼出元 1件 [`00c5d220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d220.md) · 呼出先 1件 [`00c5cc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf29fc.md#insn-00bf2a44)
- 新版 [`00bf6380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6338.md#insn-00bf6380)

~~~diff
- 00bf2a44 ["INT_ADD", "register:40f0:8", ["const:bf2a44:8", "const:4:8"]]
- 00bf2a44 ["CALL", null, ["callee:00c5cc20:8"]]
+ 00bf6380 ["INT_ADD", "register:40f0:8", ["const:bf6380:8", "const:4:8"]]
+ 00bf6380 ["CALL", null, ["callee:00c5cc20:8"]]
- 00bf2a44 bytes 2f9a0194
+ 00bf6380 bytes 289a0194
~~~


<a id="compare-7e4e41aea43422e9504e0650423fd04d"></a>

### [`00bf2a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2a6c.md) → [`00bf63a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf63a8.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6__initEmc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2a6c.md#insn-00bf2ac8) · [`00bf2ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2a6c.md#insn-00bf2ae8) · [`00bf2b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2a6c.md#insn-00bf2b08)
- 新版 [`00bf6404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf63a8.md#insn-00bf6404) · [`00bf6424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf63a8.md#insn-00bf6424) · [`00bf6444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf63a8.md#insn-00bf6444)

~~~diff
- 00bf2ac8 ["INT_ADD", "register:40f0:8", ["const:bf2ac8:8", "const:4:8"]]
- 00bf2ac8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bf6404 ["INT_ADD", "register:40f0:8", ["const:bf6404:8", "const:4:8"]]
+ 00bf6404 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf2ac8 bytes be990194
+ 00bf6404 bytes b7990194
- 00bf2ae8 ["INT_ADD", "register:40f0:8", ["const:bf2ae8:8", "const:4:8"]]
- 00bf2ae8 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00bf6424 ["INT_ADD", "register:40f0:8", ["const:bf6424:8", "const:4:8"]]
+ 00bf6424 ["CALL", null, ["callee:00c5cce0:8"]]
- 00bf2ae8 bytes 369a0194
+ 00bf6424 bytes 2f9a0194
- 00bf2b08 ["INT_ADD", "register:40f0:8", ["const:bf2b08:8", "const:4:8"]]
- 00bf2b08 ["CALL", null, ["callee:0043dd04:8"]]
+ 00bf6444 ["INT_ADD", "register:40f0:8", ["const:bf6444:8", "const:4:8"]]
+ 00bf6444 ["CALL", null, ["callee:0043dd04:8"]]
- 00bf2b08 bytes f323e197
+ 00bf6444 bytes 301ee197
~~~


<a id="compare-524a5e9c63159f242a52e404aace3466"></a>

### [`00bf2b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2b0c.md) → [`00bf6448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6448.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) · 呼出先 2件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c5a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a300.md)
- 新版 呼出元 1件 [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md) · 呼出先 2件 [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5dc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2b0c.md#insn-00bf2b30)
- 新版 [`00bf646c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6448.md#insn-00bf646c)

~~~diff
- 00bf2b30 ["INT_ADD", "register:40f0:8", ["const:bf2b30:8", "const:4:8"]]
- 00bf2b30 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00bf646c ["INT_ADD", "register:40f0:8", ["const:bf646c:8", "const:4:8"]]
+ 00bf646c ["CALL", null, ["callee:00c5cc30:8"]]
- 00bf2b30 bytes f8990194
+ 00bf646c bytes f1990194
~~~


<a id="compare-819510bc995650e4479820859f044e5b"></a>

### [`00bf2b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2b58.md) → [`00bf6494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6494.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE12find_last_ofEPKcmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2b58.md#insn-00bf2bb4)
- 新版 [`00bf64f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6494.md#insn-00bf64f0)

~~~diff
- 00bf2bb4 ["INT_ADD", "register:40f0:8", ["const:bf2bb4:8", "const:4:8"]]
- 00bf2bb4 ["CALL", null, ["callee:00c5cc20:8"]]
+ 00bf64f0 ["INT_ADD", "register:40f0:8", ["const:bf64f0:8", "const:4:8"]]
+ 00bf64f0 ["CALL", null, ["callee:00c5cc20:8"]]
- 00bf2bb4 bytes d3990194
+ 00bf64f0 bytes cc990194
~~~


<a id="compare-48fc7eb31baf4e09740ba33e793b0b3c"></a>

### [`00bf2be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2be0.md) → [`00bf651c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf651c.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59930.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00c5d250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d250.md) · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2be0.md#insn-00bf2cac) · [`00bf2cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2be0.md#insn-00bf2cbc) · [`00bf2ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2be0.md#insn-00bf2ccc)
- 新版 [`00bf65e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf651c.md#insn-00bf65e8) · [`00bf65f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf651c.md#insn-00bf65f8) · [`00bf6608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf651c.md#insn-00bf6608)

~~~diff
- 00bf2cac ["INT_ADD", "register:40f0:8", ["const:bf2cac:8", "const:4:8"]]
- 00bf2cac ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bf65e8 ["INT_ADD", "register:40f0:8", ["const:bf65e8:8", "const:4:8"]]
+ 00bf65e8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf2cac bytes 45990194
+ 00bf65e8 bytes 3e990194
- 00bf2cbc ["INT_ADD", "register:40f0:8", ["const:bf2cbc:8", "const:4:8"]]
- 00bf2cbc ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf65f8 ["INT_ADD", "register:40f0:8", ["const:bf65f8:8", "const:4:8"]]
+ 00bf65f8 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf2cbc bytes 6d990194
+ 00bf65f8 bytes 66990194
- 00bf2ccc ["INT_ADD", "register:40f0:8", ["const:bf2ccc:8", "const:4:8"]]
- 00bf2ccc ["CALL", null, ["callee:00c5cb00:8"]]
+ 00bf6608 ["INT_ADD", "register:40f0:8", ["const:bf6608:8", "const:4:8"]]
+ 00bf6608 ["CALL", null, ["callee:00c5cb00:8"]]
- 00bf2ccc bytes 45990194
+ 00bf6608 bytes 3e990194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-570cd94445d3e25ecc77f0e485e04719"></a>

### [`00bf2ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2ea8.md) → [`00bf67e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf67e4.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ac60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac60.md) · 呼出先 2件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00bf2f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2f20.md)
- 新版 呼出元 1件 [`00c5e580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e580.md) · 呼出先 2件 [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00bf685c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf685c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2ea8.md#insn-00bf2ee0) · [`00bf2f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2ea8.md#insn-00bf2f1c)
- 新版 [`00bf681c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf67e4.md#insn-00bf681c) · [`00bf6858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf67e4.md#insn-00bf6858)

~~~diff
- 00bf2ee0 ["INT_ADD", "register:40f0:8", ["const:bf2ee0:8", "const:4:8"]]
- 00bf2ee0 ["CALL", null, ["callee:00bf685c:8"]]
+ 00bf681c ["INT_ADD", "register:40f0:8", ["const:bf681c:8", "const:4:8"]]
+ 00bf681c ["CALL", null, ["callee:00bf685c:8"]]
- 00bf2ee0 bytes 10000094
+ 00bf681c bytes 10000094
- 00bf2f1c ["INT_ADD", "register:40f0:8", ["const:bf2f1c:8", "const:4:8"]]
- 00bf2f1c ["CALL", null, ["callee:00444ebc:8"]]
+ 00bf6858 ["INT_ADD", "register:40f0:8", ["const:bf6858:8", "const:4:8"]]
+ 00bf6858 ["CALL", null, ["callee:00444ebc:8"]]
- 00bf2f1c bytes 5c3fe197
+ 00bf6858 bytes 9939e197
~~~


<a id="compare-97504cd4a40167c19071762bc0f0cb77"></a>

### [`00bf30bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf30bc.md) → [`00bf69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf69f8.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7compareEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf30d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf30bc.md#insn-00bf30d8) · [`00bf3114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf30bc.md#insn-00bf3114) · [`00bf3134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf30bc.md#insn-00bf3134)
- 新版 [`00bf6a14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf69f8.md#insn-00bf6a14) · [`00bf6a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf69f8.md#insn-00bf6a50) · [`00bf6a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf69f8.md#insn-00bf6a70)

~~~diff
- 00bf30d8 ["INT_ADD", "register:40f0:8", ["const:bf30d8:8", "const:4:8"]]
- 00bf30d8 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00bf6a14 ["INT_ADD", "register:40f0:8", ["const:bf6a14:8", "const:4:8"]]
+ 00bf6a14 ["CALL", null, ["callee:00c5cc30:8"]]
- 00bf30d8 bytes 8e980194
+ 00bf6a14 bytes 87980194
- 00bf3114 ["INT_ADD", "register:40f0:8", ["const:bf3114:8", "const:4:8"]]
- 00bf3114 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00bf6a50 ["INT_ADD", "register:40f0:8", ["const:bf6a50:8", "const:4:8"]]
+ 00bf6a50 ["CALL", null, ["callee:00c5cca0:8"]]
- 00bf3114 bytes 9b980194
+ 00bf6a50 bytes 94980194
- 00bf3134 ["INT_ADD", "register:40f0:8", ["const:bf3134:8", "const:4:8"]]
- 00bf3134 ["CALL", null, ["callee:00444ebc:8"]]
+ 00bf6a70 ["INT_ADD", "register:40f0:8", ["const:bf6a70:8", "const:4:8"]]
+ 00bf6a70 ["CALL", null, ["callee:00444ebc:8"]]
- 00bf3134 bytes d63ee197
+ 00bf6a70 bytes 1339e197
~~~


<a id="compare-9cf5ccb5f6f3ea07b6aa036d9f734606"></a>

### [`00bf31bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf31bc.md) → [`00bf6af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6af8.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7compareEmmPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf31e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf31bc.md#insn-00bf31e4) · [`00bf3238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf31bc.md#insn-00bf3238) · [`00bf325c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf31bc.md#insn-00bf325c)
- 新版 [`00bf6b20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6af8.md#insn-00bf6b20) · [`00bf6b74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6af8.md#insn-00bf6b74) · [`00bf6b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6af8.md#insn-00bf6b98)

~~~diff
- 00bf31e4 ["INT_ADD", "register:40f0:8", ["const:bf31e4:8", "const:4:8"]]
- 00bf31e4 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00bf6b20 ["INT_ADD", "register:40f0:8", ["const:bf6b20:8", "const:4:8"]]
+ 00bf6b20 ["CALL", null, ["callee:00c5cc30:8"]]
- 00bf31e4 bytes 4b980194
+ 00bf6b20 bytes 44980194
- 00bf3238 ["INT_ADD", "register:40f0:8", ["const:bf3238:8", "const:4:8"]]
- 00bf3238 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00bf6b74 ["INT_ADD", "register:40f0:8", ["const:bf6b74:8", "const:4:8"]]
+ 00bf6b74 ["CALL", null, ["callee:00c5cca0:8"]]
- 00bf3238 bytes 52980194
+ 00bf6b74 bytes 4b980194
- 00bf325c ["INT_ADD", "register:40f0:8", ["const:bf325c:8", "const:4:8"]]
- 00bf325c ["CALL", null, ["callee:00444ebc:8"]]
+ 00bf6b98 ["INT_ADD", "register:40f0:8", ["const:bf6b98:8", "const:4:8"]]
+ 00bf6b98 ["CALL", null, ["callee:00444ebc:8"]]
- 00bf325c bytes 8c3ee197
+ 00bf6b98 bytes c938e197
~~~


<a id="compare-576ea669f55d50094dec786af7c5fb18"></a>

### [`00bf3260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3260.md) → [`00bf6b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6b9c.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE2atEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf32a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3260.md#insn-00bf32a0)
- 新版 [`00bf6bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6b9c.md#insn-00bf6bdc)

~~~diff
- 00bf32a0 ["INT_ADD", "register:40f0:8", ["const:bf32a0:8", "const:4:8"]]
- 00bf32a0 ["CALL", null, ["callee:00444ebc:8"]]
+ 00bf6bdc ["INT_ADD", "register:40f0:8", ["const:bf6bdc:8", "const:4:8"]]
+ 00bf6bdc ["CALL", null, ["callee:00444ebc:8"]]
- 00bf32a0 bytes 7b3ee197
+ 00bf6bdc bytes b838e197
~~~


<a id="compare-6fd03feacf292408a433513d0631817c"></a>

### [`00bf39c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf39c4.md) → [`00bf7300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7300.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmRKS5_mm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c5a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a300.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00c5dc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf39c4.md#insn-00bf3a10)
- 新版 [`00bf734c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7300.md#insn-00bf734c)

~~~diff
- 00bf3a10 ["INT_ADD", "register:40f0:8", ["const:bf3a10:8", "const:4:8"]]
- 00bf3a10 ["CALL", null, ["callee:00444ebc:8"]]
+ 00bf734c ["INT_ADD", "register:40f0:8", ["const:bf734c:8", "const:4:8"]]
+ 00bf734c ["CALL", null, ["callee:00444ebc:8"]]
- 00bf3a10 bytes 9f3ce197
+ 00bf734c bytes dc36e197
~~~


<a id="compare-4add8a1b0979d34bb5a0dcd8aa696ef9"></a>

### [`00bf3c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3c04.md) → [`00bf7540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7540.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE21__grow_by_and_replaceEmmmmmmPKw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f320.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00c62c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c40.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`006d9b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9b98.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3c04.md#insn-00bf3cd0) · [`00bf3cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3c04.md#insn-00bf3cec) · [`00bf3d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3c04.md#insn-00bf3d00)
- 新版 [`00bf760c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7540.md#insn-00bf760c) · [`00bf7628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7540.md#insn-00bf7628) · [`00bf763c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7540.md#insn-00bf763c)

~~~diff
- 00bf3cd0 ["INT_ADD", "register:40f0:8", ["const:bf3cd0:8", "const:4:8"]]
- 00bf3cd0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bf760c ["INT_ADD", "register:40f0:8", ["const:bf760c:8", "const:4:8"]]
+ 00bf760c ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf3cd0 bytes 3c950194
+ 00bf760c bytes 35950194
- 00bf3cec ["INT_ADD", "register:40f0:8", ["const:bf3cec:8", "const:4:8"]]
- 00bf3cec ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf7628 ["INT_ADD", "register:40f0:8", ["const:bf7628:8", "const:4:8"]]
+ 00bf7628 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf3cec bytes 61950194
+ 00bf7628 bytes 5a950194
- 00bf3d00 ["INT_ADD", "register:40f0:8", ["const:bf3d00:8", "const:4:8"]]
- 00bf3d00 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00bf763c ["INT_ADD", "register:40f0:8", ["const:bf763c:8", "const:4:8"]]
+ 00bf763c ["CALL", null, ["callee:00c5cc50:8"]]
- 00bf3d00 bytes 8c950194
+ 00bf763c bytes 85950194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06ba0c3677949c82a0b191163842ddf5"></a>

### [`00bf3e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3e48.md) → [`00bf7784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7784.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6__initEPKwmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`006d9b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9b98.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3e48.md#insn-00bf3e8c) · [`00bf3ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3e48.md#insn-00bf3ed4) · [`00bf3ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3e48.md#insn-00bf3ef8)
- 新版 [`00bf77c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7784.md#insn-00bf77c8) · [`00bf7810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7784.md#insn-00bf7810) · [`00bf7834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7784.md#insn-00bf7834)

~~~diff
- 00bf3e8c ["INT_ADD", "register:40f0:8", ["const:bf3e8c:8", "const:4:8"]]
- 00bf3e8c ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf77c8 ["INT_ADD", "register:40f0:8", ["const:bf77c8:8", "const:4:8"]]
+ 00bf77c8 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf3e8c bytes f9940194
+ 00bf77c8 bytes f2940194
- 00bf3ed4 ["INT_ADD", "register:40f0:8", ["const:bf3ed4:8", "const:4:8"]]
- 00bf3ed4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bf7810 ["INT_ADD", "register:40f0:8", ["const:bf7810:8", "const:4:8"]]
+ 00bf7810 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf3ed4 bytes bb940194
+ 00bf7810 bytes b4940194
- 00bf3ef8 ["INT_ADD", "register:40f0:8", ["const:bf3ef8:8", "const:4:8"]]
- 00bf3ef8 ["CALL", null, ["callee:006d9b98:8"]]
+ 00bf7834 ["INT_ADD", "register:40f0:8", ["const:bf7834:8", "const:4:8"]]
+ 00bf7834 ["CALL", null, ["callee:006d9b98:8"]]
- 00bf3ef8 bytes ef8eeb97
+ 00bf7834 bytes d988eb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d49174c4d59fa8147ceeefa1d0c53d12"></a>

### [`00bf3f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3f2c.md) → [`00bf7868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7868.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7replaceEmmPKw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f310.md) [`00c5f330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f330.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c62c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c30.md) [`00c62c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3f2c.md#insn-00bf3f54)
- 新版 [`00bf7890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7868.md#insn-00bf7890)

~~~diff
- 00bf3f54 ["INT_ADD", "register:40f0:8", ["const:bf3f54:8", "const:4:8"]]
- 00bf3f54 ["CALL", null, ["callee:00c62c50:8"]]
+ 00bf7890 ["INT_ADD", "register:40f0:8", ["const:bf7890:8", "const:4:8"]]
+ 00bf7890 ["CALL", null, ["callee:00c62c50:8"]]
- 00bf3f54 bytes f7ac0194
+ 00bf7890 bytes f0ac0194
~~~


<a id="compare-93cc61fb0985ead4aa2d5186410b82a1"></a>

### [`00bf3fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3fac.md) → [`00bf78e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf78e8.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE16find_last_not_ofEPKwmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3fac.md#insn-00bf4010)
- 新版 [`00bf794c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf78e8.md#insn-00bf794c)

~~~diff
- 00bf4010 ["INT_ADD", "register:40f0:8", ["const:bf4010:8", "const:4:8"]]
- 00bf4010 ["CALL", null, ["callee:00c5d0a0:8"]]
+ 00bf794c ["INT_ADD", "register:40f0:8", ["const:bf794c:8", "const:4:8"]]
+ 00bf794c ["CALL", null, ["callee:00c5d0a0:8"]]
- 00bf4010 bytes dc950194
+ 00bf794c bytes d5950194
~~~


<a id="compare-9b4ff904735c631940a7244dabb323af"></a>

### [`00bf4054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4054.md) → [`00bf7990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7990.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE17find_first_not_ofEPKwmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf40b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4054.md#insn-00bf40b4)
- 新版 [`00bf79f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7990.md#insn-00bf79f0)

~~~diff
- 00bf40b4 ["INT_ADD", "register:40f0:8", ["const:bf40b4:8", "const:4:8"]]
- 00bf40b4 ["CALL", null, ["callee:00c5d0a0:8"]]
+ 00bf79f0 ["INT_ADD", "register:40f0:8", ["const:bf79f0:8", "const:4:8"]]
+ 00bf79f0 ["CALL", null, ["callee:00c5d0a0:8"]]
- 00bf40b4 bytes b3950194
+ 00bf79f0 bytes ac950194
~~~


<a id="compare-e8b006c596a331a97987a693082d639f"></a>

### [`00bf40f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf40f0.md) → [`00bf7a2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7a2c.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6insertEmmw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f340.md) · 呼出先 3件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md)
- 新版 呼出元 1件 [`00c62c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c60.md) · 呼出先 3件 [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5f4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf40f0.md#insn-00bf4174) · [`00bf41b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf40f0.md#insn-00bf41b4) · [`00bf4244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf40f0.md#insn-00bf4244)
- 新版 [`00bf7ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7a2c.md#insn-00bf7ab0) · [`00bf7af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7a2c.md#insn-00bf7af0) · [`00bf7b80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7a2c.md#insn-00bf7b80)

~~~diff
- 00bf4174 ["INT_ADD", "register:40f0:8", ["const:bf4174:8", "const:4:8"]]
- 00bf4174 ["CALL", null, ["callee:00c5f4f0:8"]]
+ 00bf7ab0 ["INT_ADD", "register:40f0:8", ["const:bf7ab0:8", "const:4:8"]]
+ 00bf7ab0 ["CALL", null, ["callee:00c5f4f0:8"]]
- 00bf4174 bytes 979e0194
+ 00bf7ab0 bytes 909e0194
- 00bf41b4 ["INT_ADD", "register:40f0:8", ["const:bf41b4:8", "const:4:8"]]
- 00bf41b4 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf7af0 ["INT_ADD", "register:40f0:8", ["const:bf7af0:8", "const:4:8"]]
+ 00bf7af0 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf41b4 bytes 2f940194
+ 00bf7af0 bytes 28940194
- 00bf4244 ["INT_ADD", "register:40f0:8", ["const:bf4244:8", "const:4:8"]]
- 00bf4244 ["CALL", null, ["callee:00bf7528:8"]]
+ 00bf7b80 ["INT_ADD", "register:40f0:8", ["const:bf7b80:8", "const:4:8"]]
+ 00bf7b80 ["CALL", null, ["callee:00bf7528:8"]]
- 00bf4244 bytes 6afeff97
+ 00bf7b80 bytes 6afeff97
~~~


<a id="compare-508619b91b2d5fa51f3456c0787c62fd"></a>

### [`00bf427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf427c.md) → [`00bf7bb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7bb8.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6__initEPKwm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`006d9b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9b98.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf42e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf427c.md#insn-00bf42e8) · [`00bf4308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf427c.md#insn-00bf4308) · [`00bf4328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf427c.md#insn-00bf4328)
- 新版 [`00bf7c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7bb8.md#insn-00bf7c24) · [`00bf7c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7bb8.md#insn-00bf7c44) · [`00bf7c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7bb8.md#insn-00bf7c64)

~~~diff
- 00bf42e8 ["INT_ADD", "register:40f0:8", ["const:bf42e8:8", "const:4:8"]]
- 00bf42e8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bf7c24 ["INT_ADD", "register:40f0:8", ["const:bf7c24:8", "const:4:8"]]
+ 00bf7c24 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf42e8 bytes b6930194
+ 00bf7c24 bytes af930194
- 00bf4308 ["INT_ADD", "register:40f0:8", ["const:bf4308:8", "const:4:8"]]
- 00bf4308 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf7c44 ["INT_ADD", "register:40f0:8", ["const:bf7c44:8", "const:4:8"]]
+ 00bf7c44 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf4308 bytes da930194
+ 00bf7c44 bytes d3930194
- 00bf4328 ["INT_ADD", "register:40f0:8", ["const:bf4328:8", "const:4:8"]]
- 00bf4328 ["CALL", null, ["callee:006d9b98:8"]]
+ 00bf7c64 ["INT_ADD", "register:40f0:8", ["const:bf7c64:8", "const:4:8"]]
+ 00bf7c64 ["CALL", null, ["callee:006d9b98:8"]]
- 00bf4328 bytes e38deb97
+ 00bf7c64 bytes cd87eb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a50846f771fb550794a487ab69b74dc1"></a>

### [`00bf4330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4330.md) → [`00bf7c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7c6c.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE2atEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4330.md#insn-00bf4374)
- 新版 [`00bf7cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7c6c.md#insn-00bf7cb0)

~~~diff
- 00bf4374 ["INT_ADD", "register:40f0:8", ["const:bf4374:8", "const:4:8"]]
- 00bf4374 ["CALL", null, ["callee:00bf7528:8"]]
+ 00bf7cb0 ["INT_ADD", "register:40f0:8", ["const:bf7cb0:8", "const:4:8"]]
+ 00bf7cb0 ["CALL", null, ["callee:00bf7528:8"]]
- 00bf4374 bytes 1efeff97
+ 00bf7cb0 bytes 1efeff97
~~~


<a id="compare-9721c6357a630e95065f068813e32b64"></a>

### [`00bf4524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4524.md) → [`00bf7e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7e60.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7replaceEmmmw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5f4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf45b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4524.md#insn-00bf45b8) · [`00bf460c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4524.md#insn-00bf460c) · [`00bf46a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4524.md#insn-00bf46a8)
- 新版 [`00bf7ef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7e60.md#insn-00bf7ef4) · [`00bf7f48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7e60.md#insn-00bf7f48) · [`00bf7fe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7e60.md#insn-00bf7fe4)

~~~diff
- 00bf45b8 ["INT_ADD", "register:40f0:8", ["const:bf45b8:8", "const:4:8"]]
- 00bf45b8 ["CALL", null, ["callee:00c5f4f0:8"]]
+ 00bf7ef4 ["INT_ADD", "register:40f0:8", ["const:bf7ef4:8", "const:4:8"]]
+ 00bf7ef4 ["CALL", null, ["callee:00c5f4f0:8"]]
- 00bf45b8 bytes 869d0194
+ 00bf7ef4 bytes 7f9d0194
- 00bf460c ["INT_ADD", "register:40f0:8", ["const:bf460c:8", "const:4:8"]]
- 00bf460c ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf7f48 ["INT_ADD", "register:40f0:8", ["const:bf7f48:8", "const:4:8"]]
+ 00bf7f48 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf460c bytes 19930194
+ 00bf7f48 bytes 12930194
- 00bf46a8 ["INT_ADD", "register:40f0:8", ["const:bf46a8:8", "const:4:8"]]
- 00bf46a8 ["CALL", null, ["callee:00bf7528:8"]]
+ 00bf7fe4 ["INT_ADD", "register:40f0:8", ["const:bf7fe4:8", "const:4:8"]]
+ 00bf7fe4 ["CALL", null, ["callee:00bf7528:8"]]
- 00bf46a8 bytes 51fdff97
+ 00bf7fe4 bytes 51fdff97
~~~


<a id="compare-5bc03cf081a579a10f0c70278a715f07"></a>

### [`00bf46b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf46b4.md) → [`00bf7ff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7ff0.md) FUN_00bf7ff0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`00bf46ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf46ac.md) [`00bf4a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4a34.md) [`00bf5708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5708.md) [`00c2e2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e2a8.md) [`00c2ed3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2ed3c.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f320.md)
- 新版 呼出元 5件 [`00bf7fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7fe8.md) [`00bf8370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8370.md) [`00bf9044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9044.md) [`00c31be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31be4.md) [`00c32678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32678.md) · 呼出先 2件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c62c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf471c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf46b4.md#insn-00bf471c) · [`00bf4744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf46b4.md#insn-00bf4744)
- 新版 [`00bf8058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7ff0.md#insn-00bf8058) · [`00bf8080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7ff0.md#insn-00bf8080)

~~~diff
- 00bf471c ["INT_ADD", "register:40f0:8", ["const:bf471c:8", "const:4:8"]]
- 00bf471c ["CALL", null, ["callee:00c62c40:8"]]
+ 00bf8058 ["INT_ADD", "register:40f0:8", ["const:bf8058:8", "const:4:8"]]
+ 00bf8058 ["CALL", null, ["callee:00c62c40:8"]]
- 00bf471c bytes 01ab0194
+ 00bf8058 bytes faaa0194
- 00bf4744 ["INT_ADD", "register:40f0:8", ["const:bf4744:8", "const:4:8"]]
- 00bf4744 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf8080 ["INT_ADD", "register:40f0:8", ["const:bf8080:8", "const:4:8"]]
+ 00bf8080 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf4744 bytes cb920194
+ 00bf8080 bytes c4920194
~~~


<a id="compare-b8ba639de3367799d125f27801bd7335"></a>

### [`00bf477c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf477c.md) → [`00bf80b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf80b8.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7reserveEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00bf4818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4818.md)
- 新版 呼出元 0件  · 呼出先 2件 [`006d9b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9b98.md) [`00bf8154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8154.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf477c.md#insn-00bf4814)
- 新版 [`00bf8150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf80b8.md#insn-00bf8150)

~~~diff
- 00bf4814 ["INT_ADD", "register:40f0:8", ["const:bf4814:8", "const:4:8"]]
- 00bf4814 ["CALL", null, ["callee:006d9b98:8"]]
+ 00bf8150 ["INT_ADD", "register:40f0:8", ["const:bf8150:8", "const:4:8"]]
+ 00bf8150 ["CALL", null, ["callee:006d9b98:8"]]
- 00bf4814 bytes a88ceb97
+ 00bf8150 bytes 9286eb97
~~~


<a id="compare-0cface5c4752aabb0c5bd4facc029c42"></a>

### [`00bf4a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4a88.md) → [`00bf83c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf83c4.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE4copyEPwmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4a88.md#insn-00bf4ae0) · [`00bf4af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4a88.md#insn-00bf4af8)
- 新版 [`00bf841c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf83c4.md#insn-00bf841c) · [`00bf8434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf83c4.md#insn-00bf8434)

~~~diff
- 00bf4ae0 ["INT_ADD", "register:40f0:8", ["const:bf4ae0:8", "const:4:8"]]
- 00bf4ae0 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf841c ["INT_ADD", "register:40f0:8", ["const:bf841c:8", "const:4:8"]]
+ 00bf841c ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf4ae0 bytes e4910194
+ 00bf841c bytes dd910194
- 00bf4af8 ["INT_ADD", "register:40f0:8", ["const:bf4af8:8", "const:4:8"]]
- 00bf4af8 ["CALL", null, ["callee:00bf7528:8"]]
+ 00bf8434 ["INT_ADD", "register:40f0:8", ["const:bf8434:8", "const:4:8"]]
+ 00bf8434 ["CALL", null, ["callee:00bf7528:8"]]
- 00bf4af8 bytes 3dfcff97
+ 00bf8434 bytes 3dfcff97
~~~


<a id="compare-442edb728dc2bb708899d1167ad12ae5"></a>

### [`00bf4afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4afc.md) → [`00bf8438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8438.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEC2ERKS5_mmRKS4_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5bc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc40.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00c5f560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f560.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`006d9b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9b98.md) [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4afc.md#insn-00bf4b9c) · [`00bf4bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4afc.md#insn-00bf4bbc) · [`00bf4be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4afc.md#insn-00bf4be0)
- 新版 [`00bf84d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8438.md#insn-00bf84d8) · [`00bf84f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8438.md#insn-00bf84f8) · [`00bf851c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8438.md#insn-00bf851c)

~~~diff
- 00bf4b9c ["INT_ADD", "register:40f0:8", ["const:bf4b9c:8", "const:4:8"]]
- 00bf4b9c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bf84d8 ["INT_ADD", "register:40f0:8", ["const:bf84d8:8", "const:4:8"]]
+ 00bf84d8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf4b9c bytes 89910194
+ 00bf84d8 bytes 82910194
- 00bf4bbc ["INT_ADD", "register:40f0:8", ["const:bf4bbc:8", "const:4:8"]]
- 00bf4bbc ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf84f8 ["INT_ADD", "register:40f0:8", ["const:bf84f8:8", "const:4:8"]]
+ 00bf84f8 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf4bbc bytes ad910194
+ 00bf84f8 bytes a6910194
- 00bf4be0 ["INT_ADD", "register:40f0:8", ["const:bf4be0:8", "const:4:8"]]
- 00bf4be0 ["CALL", null, ["callee:00bf7528:8"]]
+ 00bf851c ["INT_ADD", "register:40f0:8", ["const:bf851c:8", "const:4:8"]]
+ 00bf851c ["CALL", null, ["callee:00bf7528:8"]]
- 00bf4be0 bytes 03fcff97
+ 00bf851c bytes 03fcff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e67a5b03f639d0aed95e808a0689d77"></a>

### [`00bf4bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4bf0.md) → [`00bf852c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf852c.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE4findEwm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4bf0.md#insn-00bf4c38)
- 新版 [`00bf8574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf852c.md#insn-00bf8574)

~~~diff
- 00bf4c38 ["INT_ADD", "register:40f0:8", ["const:bf4c38:8", "const:4:8"]]
- 00bf4c38 ["CALL", null, ["callee:00c5d0a0:8"]]
+ 00bf8574 ["INT_ADD", "register:40f0:8", ["const:bf8574:8", "const:4:8"]]
+ 00bf8574 ["CALL", null, ["callee:00c5d0a0:8"]]
- 00bf4c38 bytes d2920194
+ 00bf8574 bytes cb920194
~~~


<a id="compare-421e4cdf6a50a4954ac67404cab51042"></a>

### [`00bf4c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4c64.md) → [`00bf85a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf85a0.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6__initEmw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`006d9b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9b98.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4c64.md#insn-00bf4cd0) · [`00bf4d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4c64.md#insn-00bf4d4c) · [`00bf4d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4c64.md#insn-00bf4d50)
- 新版 [`00bf860c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf85a0.md#insn-00bf860c) · [`00bf8688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf85a0.md#insn-00bf8688) · [`00bf868c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf85a0.md#insn-00bf868c)

~~~diff
- 00bf4cd0 ["INT_ADD", "register:40f0:8", ["const:bf4cd0:8", "const:4:8"]]
- 00bf4cd0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bf860c ["INT_ADD", "register:40f0:8", ["const:bf860c:8", "const:4:8"]]
+ 00bf860c ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf4cd0 bytes 3c910194
+ 00bf860c bytes 35910194
- 00bf4d4c ["INT_ADD", "register:40f0:8", ["const:bf4d4c:8", "const:4:8"]]
- 00bf4d4c ["CALL", null, ["callee:006d9b98:8"]]
+ 00bf8688 ["INT_ADD", "register:40f0:8", ["const:bf8688:8", "const:4:8"]]
+ 00bf8688 ["CALL", null, ["callee:006d9b98:8"]]
- 00bf4d4c bytes 5a8beb97
+ 00bf8688 bytes 4485eb97
- 00bf4d50 ["INT_ADD", "register:40f0:8", ["const:bf4d50:8", "const:4:8"]]
- 00bf4d50 ["CALL", null, ["callee:00443460:8"]]
+ 00bf868c ["INT_ADD", "register:40f0:8", ["const:bf868c:8", "const:4:8"]]
+ 00bf868c ["CALL", null, ["callee:00443460:8"]]
- 00bf4d50 bytes 3831e197
+ 00bf868c bytes 752be197
~~~


<a id="compare-5bb1ea3ea8f9f79f40860f13a24a7297"></a>

### [`00bf4d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4d54.md) → [`00bf8690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8690.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6insertEmPKw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f330.md) [`00c5f350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f350.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c62c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c50.md) [`00c62c70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4d54.md#insn-00bf4d78)
- 新版 [`00bf86b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8690.md#insn-00bf86b4)

~~~diff
- 00bf4d78 ["INT_ADD", "register:40f0:8", ["const:bf4d78:8", "const:4:8"]]
- 00bf4d78 ["CALL", null, ["callee:00c62c50:8"]]
+ 00bf86b4 ["INT_ADD", "register:40f0:8", ["const:bf86b4:8", "const:4:8"]]
+ 00bf86b4 ["CALL", null, ["callee:00c62c50:8"]]
- 00bf4d78 bytes 6ea90194
+ 00bf86b4 bytes 67a90194
~~~


<a id="compare-e821c4ba48b4ef56e5b3e55abee17867"></a>

### [`00bf4da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4da0.md) → [`00bf86dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf86dc.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE12find_last_ofEPKwmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4da0.md#insn-00bf4e08)
- 新版 [`00bf8744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf86dc.md#insn-00bf8744)

~~~diff
- 00bf4e08 ["INT_ADD", "register:40f0:8", ["const:bf4e08:8", "const:4:8"]]
- 00bf4e08 ["CALL", null, ["callee:00c5d0a0:8"]]
+ 00bf8744 ["INT_ADD", "register:40f0:8", ["const:bf8744:8", "const:4:8"]]
+ 00bf8744 ["CALL", null, ["callee:00c5d0a0:8"]]
- 00bf4e08 bytes 5e920194
+ 00bf8744 bytes 57920194
~~~


<a id="compare-a3c13b08e0de680fa01900ba5b8d751e"></a>

### [`00bf4e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4e3c.md) → [`00bf8778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8778.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE9__grow_byEmmmmmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00c5f4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4f0.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`006d9b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9b98.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4e3c.md#insn-00bf4ef0) · [`00bf4f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4e3c.md#insn-00bf4f0c) · [`00bf4f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4e3c.md#insn-00bf4f30)
- 新版 [`00bf882c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8778.md#insn-00bf882c) · [`00bf8848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8778.md#insn-00bf8848) · [`00bf886c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8778.md#insn-00bf886c)

~~~diff
- 00bf4ef0 ["INT_ADD", "register:40f0:8", ["const:bf4ef0:8", "const:4:8"]]
- 00bf4ef0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bf882c ["INT_ADD", "register:40f0:8", ["const:bf882c:8", "const:4:8"]]
+ 00bf882c ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf4ef0 bytes b4900194
+ 00bf882c bytes ad900194
- 00bf4f0c ["INT_ADD", "register:40f0:8", ["const:bf4f0c:8", "const:4:8"]]
- 00bf4f0c ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf8848 ["INT_ADD", "register:40f0:8", ["const:bf8848:8", "const:4:8"]]
+ 00bf8848 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf4f0c bytes d9900194
+ 00bf8848 bytes d2900194
- 00bf4f30 ["INT_ADD", "register:40f0:8", ["const:bf4f30:8", "const:4:8"]]
- 00bf4f30 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf886c ["INT_ADD", "register:40f0:8", ["const:bf886c:8", "const:4:8"]]
+ 00bf886c ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf4f30 bytes d0900194
+ 00bf886c bytes c9900194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc069d2c892ac76253662895213bbf7f"></a>

### [`00bf4f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4f7c.md) → [`00bf88b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf88b8.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE9push_backEw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f360.md) · 呼出先 1件 [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md)
- 新版 呼出元 1件 [`00c62c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c80.md) · 呼出先 1件 [`00c5f4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4f7c.md#insn-00bf4fe0)
- 新版 [`00bf891c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf88b8.md#insn-00bf891c)

~~~diff
- 00bf4fe0 ["INT_ADD", "register:40f0:8", ["const:bf4fe0:8", "const:4:8"]]
- 00bf4fe0 ["CALL", null, ["callee:00c5f4f0:8"]]
+ 00bf891c ["INT_ADD", "register:40f0:8", ["const:bf891c:8", "const:4:8"]]
+ 00bf891c ["CALL", null, ["callee:00c5f4f0:8"]]
- 00bf4fe0 bytes fc9a0194
+ 00bf891c bytes f59a0194
~~~


<a id="compare-f41f77cc5d6e422fe0beb0db83aa3764"></a>

### [`00bf5024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5024.md) → [`00bf8960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8960.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6appendEmw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf509c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5024.md#insn-00bf509c)
- 新版 [`00bf89d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8960.md#insn-00bf89d8)

~~~diff
- 00bf509c ["INT_ADD", "register:40f0:8", ["const:bf509c:8", "const:4:8"]]
- 00bf509c ["CALL", null, ["callee:00c5f4f0:8"]]
+ 00bf89d8 ["INT_ADD", "register:40f0:8", ["const:bf89d8:8", "const:4:8"]]
+ 00bf89d8 ["CALL", null, ["callee:00c5f4f0:8"]]
- 00bf509c bytes cd9a0194
+ 00bf89d8 bytes c69a0194
~~~


<a id="compare-6beb7da1e2ee9c49a4c419e8374314fb"></a>

### [`00bf51a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf51a4.md) → [`00bf8ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8ae0.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6assignEmw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf51a4.md#insn-00bf5208)
- 新版 [`00bf8b44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8ae0.md#insn-00bf8b44)

~~~diff
- 00bf5208 ["INT_ADD", "register:40f0:8", ["const:bf5208:8", "const:4:8"]]
- 00bf5208 ["CALL", null, ["callee:00c5f4f0:8"]]
+ 00bf8b44 ["INT_ADD", "register:40f0:8", ["const:bf8b44:8", "const:4:8"]]
+ 00bf8b44 ["CALL", null, ["callee:00c5f4f0:8"]]
- 00bf5208 bytes 729a0194
+ 00bf8b44 bytes 6b9a0194
~~~


<a id="compare-da0021795cebeb75e1934ea6313fa506"></a>

### [`00bf52bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf52bc.md) → [`00bf8bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8bf8.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE5eraseEmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00bf5334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5334.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md) [`00bf8c70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8c70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf52f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf52bc.md#insn-00bf52f4) · [`00bf5330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf52bc.md#insn-00bf5330)
- 新版 [`00bf8c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8bf8.md#insn-00bf8c30) · [`00bf8c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8bf8.md#insn-00bf8c6c)

~~~diff
- 00bf52f4 ["INT_ADD", "register:40f0:8", ["const:bf52f4:8", "const:4:8"]]
- 00bf52f4 ["CALL", null, ["callee:00bf8c70:8"]]
+ 00bf8c30 ["INT_ADD", "register:40f0:8", ["const:bf8c30:8", "const:4:8"]]
+ 00bf8c30 ["CALL", null, ["callee:00bf8c70:8"]]
- 00bf52f4 bytes 10000094
+ 00bf8c30 bytes 10000094
- 00bf5330 ["INT_ADD", "register:40f0:8", ["const:bf5330:8", "const:4:8"]]
- 00bf5330 ["CALL", null, ["callee:00bf7528:8"]]
+ 00bf8c6c ["INT_ADD", "register:40f0:8", ["const:bf8c6c:8", "const:4:8"]]
+ 00bf8c6c ["CALL", null, ["callee:00bf7528:8"]]
- 00bf5330 bytes 2ffaff97
+ 00bf8c6c bytes 2ffaff97
~~~


<a id="compare-ab818f7eea09673f6260060a56e3bd2b"></a>

### [`00bf5334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5334.md) → [`00bf8c70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8c70.md) FUN_00bf8c70

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00bf52bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf52bc.md) [`00c37424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37424.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 2件 [`00bf8bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8bf8.md) [`00c3ad60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ad60.md) · 呼出先 1件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5334.md#insn-00bf5394)
- 新版 [`00bf8cd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8c70.md#insn-00bf8cd0)

~~~diff
- 00bf5394 ["INT_ADD", "register:40f0:8", ["const:bf5394:8", "const:4:8"]]
- 00bf5394 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf8cd0 ["INT_ADD", "register:40f0:8", ["const:bf8cd0:8", "const:4:8"]]
+ 00bf8cd0 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf5394 bytes b78f0194
+ 00bf8cd0 bytes b08f0194
~~~


<a id="compare-fc6a1346b82a2113d1c677a17e2de5eb"></a>

### [`00bf53d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf53d0.md) → [`00bf8d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8d0c.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6appendERKS5_mm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f320.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c62c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf546c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf53d0.md#insn-00bf546c) · [`00bf5498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf53d0.md#insn-00bf5498) · [`00bf54d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf53d0.md#insn-00bf54d8)
- 新版 [`00bf8da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8d0c.md#insn-00bf8da8) · [`00bf8dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8d0c.md#insn-00bf8dd4) · [`00bf8e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8d0c.md#insn-00bf8e14)

~~~diff
- 00bf546c ["INT_ADD", "register:40f0:8", ["const:bf546c:8", "const:4:8"]]
- 00bf546c ["CALL", null, ["callee:00c62c40:8"]]
+ 00bf8da8 ["INT_ADD", "register:40f0:8", ["const:bf8da8:8", "const:4:8"]]
+ 00bf8da8 ["CALL", null, ["callee:00c62c40:8"]]
- 00bf546c bytes ada70194
+ 00bf8da8 bytes a6a70194
- 00bf5498 ["INT_ADD", "register:40f0:8", ["const:bf5498:8", "const:4:8"]]
- 00bf5498 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf8dd4 ["INT_ADD", "register:40f0:8", ["const:bf8dd4:8", "const:4:8"]]
+ 00bf8dd4 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf5498 bytes 768f0194
+ 00bf8dd4 bytes 6f8f0194
- 00bf54d8 ["INT_ADD", "register:40f0:8", ["const:bf54d8:8", "const:4:8"]]
- 00bf54d8 ["CALL", null, ["callee:00bf7528:8"]]
+ 00bf8e14 ["INT_ADD", "register:40f0:8", ["const:bf8e14:8", "const:4:8"]]
+ 00bf8e14 ["CALL", null, ["callee:00bf7528:8"]]
- 00bf54d8 bytes c5f9ff97
+ 00bf8e14 bytes c5f9ff97
~~~


<a id="compare-33bf9c789036073965cf617293b31d36"></a>

### [`00bf54dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf54dc.md) → [`00bf8e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8e18.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7compareEPKw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c5f330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f330.md) [`00c5f370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f370.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md) [`00c62c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c50.md) [`00c62c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf54fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf54dc.md#insn-00bf54fc) · [`00bf5540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf54dc.md#insn-00bf5540) · [`00bf556c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf54dc.md#insn-00bf556c)
- 新版 [`00bf8e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8e18.md#insn-00bf8e38) · [`00bf8e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8e18.md#insn-00bf8e7c) · [`00bf8ea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8e18.md#insn-00bf8ea8)

~~~diff
- 00bf54fc ["INT_ADD", "register:40f0:8", ["const:bf54fc:8", "const:4:8"]]
- 00bf54fc ["CALL", null, ["callee:00c62c50:8"]]
+ 00bf8e38 ["INT_ADD", "register:40f0:8", ["const:bf8e38:8", "const:4:8"]]
+ 00bf8e38 ["CALL", null, ["callee:00c62c50:8"]]
- 00bf54fc bytes 8da70194
+ 00bf8e38 bytes 86a70194
- 00bf5540 ["INT_ADD", "register:40f0:8", ["const:bf5540:8", "const:4:8"]]
- 00bf5540 ["CALL", null, ["callee:00c62c90:8"]]
+ 00bf8e7c ["INT_ADD", "register:40f0:8", ["const:bf8e7c:8", "const:4:8"]]
+ 00bf8e7c ["CALL", null, ["callee:00c62c90:8"]]
- 00bf5540 bytes 8ca70194
+ 00bf8e7c bytes 85a70194
- 00bf556c ["INT_ADD", "register:40f0:8", ["const:bf556c:8", "const:4:8"]]
- 00bf556c ["CALL", null, ["callee:00bf7528:8"]]
+ 00bf8ea8 ["INT_ADD", "register:40f0:8", ["const:bf8ea8:8", "const:4:8"]]
+ 00bf8ea8 ["CALL", null, ["callee:00bf7528:8"]]
- 00bf556c bytes a0f9ff97
+ 00bf8ea8 bytes a0f9ff97
~~~


<a id="compare-ec5a7aa8cc253703f33510bb390a0cf3"></a>

### [`00bf5574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5574.md) → [`00bf8eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8eb0.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7compareEmmPKwm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c5f370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f370.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md) [`00c62c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf55d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5574.md#insn-00bf55d8) · [`00bf55fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5574.md#insn-00bf55fc)
- 新版 [`00bf8f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8eb0.md#insn-00bf8f14) · [`00bf8f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8eb0.md#insn-00bf8f38)

~~~diff
- 00bf55d8 ["INT_ADD", "register:40f0:8", ["const:bf55d8:8", "const:4:8"]]
- 00bf55d8 ["CALL", null, ["callee:00c62c90:8"]]
+ 00bf8f14 ["INT_ADD", "register:40f0:8", ["const:bf8f14:8", "const:4:8"]]
+ 00bf8f14 ["CALL", null, ["callee:00c62c90:8"]]
- 00bf55d8 bytes 66a70194
+ 00bf8f14 bytes 5fa70194
- 00bf55fc ["INT_ADD", "register:40f0:8", ["const:bf55fc:8", "const:4:8"]]
- 00bf55fc ["CALL", null, ["callee:00bf7528:8"]]
+ 00bf8f38 ["INT_ADD", "register:40f0:8", ["const:bf8f38:8", "const:4:8"]]
+ 00bf8f38 ["CALL", null, ["callee:00bf7528:8"]]
- 00bf55fc bytes 7cf9ff97
+ 00bf8f38 bytes 7cf9ff97
~~~


<a id="compare-302ccc3e06eb65e4b1ff6b6e2eff39e5"></a>

### [`00bf5600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5600.md) → [`00bf8f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8f3c.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7compareEmmPKw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c5f330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f330.md) [`00c5f370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f370.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md) [`00c62c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c50.md) [`00c62c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf562c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5600.md#insn-00bf562c) · [`00bf5684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5600.md#insn-00bf5684) · [`00bf56b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5600.md#insn-00bf56b4)
- 新版 [`00bf8f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8f3c.md#insn-00bf8f68) · [`00bf8fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8f3c.md#insn-00bf8fc0) · [`00bf8ff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8f3c.md#insn-00bf8ff0)

~~~diff
- 00bf562c ["INT_ADD", "register:40f0:8", ["const:bf562c:8", "const:4:8"]]
- 00bf562c ["CALL", null, ["callee:00c62c50:8"]]
+ 00bf8f68 ["INT_ADD", "register:40f0:8", ["const:bf8f68:8", "const:4:8"]]
+ 00bf8f68 ["CALL", null, ["callee:00c62c50:8"]]
- 00bf562c bytes 41a70194
+ 00bf8f68 bytes 3aa70194
- 00bf5684 ["INT_ADD", "register:40f0:8", ["const:bf5684:8", "const:4:8"]]
- 00bf5684 ["CALL", null, ["callee:00c62c90:8"]]
+ 00bf8fc0 ["INT_ADD", "register:40f0:8", ["const:bf8fc0:8", "const:4:8"]]
+ 00bf8fc0 ["CALL", null, ["callee:00c62c90:8"]]
- 00bf5684 bytes 3ba70194
+ 00bf8fc0 bytes 34a70194
- 00bf56b4 ["INT_ADD", "register:40f0:8", ["const:bf56b4:8", "const:4:8"]]
- 00bf56b4 ["CALL", null, ["callee:00bf7528:8"]]
+ 00bf8ff0 ["INT_ADD", "register:40f0:8", ["const:bf8ff0:8", "const:4:8"]]
+ 00bf8ff0 ["CALL", null, ["callee:00bf7528:8"]]
- 00bf56b4 bytes 4ef9ff97
+ 00bf8ff0 bytes 4ef9ff97
~~~


<a id="compare-eaa6610f85d3f132800425feb3a587f6"></a>

### [`00bf56b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf56b8.md) → [`00bf8ff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8ff4.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE2atEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf56fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf56b8.md#insn-00bf56fc)
- 新版 [`00bf9038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8ff4.md#insn-00bf9038)

~~~diff
- 00bf56fc ["INT_ADD", "register:40f0:8", ["const:bf56fc:8", "const:4:8"]]
- 00bf56fc ["CALL", null, ["callee:00bf7528:8"]]
+ 00bf9038 ["INT_ADD", "register:40f0:8", ["const:bf9038:8", "const:4:8"]]
+ 00bf9038 ["CALL", null, ["callee:00bf7528:8"]]
- 00bf56fc bytes 3cf9ff97
+ 00bf9038 bytes 3cf9ff97
~~~


<a id="compare-5bb08380f37eef4315193fb7d1c7c282"></a>

### [`00bf5708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5708.md) → [`00bf9044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9044.md) FUN_00bf9044

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bf5700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5700.md) · 呼出先 2件 [`00bf46b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf46b4.md) [`00c5f330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f330.md)
- 新版 呼出元 1件 [`00bf903c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf903c.md) · 呼出先 2件 [`00bf7ff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7ff0.md) [`00c62c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5708.md#insn-00bf5724)
- 新版 [`00bf9060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9044.md#insn-00bf9060)

~~~diff
- 00bf5724 ["INT_ADD", "register:40f0:8", ["const:bf5724:8", "const:4:8"]]
- 00bf5724 ["CALL", null, ["callee:00c62c50:8"]]
+ 00bf9060 ["INT_ADD", "register:40f0:8", ["const:bf9060:8", "const:4:8"]]
+ 00bf9060 ["CALL", null, ["callee:00c62c50:8"]]
- 00bf5724 bytes 03a70194
+ 00bf9060 bytes fca60194
~~~


<a id="compare-ccec655f953b5220656c7b8b4c358ceb"></a>

### [`00bf5744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5744.md) → [`00bf9080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9080.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE4findEPKwmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md) [`00c5f370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f370.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0a0.md) [`00c62c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf57f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5744.md#insn-00bf57f0) · [`00bf5804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5744.md#insn-00bf5804)
- 新版 [`00bf912c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9080.md#insn-00bf912c) · [`00bf9140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9080.md#insn-00bf9140)

~~~diff
- 00bf57f0 ["INT_ADD", "register:40f0:8", ["const:bf57f0:8", "const:4:8"]]
- 00bf57f0 ["CALL", null, ["callee:00c5d0a0:8"]]
+ 00bf912c ["INT_ADD", "register:40f0:8", ["const:bf912c:8", "const:4:8"]]
+ 00bf912c ["CALL", null, ["callee:00c5d0a0:8"]]
- 00bf57f0 bytes e48f0194
+ 00bf912c bytes dd8f0194
- 00bf5804 ["INT_ADD", "register:40f0:8", ["const:bf5804:8", "const:4:8"]]
- 00bf5804 ["CALL", null, ["callee:00c62c90:8"]]
+ 00bf9140 ["INT_ADD", "register:40f0:8", ["const:bf9140:8", "const:4:8"]]
+ 00bf9140 ["CALL", null, ["callee:00c62c90:8"]]
- 00bf5804 bytes dba60194
+ 00bf9140 bytes d4a60194
~~~


<a id="compare-a37fcaf42fe8b0f0ac4f32b9fc436be8"></a>

### [`00bf5934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5934.md) → [`00bf9270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9270.md) FUN_00bf9270

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bf58dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf58dc.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00bf9218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9218.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`006d9b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9b98.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5934.md#insn-00bf5974) · [`00bf59bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5934.md#insn-00bf59bc) · [`00bf59cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5934.md#insn-00bf59cc)
- 新版 [`00bf92b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9270.md#insn-00bf92b0) · [`00bf92f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9270.md#insn-00bf92f8) · [`00bf9308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9270.md#insn-00bf9308)

~~~diff
- 00bf5974 ["INT_ADD", "register:40f0:8", ["const:bf5974:8", "const:4:8"]]
- 00bf5974 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf92b0 ["INT_ADD", "register:40f0:8", ["const:bf92b0:8", "const:4:8"]]
+ 00bf92b0 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf5974 bytes 3f8e0194
+ 00bf92b0 bytes 388e0194
- 00bf59bc ["INT_ADD", "register:40f0:8", ["const:bf59bc:8", "const:4:8"]]
- 00bf59bc ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bf92f8 ["INT_ADD", "register:40f0:8", ["const:bf92f8:8", "const:4:8"]]
+ 00bf92f8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf59bc bytes 018e0194
+ 00bf92f8 bytes fa8d0194
- 00bf59cc ["INT_ADD", "register:40f0:8", ["const:bf59cc:8", "const:4:8"]]
- 00bf59cc ["CALL", null, ["callee:00c5cc50:8"]]
+ 00bf9308 ["INT_ADD", "register:40f0:8", ["const:bf9308:8", "const:4:8"]]
+ 00bf9308 ["CALL", null, ["callee:00c5cc50:8"]]
- 00bf59cc bytes 598e0194
+ 00bf9308 bytes 528e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a495d9e0333633bf68e78509ae6c06e"></a>

### [`00bf5a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5a08.md) → [`00bf9344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9344.md) FUN_00bf9344

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bf58dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf58dc.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f320.md)
- 新版 呼出元 1件 [`00bf9218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9218.md) · 呼出先 2件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c62c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5a08.md#insn-00bf5a50) · [`00bf5a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5a08.md#insn-00bf5a7c)
- 新版 [`00bf938c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9344.md#insn-00bf938c) · [`00bf93b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9344.md#insn-00bf93b8)

~~~diff
- 00bf5a50 ["INT_ADD", "register:40f0:8", ["const:bf5a50:8", "const:4:8"]]
- 00bf5a50 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf938c ["INT_ADD", "register:40f0:8", ["const:bf938c:8", "const:4:8"]]
+ 00bf938c ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf5a50 bytes 088e0194
+ 00bf938c bytes 018e0194
- 00bf5a7c ["INT_ADD", "register:40f0:8", ["const:bf5a7c:8", "const:4:8"]]
- 00bf5a7c ["CALL", null, ["callee:00c62c40:8"]]
+ 00bf93b8 ["INT_ADD", "register:40f0:8", ["const:bf93b8:8", "const:4:8"]]
+ 00bf93b8 ["CALL", null, ["callee:00c62c40:8"]]
- 00bf5a7c bytes 29a60194
+ 00bf93b8 bytes 22a60194
~~~


<a id="compare-4544cf6919f718cd7259bec548008fce"></a>

### [`00bf5a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5a98.md) → [`00bf93d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf93d4.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6appendEPKw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f320.md) [`00c5f330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f330.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c62c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c40.md) [`00c62c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5a98.md#insn-00bf5abc) · [`00bf5b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5a98.md#insn-00bf5b18) · [`00bf5b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5a98.md#insn-00bf5b40)
- 新版 [`00bf93f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf93d4.md#insn-00bf93f8) · [`00bf9454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf93d4.md#insn-00bf9454) · [`00bf947c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf93d4.md#insn-00bf947c)

~~~diff
- 00bf5abc ["INT_ADD", "register:40f0:8", ["const:bf5abc:8", "const:4:8"]]
- 00bf5abc ["CALL", null, ["callee:00c62c50:8"]]
+ 00bf93f8 ["INT_ADD", "register:40f0:8", ["const:bf93f8:8", "const:4:8"]]
+ 00bf93f8 ["CALL", null, ["callee:00c62c50:8"]]
- 00bf5abc bytes 1da60194
+ 00bf93f8 bytes 16a60194
- 00bf5b18 ["INT_ADD", "register:40f0:8", ["const:bf5b18:8", "const:4:8"]]
- 00bf5b18 ["CALL", null, ["callee:00c62c40:8"]]
+ 00bf9454 ["INT_ADD", "register:40f0:8", ["const:bf9454:8", "const:4:8"]]
+ 00bf9454 ["CALL", null, ["callee:00c62c40:8"]]
- 00bf5b18 bytes 02a60194
+ 00bf9454 bytes fba50194
- 00bf5b40 ["INT_ADD", "register:40f0:8", ["const:bf5b40:8", "const:4:8"]]
- 00bf5b40 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf947c ["INT_ADD", "register:40f0:8", ["const:bf947c:8", "const:4:8"]]
+ 00bf947c ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf5b40 bytes cc8d0194
+ 00bf947c bytes c58d0194
~~~


<a id="compare-bf8717790046fc125bff97f3c3248aab"></a>

### [`00bf5b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5b80.md) → [`00bf94bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf94bc.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7replaceEmmRKS5_mm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c5f310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f310.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md) [`00c62c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5b80.md#insn-00bf5bcc)
- 新版 [`00bf9508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf94bc.md#insn-00bf9508)

~~~diff
- 00bf5bcc ["INT_ADD", "register:40f0:8", ["const:bf5bcc:8", "const:4:8"]]
- 00bf5bcc ["CALL", null, ["callee:00bf7528:8"]]
+ 00bf9508 ["INT_ADD", "register:40f0:8", ["const:bf9508:8", "const:4:8"]]
+ 00bf9508 ["CALL", null, ["callee:00bf7528:8"]]
- 00bf5bcc bytes 08f8ff97
+ 00bf9508 bytes 08f8ff97
~~~


<a id="compare-4c2fb043577fd8a788385bb3b4dce334"></a>

### [`00bf5bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5bd0.md) → [`00bf950c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf950c.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6insertENS_11__wrap_iterIPKwEEw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5f4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5bd0.md#insn-00bf5c50) · [`00bf5c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5bd0.md#insn-00bf5c80)
- 新版 [`00bf958c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf950c.md#insn-00bf958c) · [`00bf95bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf950c.md#insn-00bf95bc)

~~~diff
- 00bf5c50 ["INT_ADD", "register:40f0:8", ["const:bf5c50:8", "const:4:8"]]
- 00bf5c50 ["CALL", null, ["callee:00c5f4f0:8"]]
+ 00bf958c ["INT_ADD", "register:40f0:8", ["const:bf958c:8", "const:4:8"]]
+ 00bf958c ["CALL", null, ["callee:00c5f4f0:8"]]
- 00bf5c50 bytes e0970194
+ 00bf958c bytes d9970194
- 00bf5c80 ["INT_ADD", "register:40f0:8", ["const:bf5c80:8", "const:4:8"]]
- 00bf5c80 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf95bc ["INT_ADD", "register:40f0:8", ["const:bf95bc:8", "const:4:8"]]
+ 00bf95bc ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf5c80 bytes 7c8d0194
+ 00bf95bc bytes 758d0194
~~~


<a id="compare-ffae7823a3e94087c43ba9efe2d0f33c"></a>

### [`00bf5cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5cd4.md) → [`00bf9610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9610.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6resizeEmw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5bbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbc0.md) · 呼出先 1件 [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md)
- 新版 呼出元 1件 [`00c5f4e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4e0.md) · 呼出先 1件 [`00c5f4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5cd4.md#insn-00bf5d58)
- 新版 [`00bf9694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9610.md#insn-00bf9694)

~~~diff
- 00bf5d58 ["INT_ADD", "register:40f0:8", ["const:bf5d58:8", "const:4:8"]]
- 00bf5d58 ["CALL", null, ["callee:00c5f4f0:8"]]
+ 00bf9694 ["INT_ADD", "register:40f0:8", ["const:bf9694:8", "const:4:8"]]
+ 00bf9694 ["CALL", null, ["callee:00c5f4f0:8"]]
- 00bf5d58 bytes 9e970194
+ 00bf9694 bytes 97970194
~~~


<a id="compare-03d7fa0e84d397aa9de54c0b15c39fda"></a>

### [`00bf5e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e34.md) → [`00bf9770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9770.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6insertEmRKS5_mm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c5f350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f350.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md) [`00c62c70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e34.md#insn-00bf5e80)
- 新版 [`00bf97bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9770.md#insn-00bf97bc)

~~~diff
- 00bf5e80 ["INT_ADD", "register:40f0:8", ["const:bf5e80:8", "const:4:8"]]
- 00bf5e80 ["CALL", null, ["callee:00bf7528:8"]]
+ 00bf97bc ["INT_ADD", "register:40f0:8", ["const:bf97bc:8", "const:4:8"]]
+ 00bf97bc ["CALL", null, ["callee:00bf7528:8"]]
- 00bf5e80 bytes 5bf7ff97
+ 00bf97bc bytes 5bf7ff97
~~~


<a id="compare-b1c7774680ab35e621b224082f04a17e"></a>

### [`00bf79dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf79dc.md) → [`00bfb318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfb/00bfb318.md) _ZNSt6__ndk19to_stringEj

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ac0.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00bf956c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf956c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c5d3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d3e0.md) · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00bfcea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfcea8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf7a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf79dc.md#insn-00bf7a04) · [`00bf7a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf79dc.md#insn-00bf7a48) · [`00bf7a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf79dc.md#insn-00bf7a74)
- 新版 [`00bfb340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfb/00bfb318.md#insn-00bfb340) · [`00bfb384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfb/00bfb318.md#insn-00bfb384) · [`00bfb3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfb/00bfb318.md#insn-00bfb3b0)

~~~diff
- 00bf7a04 ["INT_ADD", "register:40f0:8", ["const:bf7a04:8", "const:4:8"]]
- 00bf7a04 ["CALL", null, ["callee:00bfcea8:8"]]
+ 00bfb340 ["INT_ADD", "register:40f0:8", ["const:bfb340:8", "const:4:8"]]
+ 00bfb340 ["CALL", null, ["callee:00bfcea8:8"]]
- 00bf7a04 bytes da060094
+ 00bfb340 bytes da060094
- 00bf7a48 ["INT_ADD", "register:40f0:8", ["const:bf7a48:8", "const:4:8"]]
- 00bf7a48 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bfb384 ["INT_ADD", "register:40f0:8", ["const:bfb384:8", "const:4:8"]]
+ 00bfb384 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf7a48 bytes de850194
+ 00bfb384 bytes d7850194
- 00bf7a74 ["INT_ADD", "register:40f0:8", ["const:bf7a74:8", "const:4:8"]]
- 00bf7a74 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00bfb3b0 ["INT_ADD", "register:40f0:8", ["const:bfb3b0:8", "const:4:8"]]
+ 00bfb3b0 ["CALL", null, ["callee:00c5cc50:8"]]
- 00bf7a74 bytes 2f860194
+ 00bfb3b0 bytes 28860194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b7e1f81c1627d29cd963c77b370858dd"></a>

### [`00bfa350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa350.md) → [`00bfdc8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfdc8c.md) _ZNSt6__ndk112system_errorD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f4b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62dd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa350.md#insn-00bfa364)
- 新版 [`00bfdca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfdc8c.md#insn-00bfdca0)

~~~diff
- 00bfa364 ["INT_ADD", "register:40f0:8", ["const:bfa364:8", "const:4:8"]]
- 00bfa364 ["CALL", null, ["callee:00c62dd0:8"]]
+ 00bfdca0 ["INT_ADD", "register:40f0:8", ["const:bfdca0:8", "const:4:8"]]
+ 00bfdca0 ["CALL", null, ["callee:00c62dd0:8"]]
- 00bfa364 bytes 53940194
+ 00bfdca0 bytes 4c940194
~~~


<a id="compare-30813fb4d4515a6fd0441227165f623a"></a>

### [`00bfa404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa404.md) → [`00bfdd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfdd40.md) FUN_00bfdd40

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f220.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa404.md#insn-00bfa418)
- 新版 [`00bfdd54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfdd40.md#insn-00bfdd54)

~~~diff
- 00bfa418 ["INT_ADD", "register:40f0:8", ["const:bfa418:8", "const:4:8"]]
- 00bfa418 ["CALL", null, ["callee:00c62b40:8"]]
+ 00bfdd54 ["INT_ADD", "register:40f0:8", ["const:bfdd54:8", "const:4:8"]]
+ 00bfdd54 ["CALL", null, ["callee:00c62b40:8"]]
- 00bfa418 bytes 82930194
+ 00bfdd54 bytes 7b930194
~~~



# v16.0.4 → v16.1.0 · 要調査の変更候補 (27)

[一覧の目次](README.md)

<a id="compare-29c574218a69a61da60efd5ec856c774"></a>

### [`00c01468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01468.md) → [`00c04da4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04da4.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEEC2EPNS_15basic_streambufIwS2_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c014a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01468.md#insn-00c014a4)
- 新版 [`00c04de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04da4.md#insn-00c04de0)

~~~diff
- 00c014a4 ["INT_ADD", "register:40f0:8", ["const:c014a4:8", "const:4:8"]]
- 00c014a4 ["CALL", null, ["callee:00c5ce30:8"]]
+ 00c04de0 ["INT_ADD", "register:40f0:8", ["const:c04de0:8", "const:4:8"]]
+ 00c04de0 ["CALL", null, ["callee:00c5ce30:8"]]
- 00c014a4 bytes 1b600194
+ 00c04de0 bytes 14600194
~~~


<a id="compare-514b1c1ba8e413d3fb8ea183d2c5548e"></a>

### [`00c0155c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c0155c.md) → [`00c04e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04e98.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c01574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c0155c.md#insn-00c01574)
- 新版 [`00c04eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04e98.md#insn-00c04eb0)

~~~diff
- 00c01574 ["INT_ADD", "register:40f0:8", ["const:c01574:8", "const:4:8"]]
- 00c01574 ["CALL", null, ["callee:00c61d30:8"]]
+ 00c04eb0 ["INT_ADD", "register:40f0:8", ["const:c04eb0:8", "const:4:8"]]
+ 00c04eb0 ["CALL", null, ["callee:00c61d30:8"]]
- 00c01574 bytes a7730194
+ 00c04eb0 bytes a0730194
~~~


<a id="compare-667eb64e46d8fa78f028d06f6eb93884"></a>

### [`00c0158c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c0158c.md) → [`00c04ec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04ec8.md) _ZTv0_n24_NSt6__ndk113basic_istreamIwNS_11char_traitsIwEEED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c015ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c0158c.md#insn-00c015ac)
- 新版 [`00c04ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04ec8.md#insn-00c04ee8)

~~~diff
- 00c015ac ["INT_ADD", "register:40f0:8", ["const:c015ac:8", "const:4:8"]]
- 00c015ac ["CALL", null, ["callee:00c61d30:8"]]
+ 00c04ee8 ["INT_ADD", "register:40f0:8", ["const:c04ee8:8", "const:4:8"]]
+ 00c04ee8 ["CALL", null, ["callee:00c61d30:8"]]
- 00c015ac bytes 99730194
+ 00c04ee8 bytes 92730194
~~~


<a id="compare-bd3380ea7abdeb2d97fb1fc615f9f82a"></a>

### [`00c015c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c015c4.md) → [`00c04f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04f00.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE4swapERS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c015fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c015c4.md#insn-00c015fc)
- 新版 [`00c04f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04f00.md#insn-00c04f38)

~~~diff
- 00c015fc ["INT_ADD", "register:40f0:8", ["const:c015fc:8", "const:4:8"]]
- 00c015fc ["CALL", null, ["callee:00c62f70:8"]]
+ 00c04f38 ["INT_ADD", "register:40f0:8", ["const:c04f38:8", "const:4:8"]]
+ 00c04f38 ["CALL", null, ["callee:00c62f70:8"]]
- 00c015fc bytes 15780194
+ 00c04f38 bytes 0e780194
~~~


<a id="compare-ec03f3ae536489700cec647fc2481a4b"></a>

### [`00c01820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01820.md) → [`00c0515c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c0515c.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE5flushEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f720.md) · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md) [`00c5f740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f740.md)
- 新版 呼出元 1件 [`00c63040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63040.md) · 呼出先 3件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md) [`00c63060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63060.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c01854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01820.md#insn-00c01854) · [`00c01878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01820.md#insn-00c01878) · [`00c01898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01820.md#insn-00c01898)
- 新版 [`00c05190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c0515c.md#insn-00c05190) · [`00c051b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c0515c.md#insn-00c051b4) · [`00c051d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c0515c.md#insn-00c051d4)

~~~diff
- 00c01854 ["INT_ADD", "register:40f0:8", ["const:c01854:8", "const:4:8"]]
- 00c01854 ["CALL", null, ["callee:00c63050:8"]]
+ 00c05190 ["INT_ADD", "register:40f0:8", ["const:c05190:8", "const:4:8"]]
+ 00c05190 ["CALL", null, ["callee:00c63050:8"]]
- 00c01854 bytes b7770194
+ 00c05190 bytes b0770194
- 00c01878 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c01878 ["INT_ADD", "register:40f0:8", ["const:c01878:8", "const:4:8"]]
- 00c01878 ["CALLIND", null, ["register:0:8"]]
+ 00c051b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c051b4 ["INT_ADD", "register:40f0:8", ["const:c051b4:8", "const:4:8"]]
+ 00c051b4 ["CALLIND", null, ["register:0:8"]]
- 00c01878 bytes 00013fd6
+ 00c051b4 bytes 00013fd6
- 00c01898 ["INT_ADD", "register:40f0:8", ["const:c01898:8", "const:4:8"]]
- 00c01898 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c051d4 ["INT_ADD", "register:40f0:8", ["const:c051d4:8", "const:4:8"]]
+ 00c051d4 ["CALL", null, ["callee:00c5cef0:8"]]
- 00c01898 bytes 4e5f0194
+ 00c051d4 bytes 475f0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dcd99174768cb518f0f9761ba7707536"></a>

### [`00c01910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01910.md) → [`00c0524c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c0524c.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEErsEPFRNS_9basic_iosIwS2_EES6_E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c01930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01910.md#insn-00c01930)
- 新版 [`00c0526c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c0524c.md#insn-00c0526c)

~~~diff
- 00c01930 ["COPY", "register:0:8", ["register:4008:8"]]
- 00c01930 ["INT_ADD", "register:40f0:8", ["const:c01930:8", "const:4:8"]]
- 00c01930 ["CALLIND", null, ["register:0:8"]]
+ 00c0526c ["COPY", "register:0:8", ["register:4008:8"]]
+ 00c0526c ["INT_ADD", "register:40f0:8", ["const:c0526c:8", "const:4:8"]]
+ 00c0526c ["CALLIND", null, ["register:0:8"]]
- 00c01930 bytes 20003fd6
+ 00c0526c bytes 20003fd6
~~~


<a id="compare-e2a1b7195af0a9f0a9a4fa434b999372"></a>

### [`00c01948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01948.md) → [`00c05284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05284.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEErsEPFRNS_8ios_baseES5_E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c01968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01948.md#insn-00c01968)
- 新版 [`00c052a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05284.md#insn-00c052a4)

~~~diff
- 00c01968 ["COPY", "register:0:8", ["register:4008:8"]]
- 00c01968 ["INT_ADD", "register:40f0:8", ["const:c01968:8", "const:4:8"]]
- 00c01968 ["CALLIND", null, ["register:0:8"]]
+ 00c052a4 ["COPY", "register:0:8", ["register:4008:8"]]
+ 00c052a4 ["INT_ADD", "register:40f0:8", ["const:c052a4:8", "const:4:8"]]
+ 00c052a4 ["CALLIND", null, ["register:0:8"]]
- 00c01968 bytes 20003fd6
+ 00c052a4 bytes 20003fd6
~~~


<a id="compare-b2d6efdb1c7b777f28d3a2f39fa291e2"></a>

### [`00c01980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01980.md) → [`00c052bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c052bc.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEErsEPNS_15basic_streambufIwS2_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c019b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01980.md#insn-00c019b0) · [`00c01a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01980.md#insn-00c01a14) · [`00c01a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01980.md#insn-00c01a48)
- 新版 [`00c052ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c052bc.md#insn-00c052ec) · [`00c05350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c052bc.md#insn-00c05350) · [`00c05384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c052bc.md#insn-00c05384)

~~~diff
- 00c019b0 ["INT_ADD", "register:40f0:8", ["const:c019b0:8", "const:4:8"]]
- 00c019b0 ["CALL", null, ["callee:00c63070:8"]]
+ 00c052ec ["INT_ADD", "register:40f0:8", ["const:c052ec:8", "const:4:8"]]
+ 00c052ec ["CALL", null, ["callee:00c63070:8"]]
- 00c019b0 bytes 68770194
+ 00c052ec bytes 61770194
- 00c01a14 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c01a14 ["INT_ADD", "register:40f0:8", ["const:c01a14:8", "const:4:8"]]
- 00c01a14 ["CALLIND", null, ["register:0:8"]]
+ 00c05350 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c05350 ["INT_ADD", "register:40f0:8", ["const:c05350:8", "const:4:8"]]
+ 00c05350 ["CALLIND", null, ["register:0:8"]]
- 00c01a14 bytes 00013fd6
+ 00c05350 bytes 00013fd6
- 00c01a48 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c01a48 ["INT_ADD", "register:40f0:8", ["const:c01a48:8", "const:4:8"]]
- 00c01a48 ["CALLIND", null, ["register:0:8"]]
+ 00c05384 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c05384 ["INT_ADD", "register:40f0:8", ["const:c05384:8", "const:4:8"]]
+ 00c05384 ["CALLIND", null, ["register:0:8"]]
- 00c01a48 bytes 00013fd6
+ 00c05384 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-196db4c422ae4ed9f080f0fae5c12bdb"></a>

### [`00c02b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02b8c.md) → [`00c064c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c064c8.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE3getEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f760.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 1件 [`00c63080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63080.md) · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c02bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02b8c.md#insn-00c02bb4) · [`00c02c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02b8c.md#insn-00c02c0c) · [`00c02c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02b8c.md#insn-00c02c34)
- 新版 [`00c064f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c064c8.md#insn-00c064f0) · [`00c06548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c064c8.md#insn-00c06548) · [`00c06570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c064c8.md#insn-00c06570)

~~~diff
- 00c02bb4 ["INT_ADD", "register:40f0:8", ["const:c02bb4:8", "const:4:8"]]
- 00c02bb4 ["CALL", null, ["callee:00c63070:8"]]
+ 00c064f0 ["INT_ADD", "register:40f0:8", ["const:c064f0:8", "const:4:8"]]
+ 00c064f0 ["CALL", null, ["callee:00c63070:8"]]
- 00c02bb4 bytes e7720194
+ 00c064f0 bytes e0720194
- 00c02c0c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c02c0c ["INT_ADD", "register:40f0:8", ["const:c02c0c:8", "const:4:8"]]
- 00c02c0c ["CALLIND", null, ["register:0:8"]]
+ 00c06548 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c06548 ["INT_ADD", "register:40f0:8", ["const:c06548:8", "const:4:8"]]
+ 00c06548 ["CALLIND", null, ["register:0:8"]]
- 00c02c0c bytes 00013fd6
+ 00c06548 bytes 00013fd6
- 00c02c34 ["INT_ADD", "register:40f0:8", ["const:c02c34:8", "const:4:8"]]
- 00c02c34 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c06570 ["INT_ADD", "register:40f0:8", ["const:c06570:8", "const:4:8"]]
+ 00c06570 ["CALL", null, ["callee:00c5cef0:8"]]
- 00c02c34 bytes 675a0194
+ 00c06570 bytes 605a0194
~~~


<a id="compare-b7cd4beba1bb53ec1d4e640d8bc25666"></a>

### [`00c02ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02ca4.md) → [`00c065e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c065e0.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE3getERw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f760.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c63080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63080.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c02cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02ca4.md#insn-00c02cbc)
- 新版 [`00c065f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c065e0.md#insn-00c065f8)

~~~diff
- 00c02cbc ["INT_ADD", "register:40f0:8", ["const:c02cbc:8", "const:4:8"]]
- 00c02cbc ["CALL", null, ["callee:00c63080:8"]]
+ 00c065f8 ["INT_ADD", "register:40f0:8", ["const:c065f8:8", "const:4:8"]]
+ 00c065f8 ["CALL", null, ["callee:00c63080:8"]]
- 00c02cbc bytes a9720194
+ 00c065f8 bytes a2720194
~~~


<a id="compare-0ac739fc29fe2043447c3d24fccb9c6a"></a>

### [`00c02d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02d84.md) → [`00c066c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c066c0.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE3getEPwlw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f770.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 1件 [`00c63090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63090.md) · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c02dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02d84.md#insn-00c02dc0) · [`00c02e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02d84.md#insn-00c02e38) · [`00c02e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02d84.md#insn-00c02e74)
- 新版 [`00c066fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c066c0.md#insn-00c066fc) · [`00c06774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c066c0.md#insn-00c06774) · [`00c067b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c066c0.md#insn-00c067b0)

~~~diff
- 00c02dc0 ["INT_ADD", "register:40f0:8", ["const:c02dc0:8", "const:4:8"]]
- 00c02dc0 ["CALL", null, ["callee:00c63070:8"]]
+ 00c066fc ["INT_ADD", "register:40f0:8", ["const:c066fc:8", "const:4:8"]]
+ 00c066fc ["CALL", null, ["callee:00c63070:8"]]
- 00c02dc0 bytes 64720194
+ 00c066fc bytes 5d720194
- 00c02e38 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c02e38 ["INT_ADD", "register:40f0:8", ["const:c02e38:8", "const:4:8"]]
- 00c02e38 ["CALLIND", null, ["register:0:8"]]
+ 00c06774 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c06774 ["INT_ADD", "register:40f0:8", ["const:c06774:8", "const:4:8"]]
+ 00c06774 ["CALLIND", null, ["register:0:8"]]
- 00c02e38 bytes 00013fd6
+ 00c06774 bytes 00013fd6
- 00c02e74 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c02e74 ["INT_ADD", "register:40f0:8", ["const:c02e74:8", "const:4:8"]]
- 00c02e74 ["CALLIND", null, ["register:0:8"]]
+ 00c067b0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c067b0 ["INT_ADD", "register:40f0:8", ["const:c067b0:8", "const:4:8"]]
+ 00c067b0 ["CALLIND", null, ["register:0:8"]]
- 00c02e74 bytes 00013fd6
+ 00c067b0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb0998ceafb9ea4dc0095b0d43e31970"></a>

### [`00c02fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02fe8.md) → [`00c06924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06924.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE3getERNS_15basic_streambufIwS2_EEw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f780.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 1件 [`00c630a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c630a0.md) · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0301c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02fe8.md#insn-00c0301c) · [`00c0307c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02fe8.md#insn-00c0307c) · [`00c030b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02fe8.md#insn-00c030b8)
- 新版 [`00c06958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06924.md#insn-00c06958) · [`00c069b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06924.md#insn-00c069b8) · [`00c069f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06924.md#insn-00c069f4)

~~~diff
- 00c0301c ["INT_ADD", "register:40f0:8", ["const:c0301c:8", "const:4:8"]]
- 00c0301c ["CALL", null, ["callee:00c63070:8"]]
+ 00c06958 ["INT_ADD", "register:40f0:8", ["const:c06958:8", "const:4:8"]]
+ 00c06958 ["CALL", null, ["callee:00c63070:8"]]
- 00c0301c bytes cd710194
+ 00c06958 bytes c6710194
- 00c0307c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0307c ["INT_ADD", "register:40f0:8", ["const:c0307c:8", "const:4:8"]]
- 00c0307c ["CALLIND", null, ["register:0:8"]]
+ 00c069b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c069b8 ["INT_ADD", "register:40f0:8", ["const:c069b8:8", "const:4:8"]]
+ 00c069b8 ["CALLIND", null, ["register:0:8"]]
- 00c0307c bytes 00013fd6
+ 00c069b8 bytes 00013fd6
- 00c030b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c030b8 ["INT_ADD", "register:40f0:8", ["const:c030b8:8", "const:4:8"]]
- 00c030b8 ["CALLIND", null, ["register:0:8"]]
+ 00c069f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c069f4 ["INT_ADD", "register:40f0:8", ["const:c069f4:8", "const:4:8"]]
+ 00c069f4 ["CALLIND", null, ["register:0:8"]]
- 00c030b8 bytes 00013fd6
+ 00c069f4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5dcc9eb58003ea17eac1e4020b8e9db7"></a>

### [`00c031f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c031f0.md) → [`00c06b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06b2c.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE7getlineEPwlw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f790.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 1件 [`00c630b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c630b0.md) · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c031f0.md#insn-00c03230) · [`00c03288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c031f0.md#insn-00c03288) · [`00c032d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c031f0.md#insn-00c032d0)
- 新版 [`00c06b6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06b2c.md#insn-00c06b6c) · [`00c06bc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06b2c.md#insn-00c06bc4) · [`00c06c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06b2c.md#insn-00c06c0c)

~~~diff
- 00c03230 ["INT_ADD", "register:40f0:8", ["const:c03230:8", "const:4:8"]]
- 00c03230 ["CALL", null, ["callee:00c63070:8"]]
+ 00c06b6c ["INT_ADD", "register:40f0:8", ["const:c06b6c:8", "const:4:8"]]
+ 00c06b6c ["CALL", null, ["callee:00c63070:8"]]
- 00c03230 bytes 48710194
+ 00c06b6c bytes 41710194
- 00c03288 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c03288 ["INT_ADD", "register:40f0:8", ["const:c03288:8", "const:4:8"]]
- 00c03288 ["CALLIND", null, ["register:0:8"]]
+ 00c06bc4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c06bc4 ["INT_ADD", "register:40f0:8", ["const:c06bc4:8", "const:4:8"]]
+ 00c06bc4 ["CALLIND", null, ["register:0:8"]]
- 00c03288 bytes 00013fd6
+ 00c06bc4 bytes 00013fd6
- 00c032d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c032d0 ["INT_ADD", "register:40f0:8", ["const:c032d0:8", "const:4:8"]]
- 00c032d0 ["CALLIND", null, ["register:0:8"]]
+ 00c06c0c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c06c0c ["INT_ADD", "register:40f0:8", ["const:c06c0c:8", "const:4:8"]]
+ 00c06c0c ["CALLIND", null, ["register:0:8"]]
- 00c032d0 bytes 00013fd6
+ 00c06c0c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e050dcdd1872a81ebb5deb5070b2ee7e"></a>

### [`00c0342c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0342c.md) → [`00c06d68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06d68.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE6ignoreElj

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0342c.md#insn-00c03460) · [`00c034b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0342c.md#insn-00c034b8) · [`00c03520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0342c.md#insn-00c03520)
- 新版 [`00c06d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06d68.md#insn-00c06d9c) · [`00c06df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06d68.md#insn-00c06df4) · [`00c06e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06d68.md#insn-00c06e5c)

~~~diff
- 00c03460 ["INT_ADD", "register:40f0:8", ["const:c03460:8", "const:4:8"]]
- 00c03460 ["CALL", null, ["callee:00c63070:8"]]
+ 00c06d9c ["INT_ADD", "register:40f0:8", ["const:c06d9c:8", "const:4:8"]]
+ 00c06d9c ["CALL", null, ["callee:00c63070:8"]]
- 00c03460 bytes bc700194
+ 00c06d9c bytes b5700194
- 00c034b8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00c034b8 ["INT_ADD", "register:40f0:8", ["const:c034b8:8", "const:4:8"]]
- 00c034b8 ["CALLIND", null, ["register:0:8"]]
+ 00c06df4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c06df4 ["INT_ADD", "register:40f0:8", ["const:c06df4:8", "const:4:8"]]
+ 00c06df4 ["CALLIND", null, ["register:0:8"]]
- 00c034b8 bytes 20013fd6
+ 00c06df4 bytes 20013fd6
- 00c03520 ["COPY", "register:0:8", ["register:4048:8"]]
- 00c03520 ["INT_ADD", "register:40f0:8", ["const:c03520:8", "const:4:8"]]
- 00c03520 ["CALLIND", null, ["register:0:8"]]
+ 00c06e5c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c06e5c ["INT_ADD", "register:40f0:8", ["const:c06e5c:8", "const:4:8"]]
+ 00c06e5c ["CALLIND", null, ["register:0:8"]]
- 00c03520 bytes 20013fd6
+ 00c06e5c bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-188c565f2624b2f9ab0a39a28ced37a2"></a>

### [`00c035e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c035e0.md) → [`00c06f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06f1c.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE4peekEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c035e0.md#insn-00c03608) · [`00c03648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c035e0.md#insn-00c03648) · [`00c03670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c035e0.md#insn-00c03670)
- 新版 [`00c06f44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06f1c.md#insn-00c06f44) · [`00c06f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06f1c.md#insn-00c06f84) · [`00c06fac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06f1c.md#insn-00c06fac)

~~~diff
- 00c03608 ["INT_ADD", "register:40f0:8", ["const:c03608:8", "const:4:8"]]
- 00c03608 ["CALL", null, ["callee:00c63070:8"]]
+ 00c06f44 ["INT_ADD", "register:40f0:8", ["const:c06f44:8", "const:4:8"]]
+ 00c06f44 ["CALL", null, ["callee:00c63070:8"]]
- 00c03608 bytes 52700194
+ 00c06f44 bytes 4b700194
- 00c03648 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c03648 ["INT_ADD", "register:40f0:8", ["const:c03648:8", "const:4:8"]]
- 00c03648 ["CALLIND", null, ["register:0:8"]]
+ 00c06f84 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c06f84 ["INT_ADD", "register:40f0:8", ["const:c06f84:8", "const:4:8"]]
+ 00c06f84 ["CALLIND", null, ["register:0:8"]]
- 00c03648 bytes 00013fd6
+ 00c06f84 bytes 00013fd6
- 00c03670 ["INT_ADD", "register:40f0:8", ["const:c03670:8", "const:4:8"]]
- 00c03670 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c06fac ["INT_ADD", "register:40f0:8", ["const:c06fac:8", "const:4:8"]]
+ 00c06fac ["CALL", null, ["callee:00c5cef0:8"]]
- 00c03670 bytes d8570194
+ 00c06fac bytes d1570194
~~~


<a id="compare-dd16d145b79b8af6bf1a94f6f55de289"></a>

### [`00c036e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c036e0.md) → [`00c0701c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c0701c.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE4readEPwl

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c036e0.md#insn-00c03710) · [`00c0373c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c036e0.md#insn-00c0373c) · [`00c0376c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c036e0.md#insn-00c0376c)
- 新版 [`00c0704c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c0701c.md#insn-00c0704c) · [`00c07078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c0701c.md#insn-00c07078) · [`00c070a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c0701c.md#insn-00c070a8)

~~~diff
- 00c03710 ["INT_ADD", "register:40f0:8", ["const:c03710:8", "const:4:8"]]
- 00c03710 ["CALL", null, ["callee:00c63070:8"]]
+ 00c0704c ["INT_ADD", "register:40f0:8", ["const:c0704c:8", "const:4:8"]]
+ 00c0704c ["CALL", null, ["callee:00c63070:8"]]
- 00c03710 bytes 10700194
+ 00c0704c bytes 09700194
- 00c0373c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0373c ["INT_ADD", "register:40f0:8", ["const:c0373c:8", "const:4:8"]]
- 00c0373c ["CALLIND", null, ["register:0:8"]]
+ 00c07078 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c07078 ["INT_ADD", "register:40f0:8", ["const:c07078:8", "const:4:8"]]
+ 00c07078 ["CALLIND", null, ["register:0:8"]]
- 00c0373c bytes 00013fd6
+ 00c07078 bytes 00013fd6
- 00c0376c ["INT_ADD", "register:40f0:8", ["const:c0376c:8", "const:4:8"]]
- 00c0376c ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c070a8 ["INT_ADD", "register:40f0:8", ["const:c070a8:8", "const:4:8"]]
+ 00c070a8 ["CALL", null, ["callee:00c5cef0:8"]]
- 00c0376c bytes 99570194
+ 00c070a8 bytes 92570194
~~~


<a id="compare-51f0f0f79c5159426733bee8f191688a"></a>

### [`00c037d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c037d8.md) → [`00c07114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07114.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE8readsomeEPwl

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c037d8.md#insn-00c03808) · [`00c0384c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c037d8.md#insn-00c0384c) · [`00c03898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c037d8.md#insn-00c03898)
- 新版 [`00c07144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07114.md#insn-00c07144) · [`00c07188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07114.md#insn-00c07188) · [`00c071d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07114.md#insn-00c071d4)

~~~diff
- 00c03808 ["INT_ADD", "register:40f0:8", ["const:c03808:8", "const:4:8"]]
- 00c03808 ["CALL", null, ["callee:00c63070:8"]]
+ 00c07144 ["INT_ADD", "register:40f0:8", ["const:c07144:8", "const:4:8"]]
+ 00c07144 ["CALL", null, ["callee:00c63070:8"]]
- 00c03808 bytes d26f0194
+ 00c07144 bytes cb6f0194
- 00c0384c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0384c ["INT_ADD", "register:40f0:8", ["const:c0384c:8", "const:4:8"]]
- 00c0384c ["CALLIND", null, ["register:0:8"]]
+ 00c07188 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c07188 ["INT_ADD", "register:40f0:8", ["const:c07188:8", "const:4:8"]]
+ 00c07188 ["CALLIND", null, ["register:0:8"]]
- 00c0384c bytes 00013fd6
+ 00c07188 bytes 00013fd6
- 00c03898 ["COPY", "register:0:8", ["register:4048:8"]]
- 00c03898 ["INT_ADD", "register:40f0:8", ["const:c03898:8", "const:4:8"]]
- 00c03898 ["CALLIND", null, ["register:0:8"]]
+ 00c071d4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c071d4 ["INT_ADD", "register:40f0:8", ["const:c071d4:8", "const:4:8"]]
+ 00c071d4 ["CALLIND", null, ["register:0:8"]]
- 00c03898 bytes 20013fd6
+ 00c071d4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de460877fcfb3dde0b58ee08bea600ae"></a>

### [`00c0392c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0392c.md) → [`00c07268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07268.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE7putbackEw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0396c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0392c.md#insn-00c0396c) · [`00c0397c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0392c.md#insn-00c0397c) · [`00c039d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0392c.md#insn-00c039d8)
- 新版 [`00c072a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07268.md#insn-00c072a8) · [`00c072b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07268.md#insn-00c072b8) · [`00c07314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07268.md#insn-00c07314)

~~~diff
- 00c0396c ["INT_ADD", "register:40f0:8", ["const:c0396c:8", "const:4:8"]]
- 00c0396c ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c072a8 ["INT_ADD", "register:40f0:8", ["const:c072a8:8", "const:4:8"]]
+ 00c072a8 ["CALL", null, ["callee:00c5cef0:8"]]
- 00c0396c bytes 19570194
+ 00c072a8 bytes 12570194
- 00c0397c ["INT_ADD", "register:40f0:8", ["const:c0397c:8", "const:4:8"]]
- 00c0397c ["CALL", null, ["callee:00c63070:8"]]
+ 00c072b8 ["INT_ADD", "register:40f0:8", ["const:c072b8:8", "const:4:8"]]
+ 00c072b8 ["CALL", null, ["callee:00c63070:8"]]
- 00c0397c bytes 756f0194
+ 00c072b8 bytes 6e6f0194
- 00c039d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c039d8 ["INT_ADD", "register:40f0:8", ["const:c039d8:8", "const:4:8"]]
- 00c039d8 ["CALLIND", null, ["register:0:8"]]
+ 00c07314 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c07314 ["INT_ADD", "register:40f0:8", ["const:c07314:8", "const:4:8"]]
+ 00c07314 ["CALLIND", null, ["register:0:8"]]
- 00c039d8 bytes 00013fd6
+ 00c07314 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4069c5fed0ac50e23e209ba45c9e06ae"></a>

### [`00c03a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03a6c.md) → [`00c073a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c073a8.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE5ungetEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03a6c.md#insn-00c03aa8) · [`00c03ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03a6c.md#insn-00c03ab8) · [`00c03b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03a6c.md#insn-00c03b0c)
- 新版 [`00c073e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c073a8.md#insn-00c073e4) · [`00c073f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c073a8.md#insn-00c073f4) · [`00c07448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c073a8.md#insn-00c07448)

~~~diff
- 00c03aa8 ["INT_ADD", "register:40f0:8", ["const:c03aa8:8", "const:4:8"]]
- 00c03aa8 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c073e4 ["INT_ADD", "register:40f0:8", ["const:c073e4:8", "const:4:8"]]
+ 00c073e4 ["CALL", null, ["callee:00c5cef0:8"]]
- 00c03aa8 bytes ca560194
+ 00c073e4 bytes c3560194
- 00c03ab8 ["INT_ADD", "register:40f0:8", ["const:c03ab8:8", "const:4:8"]]
- 00c03ab8 ["CALL", null, ["callee:00c63070:8"]]
+ 00c073f4 ["INT_ADD", "register:40f0:8", ["const:c073f4:8", "const:4:8"]]
+ 00c073f4 ["CALL", null, ["callee:00c63070:8"]]
- 00c03ab8 bytes 266f0194
+ 00c073f4 bytes 1f6f0194
- 00c03b0c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c03b0c ["INT_ADD", "register:40f0:8", ["const:c03b0c:8", "const:4:8"]]
- 00c03b0c ["CALLIND", null, ["register:0:8"]]
+ 00c07448 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c07448 ["INT_ADD", "register:40f0:8", ["const:c07448:8", "const:4:8"]]
+ 00c07448 ["CALLIND", null, ["register:0:8"]]
- 00c03b0c bytes 00013fd6
+ 00c07448 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52fc58600a78226d61ae42f33180f68e"></a>

### [`00c03ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03ba0.md) → [`00c074dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c074dc.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE4syncEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03ba0.md#insn-00c03bc4) · [`00c03bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03ba0.md#insn-00c03bec) · [`00c03c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03ba0.md#insn-00c03c10)
- 新版 [`00c07500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c074dc.md#insn-00c07500) · [`00c07528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c074dc.md#insn-00c07528) · [`00c0754c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c074dc.md#insn-00c0754c)

~~~diff
- 00c03bc4 ["INT_ADD", "register:40f0:8", ["const:c03bc4:8", "const:4:8"]]
- 00c03bc4 ["CALL", null, ["callee:00c63070:8"]]
+ 00c07500 ["INT_ADD", "register:40f0:8", ["const:c07500:8", "const:4:8"]]
+ 00c07500 ["CALL", null, ["callee:00c63070:8"]]
- 00c03bc4 bytes e36e0194
+ 00c07500 bytes dc6e0194
- 00c03bec ["COPY", "register:0:8", ["register:4040:8"]]
- 00c03bec ["INT_ADD", "register:40f0:8", ["const:c03bec:8", "const:4:8"]]
- 00c03bec ["CALLIND", null, ["register:0:8"]]
+ 00c07528 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c07528 ["INT_ADD", "register:40f0:8", ["const:c07528:8", "const:4:8"]]
+ 00c07528 ["CALLIND", null, ["register:0:8"]]
- 00c03bec bytes 00013fd6
+ 00c07528 bytes 00013fd6
- 00c03c10 ["INT_ADD", "register:40f0:8", ["const:c03c10:8", "const:4:8"]]
- 00c03c10 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c0754c ["INT_ADD", "register:40f0:8", ["const:c0754c:8", "const:4:8"]]
+ 00c0754c ["CALL", null, ["callee:00c5cef0:8"]]
- 00c03c10 bytes 70560194
+ 00c0754c bytes 69560194
~~~


<a id="compare-aa2c9de8b9a8f6660947fb0b8a173d15"></a>

### [`00c03c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03c90.md) → [`00c075cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c075cc.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE5tellgEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03c90.md#insn-00c03cb4) · [`00c03ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03c90.md#insn-00c03ce4) · [`00c03d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03c90.md#insn-00c03d08)
- 新版 [`00c075f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c075cc.md#insn-00c075f0) · [`00c07620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c075cc.md#insn-00c07620) · [`00c07644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c075cc.md#insn-00c07644)

~~~diff
- 00c03cb4 ["INT_ADD", "register:40f0:8", ["const:c03cb4:8", "const:4:8"]]
- 00c03cb4 ["CALL", null, ["callee:00c63070:8"]]
+ 00c075f0 ["INT_ADD", "register:40f0:8", ["const:c075f0:8", "const:4:8"]]
+ 00c075f0 ["CALL", null, ["callee:00c63070:8"]]
- 00c03cb4 bytes a76e0194
+ 00c075f0 bytes a06e0194
- 00c03ce4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c03ce4 ["INT_ADD", "register:40f0:8", ["const:c03ce4:8", "const:4:8"]]
- 00c03ce4 ["CALLIND", null, ["register:0:8"]]
+ 00c07620 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c07620 ["INT_ADD", "register:40f0:8", ["const:c07620:8", "const:4:8"]]
+ 00c07620 ["CALLIND", null, ["register:0:8"]]
- 00c03ce4 bytes 00013fd6
+ 00c07620 bytes 00013fd6
- 00c03d08 ["INT_ADD", "register:40f0:8", ["const:c03d08:8", "const:4:8"]]
- 00c03d08 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c07644 ["INT_ADD", "register:40f0:8", ["const:c07644:8", "const:4:8"]]
+ 00c07644 ["CALL", null, ["callee:00c5cef0:8"]]
- 00c03d08 bytes 32560194
+ 00c07644 bytes 2b560194
~~~


<a id="compare-22f668151352c5039ac0a1d34041f84c"></a>

### [`00c03d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03d8c.md) → [`00c076c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c076c8.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE5seekgENS_4fposI9mbstate_tEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03d8c.md#insn-00c03dc8) · [`00c03dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03d8c.md#insn-00c03dd8) · [`00c03e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03d8c.md#insn-00c03e08)
- 新版 [`00c07704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c076c8.md#insn-00c07704) · [`00c07714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c076c8.md#insn-00c07714) · [`00c07744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c076c8.md#insn-00c07744)

~~~diff
- 00c03dc8 ["INT_ADD", "register:40f0:8", ["const:c03dc8:8", "const:4:8"]]
- 00c03dc8 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c07704 ["INT_ADD", "register:40f0:8", ["const:c07704:8", "const:4:8"]]
+ 00c07704 ["CALL", null, ["callee:00c5cef0:8"]]
- 00c03dc8 bytes 02560194
+ 00c07704 bytes fb550194
- 00c03dd8 ["INT_ADD", "register:40f0:8", ["const:c03dd8:8", "const:4:8"]]
- 00c03dd8 ["CALL", null, ["callee:00c63070:8"]]
+ 00c07714 ["INT_ADD", "register:40f0:8", ["const:c07714:8", "const:4:8"]]
+ 00c07714 ["CALL", null, ["callee:00c63070:8"]]
- 00c03dd8 bytes 5e6e0194
+ 00c07714 bytes 576e0194
- 00c03e08 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c03e08 ["INT_ADD", "register:40f0:8", ["const:c03e08:8", "const:4:8"]]
- 00c03e08 ["CALLIND", null, ["register:0:8"]]
+ 00c07744 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c07744 ["INT_ADD", "register:40f0:8", ["const:c07744:8", "const:4:8"]]
+ 00c07744 ["CALLIND", null, ["register:0:8"]]
- 00c03e08 bytes 00013fd6
+ 00c07744 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-062a93612922b32538fd260326f127aa"></a>

### [`00c03e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03e9c.md) → [`00c077d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c077d8.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE5seekgExNS_8ios_base7seekdirE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03e9c.md#insn-00c03ed8) · [`00c03ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03e9c.md#insn-00c03ee8) · [`00c03f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03e9c.md#insn-00c03f18)
- 新版 [`00c07814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c077d8.md#insn-00c07814) · [`00c07824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c077d8.md#insn-00c07824) · [`00c07854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c077d8.md#insn-00c07854)

~~~diff
- 00c03ed8 ["INT_ADD", "register:40f0:8", ["const:c03ed8:8", "const:4:8"]]
- 00c03ed8 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c07814 ["INT_ADD", "register:40f0:8", ["const:c07814:8", "const:4:8"]]
+ 00c07814 ["CALL", null, ["callee:00c5cef0:8"]]
- 00c03ed8 bytes be550194
+ 00c07814 bytes b7550194
- 00c03ee8 ["INT_ADD", "register:40f0:8", ["const:c03ee8:8", "const:4:8"]]
- 00c03ee8 ["CALL", null, ["callee:00c63070:8"]]
+ 00c07824 ["INT_ADD", "register:40f0:8", ["const:c07824:8", "const:4:8"]]
+ 00c07824 ["CALL", null, ["callee:00c63070:8"]]
- 00c03ee8 bytes 1a6e0194
+ 00c07824 bytes 136e0194
- 00c03f18 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c03f18 ["INT_ADD", "register:40f0:8", ["const:c03f18:8", "const:4:8"]]
- 00c03f18 ["CALLIND", null, ["register:0:8"]]
+ 00c07854 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c07854 ["INT_ADD", "register:40f0:8", ["const:c07854:8", "const:4:8"]]
+ 00c07854 ["CALLIND", null, ["register:0:8"]]
- 00c03f18 bytes 00013fd6
+ 00c07854 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6c06ad561afd1392bec7b0f403a39bc4"></a>

### [`00c03fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03fac.md) → [`00c078e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c078e8.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEEC2EPNS_15basic_streambufIwS2_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03fac.md#insn-00c03fe4)
- 新版 [`00c07920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c078e8.md#insn-00c07920)

~~~diff
- 00c03fe4 ["INT_ADD", "register:40f0:8", ["const:c03fe4:8", "const:4:8"]]
- 00c03fe4 ["CALL", null, ["callee:00c5ce30:8"]]
+ 00c07920 ["INT_ADD", "register:40f0:8", ["const:c07920:8", "const:4:8"]]
+ 00c07920 ["CALL", null, ["callee:00c5ce30:8"]]
- 00c03fe4 bytes 4b550194
+ 00c07920 bytes 44550194
~~~


<a id="compare-6451d4361bc2cb90d9d6d1bacbdad73f"></a>

### [`00c0409c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c0409c.md) → [`00c079d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c079d8.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c040b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c0409c.md#insn-00c040b4)
- 新版 [`00c079f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c079d8.md#insn-00c079f0)

~~~diff
- 00c040b4 ["INT_ADD", "register:40f0:8", ["const:c040b4:8", "const:4:8"]]
- 00c040b4 ["CALL", null, ["callee:00c61d30:8"]]
+ 00c079f0 ["INT_ADD", "register:40f0:8", ["const:c079f0:8", "const:4:8"]]
+ 00c079f0 ["CALL", null, ["callee:00c61d30:8"]]
- 00c040b4 bytes d7680194
+ 00c079f0 bytes d0680194
~~~


<a id="compare-2101ea1a015c7c44dd7c1284490dba9f"></a>

### [`00c040cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c040cc.md) → [`00c07a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07a08.md) _ZTv0_n24_NSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c040ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c040cc.md#insn-00c040ec)
- 新版 [`00c07a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07a08.md#insn-00c07a28)

~~~diff
- 00c040ec ["INT_ADD", "register:40f0:8", ["const:c040ec:8", "const:4:8"]]
- 00c040ec ["CALL", null, ["callee:00c61d30:8"]]
+ 00c07a28 ["INT_ADD", "register:40f0:8", ["const:c07a28:8", "const:4:8"]]
+ 00c07a28 ["CALL", null, ["callee:00c61d30:8"]]
- 00c040ec bytes c9680194
+ 00c07a28 bytes c2680194
~~~


<a id="compare-03f54addc788580972dff7ed7b5e2745"></a>

### [`00c04104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04104.md) → [`00c07a40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07a40.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE4swapERS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c04134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04104.md#insn-00c04134)
- 新版 [`00c07a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07a40.md#insn-00c07a70)

~~~diff
- 00c04134 ["INT_ADD", "register:40f0:8", ["const:c04134:8", "const:4:8"]]
- 00c04134 ["CALL", null, ["callee:00c62f70:8"]]
+ 00c07a70 ["INT_ADD", "register:40f0:8", ["const:c07a70:8", "const:4:8"]]
+ 00c07a70 ["CALL", null, ["callee:00c62f70:8"]]
- 00c04134 bytes 476d0194
+ 00c07a70 bytes 406d0194
~~~


<a id="compare-a2454cbfdc0f083d2b74dfa03e7dacb6"></a>

### [`00c04168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04168.md) → [`00c07aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07aa4.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE6sentryC1ERS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md) · 呼出先 1件 [`00c5f720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f720.md)
- 新版 呼出元 1件 [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md) · 呼出先 1件 [`00c63040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63040.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c041ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04168.md#insn-00c041ac)
- 新版 [`00c07ae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07aa4.md#insn-00c07ae8)

~~~diff
- 00c041ac ["INT_ADD", "register:40f0:8", ["const:c041ac:8", "const:4:8"]]
- 00c041ac ["CALL", null, ["callee:00c63040:8"]]
+ 00c07ae8 ["INT_ADD", "register:40f0:8", ["const:c07ae8:8", "const:4:8"]]
+ 00c07ae8 ["CALL", null, ["callee:00c63040:8"]]
- 00c041ac bytes 5d6d0194
+ 00c07ae8 bytes 566d0194
~~~


<a id="compare-061e0b86f6cb120b0aa96d2e7bf01e3d"></a>

### [`00c041cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c041cc.md) → [`00c07b08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07b08.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE6sentryD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f740.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5e420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e420.md)
- 新版 呼出元 1件 [`00c63060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63060.md) · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c61d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c04208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c041cc.md#insn-00c04208) · [`00c0422c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c041cc.md#insn-00c0422c) · [`00c04250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c041cc.md#insn-00c04250)
- 新版 [`00c07b44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07b08.md#insn-00c07b44) · [`00c07b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07b08.md#insn-00c07b68) · [`00c07b8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07b08.md#insn-00c07b8c)

~~~diff
- 00c04208 ["INT_ADD", "register:40f0:8", ["const:c04208:8", "const:4:8"]]
- 00c04208 ["CALL", null, ["callee:00c61d40:8"]]
+ 00c07b44 ["INT_ADD", "register:40f0:8", ["const:c07b44:8", "const:4:8"]]
+ 00c07b44 ["CALL", null, ["callee:00c61d40:8"]]
- 00c04208 bytes 86680194
+ 00c07b44 bytes 7f680194
- 00c0422c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0422c ["INT_ADD", "register:40f0:8", ["const:c0422c:8", "const:4:8"]]
- 00c0422c ["CALLIND", null, ["register:0:8"]]
+ 00c07b68 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c07b68 ["INT_ADD", "register:40f0:8", ["const:c07b68:8", "const:4:8"]]
+ 00c07b68 ["CALLIND", null, ["register:0:8"]]
- 00c0422c bytes 00013fd6
+ 00c07b68 bytes 00013fd6
- 00c04250 ["INT_ADD", "register:40f0:8", ["const:c04250:8", "const:4:8"]]
- 00c04250 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c07b8c ["INT_ADD", "register:40f0:8", ["const:c07b8c:8", "const:4:8"]]
+ 00c07b8c ["CALL", null, ["callee:00c5cef0:8"]]
- 00c04250 bytes e0540194
+ 00c07b8c bytes d9540194
~~~


<a id="compare-ffb253762af9a520df4e0197b2c9f48c"></a>

### [`00c04280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04280.md) → [`00c07bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07bbc.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEPFRNS_9basic_iosIwS2_EES6_E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c042a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04280.md#insn-00c042a0)
- 新版 [`00c07bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07bbc.md#insn-00c07bdc)

~~~diff
- 00c042a0 ["COPY", "register:0:8", ["register:4008:8"]]
- 00c042a0 ["INT_ADD", "register:40f0:8", ["const:c042a0:8", "const:4:8"]]
- 00c042a0 ["CALLIND", null, ["register:0:8"]]
+ 00c07bdc ["COPY", "register:0:8", ["register:4008:8"]]
+ 00c07bdc ["INT_ADD", "register:40f0:8", ["const:c07bdc:8", "const:4:8"]]
+ 00c07bdc ["CALLIND", null, ["register:0:8"]]
- 00c042a0 bytes 20003fd6
+ 00c07bdc bytes 20003fd6
~~~


<a id="compare-4ed579c3e755a0615258d9d5697cb5c3"></a>

### [`00c042b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c042b8.md) → [`00c07bf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07bf4.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEPFRNS_8ios_baseES5_E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c042d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c042b8.md#insn-00c042d8)
- 新版 [`00c07c14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07bf4.md#insn-00c07c14)

~~~diff
- 00c042d8 ["COPY", "register:0:8", ["register:4008:8"]]
- 00c042d8 ["INT_ADD", "register:40f0:8", ["const:c042d8:8", "const:4:8"]]
- 00c042d8 ["CALLIND", null, ["register:0:8"]]
+ 00c07c14 ["COPY", "register:0:8", ["register:4008:8"]]
+ 00c07c14 ["INT_ADD", "register:40f0:8", ["const:c07c14:8", "const:4:8"]]
+ 00c07c14 ["CALLIND", null, ["register:0:8"]]
- 00c042d8 bytes 20003fd6
+ 00c07c14 bytes 20003fd6
~~~


<a id="compare-605b74735aff3075366f5ef4db59c857"></a>

### [`00c057a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c057a0.md) → [`00c090dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c090dc.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEPNS_15basic_streambufIwS2_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md) [`00c5f740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f740.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md) [`00c63060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63060.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c057c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c057a0.md#insn-00c057c8) · [`00c0581c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c057a0.md#insn-00c0581c) · [`00c05848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c057a0.md#insn-00c05848)
- 新版 [`00c09104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c090dc.md#insn-00c09104) · [`00c09158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c090dc.md#insn-00c09158) · [`00c09184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c090dc.md#insn-00c09184)

~~~diff
- 00c057c8 ["INT_ADD", "register:40f0:8", ["const:c057c8:8", "const:4:8"]]
- 00c057c8 ["CALL", null, ["callee:00c63050:8"]]
+ 00c09104 ["INT_ADD", "register:40f0:8", ["const:c09104:8", "const:4:8"]]
+ 00c09104 ["CALL", null, ["callee:00c63050:8"]]
- 00c057c8 bytes da670194
+ 00c09104 bytes d3670194
- 00c0581c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0581c ["INT_ADD", "register:40f0:8", ["const:c0581c:8", "const:4:8"]]
- 00c0581c ["CALLIND", null, ["register:0:8"]]
+ 00c09158 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c09158 ["INT_ADD", "register:40f0:8", ["const:c09158:8", "const:4:8"]]
+ 00c09158 ["CALLIND", null, ["register:0:8"]]
- 00c0581c bytes 00013fd6
+ 00c09158 bytes 00013fd6
- 00c05848 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c05848 ["INT_ADD", "register:40f0:8", ["const:c05848:8", "const:4:8"]]
- 00c05848 ["CALLIND", null, ["register:0:8"]]
+ 00c09184 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c09184 ["INT_ADD", "register:40f0:8", ["const:c09184:8", "const:4:8"]]
+ 00c09184 ["CALLIND", null, ["register:0:8"]]
- 00c05848 bytes 00013fd6
+ 00c09184 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-37c937fef2533b9669e72f5c3fde1903"></a>

### [`00c0596c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c0596c.md) → [`00c092a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c092a8.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE3putEw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md) [`00c5f740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f740.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md) [`00c63060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63060.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c05990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c0596c.md#insn-00c05990) · [`00c059dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c0596c.md#insn-00c059dc) · [`00c05a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c0596c.md#insn-00c05a00)
- 新版 [`00c092cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c092a8.md#insn-00c092cc) · [`00c09318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c092a8.md#insn-00c09318) · [`00c0933c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c092a8.md#insn-00c0933c)

~~~diff
- 00c05990 ["INT_ADD", "register:40f0:8", ["const:c05990:8", "const:4:8"]]
- 00c05990 ["CALL", null, ["callee:00c63050:8"]]
+ 00c092cc ["INT_ADD", "register:40f0:8", ["const:c092cc:8", "const:4:8"]]
+ 00c092cc ["CALL", null, ["callee:00c63050:8"]]
- 00c05990 bytes 68670194
+ 00c092cc bytes 61670194
- 00c059dc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c059dc ["INT_ADD", "register:40f0:8", ["const:c059dc:8", "const:4:8"]]
- 00c059dc ["CALLIND", null, ["register:0:8"]]
+ 00c09318 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c09318 ["INT_ADD", "register:40f0:8", ["const:c09318:8", "const:4:8"]]
+ 00c09318 ["CALLIND", null, ["register:0:8"]]
- 00c059dc bytes 00013fd6
+ 00c09318 bytes 00013fd6
- 00c05a00 ["INT_ADD", "register:40f0:8", ["const:c05a00:8", "const:4:8"]]
- 00c05a00 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c0933c ["INT_ADD", "register:40f0:8", ["const:c0933c:8", "const:4:8"]]
+ 00c0933c ["CALL", null, ["callee:00c5cef0:8"]]
- 00c05a00 bytes f44e0194
+ 00c0933c bytes ed4e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8fb2bfb90afdff3b677ec5d75f1bf407"></a>

### [`00c05a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05a6c.md) → [`00c093a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c093a8.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE5writeEPKwl

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md) [`00c5f740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f740.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md) [`00c63060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63060.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c05a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05a6c.md#insn-00c05a98) · [`00c05ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05a6c.md#insn-00c05ac8) · [`00c05ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05a6c.md#insn-00c05ae8)
- 新版 [`00c093d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c093a8.md#insn-00c093d4) · [`00c09404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c093a8.md#insn-00c09404) · [`00c09424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c093a8.md#insn-00c09424)

~~~diff
- 00c05a98 ["INT_ADD", "register:40f0:8", ["const:c05a98:8", "const:4:8"]]
- 00c05a98 ["CALL", null, ["callee:00c63050:8"]]
+ 00c093d4 ["INT_ADD", "register:40f0:8", ["const:c093d4:8", "const:4:8"]]
+ 00c093d4 ["CALL", null, ["callee:00c63050:8"]]
- 00c05a98 bytes 26670194
+ 00c093d4 bytes 1f670194
- 00c05ac8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c05ac8 ["INT_ADD", "register:40f0:8", ["const:c05ac8:8", "const:4:8"]]
- 00c05ac8 ["CALLIND", null, ["register:0:8"]]
+ 00c09404 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c09404 ["INT_ADD", "register:40f0:8", ["const:c09404:8", "const:4:8"]]
+ 00c09404 ["CALLIND", null, ["register:0:8"]]
- 00c05ac8 bytes 00013fd6
+ 00c09404 bytes 00013fd6
- 00c05ae8 ["INT_ADD", "register:40f0:8", ["const:c05ae8:8", "const:4:8"]]
- 00c05ae8 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c09424 ["INT_ADD", "register:40f0:8", ["const:c09424:8", "const:4:8"]]
+ 00c09424 ["CALL", null, ["callee:00c5cef0:8"]]
- 00c05ae8 bytes ba4e0194
+ 00c09424 bytes b34e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e099afcfa35be0aad1733ad6d405b60"></a>

### [`00c05b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05b58.md) → [`00c09494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09494.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE5tellpEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c05ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05b58.md#insn-00c05ba8)
- 新版 [`00c094e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09494.md#insn-00c094e4)

~~~diff
- 00c05ba8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c05ba8 ["INT_ADD", "register:40f0:8", ["const:c05ba8:8", "const:4:8"]]
- 00c05ba8 ["CALLIND", null, ["register:0:8"]]
+ 00c094e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c094e4 ["INT_ADD", "register:40f0:8", ["const:c094e4:8", "const:4:8"]]
+ 00c094e4 ["CALLIND", null, ["register:0:8"]]
- 00c05ba8 bytes 00013fd6
+ 00c094e4 bytes 00013fd6
~~~


<a id="compare-71361e87efd938712d02de38dbbf0992"></a>

### [`00c05bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05bb8.md) → [`00c094f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c094f4.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE5seekpENS_4fposI9mbstate_tEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md) [`00c5f740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f740.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md) [`00c63060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63060.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c05be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05bb8.md#insn-00c05be4) · [`00c05c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05bb8.md#insn-00c05c1c) · [`00c05c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05bb8.md#insn-00c05c3c)
- 新版 [`00c09520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c094f4.md#insn-00c09520) · [`00c09558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c094f4.md#insn-00c09558) · [`00c09578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c094f4.md#insn-00c09578)

~~~diff
- 00c05be4 ["INT_ADD", "register:40f0:8", ["const:c05be4:8", "const:4:8"]]
- 00c05be4 ["CALL", null, ["callee:00c63050:8"]]
+ 00c09520 ["INT_ADD", "register:40f0:8", ["const:c09520:8", "const:4:8"]]
+ 00c09520 ["CALL", null, ["callee:00c63050:8"]]
- 00c05be4 bytes d3660194
+ 00c09520 bytes cc660194
- 00c05c1c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c05c1c ["INT_ADD", "register:40f0:8", ["const:c05c1c:8", "const:4:8"]]
- 00c05c1c ["CALLIND", null, ["register:0:8"]]
+ 00c09558 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c09558 ["INT_ADD", "register:40f0:8", ["const:c09558:8", "const:4:8"]]
+ 00c09558 ["CALLIND", null, ["register:0:8"]]
- 00c05c1c bytes 00013fd6
+ 00c09558 bytes 00013fd6
- 00c05c3c ["INT_ADD", "register:40f0:8", ["const:c05c3c:8", "const:4:8"]]
- 00c05c3c ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c09578 ["INT_ADD", "register:40f0:8", ["const:c09578:8", "const:4:8"]]
+ 00c09578 ["CALL", null, ["callee:00c5cef0:8"]]
- 00c05c3c bytes 654e0194
+ 00c09578 bytes 5e4e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0e99e04e4e1074aac7b56b3b4f4de1fb"></a>

### [`00c05c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05c7c.md) → [`00c095b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c095b8.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE5seekpExNS_8ios_base7seekdirE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md) [`00c5f740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f740.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md) [`00c63060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63060.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c05ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05c7c.md#insn-00c05ca8) · [`00c05ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05c7c.md#insn-00c05ce0) · [`00c05d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05c7c.md#insn-00c05d00)
- 新版 [`00c095e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c095b8.md#insn-00c095e4) · [`00c0961c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c095b8.md#insn-00c0961c) · [`00c0963c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c095b8.md#insn-00c0963c)

~~~diff
- 00c05ca8 ["INT_ADD", "register:40f0:8", ["const:c05ca8:8", "const:4:8"]]
- 00c05ca8 ["CALL", null, ["callee:00c63050:8"]]
+ 00c095e4 ["INT_ADD", "register:40f0:8", ["const:c095e4:8", "const:4:8"]]
+ 00c095e4 ["CALL", null, ["callee:00c63050:8"]]
- 00c05ca8 bytes a2660194
+ 00c095e4 bytes 9b660194
- 00c05ce0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c05ce0 ["INT_ADD", "register:40f0:8", ["const:c05ce0:8", "const:4:8"]]
- 00c05ce0 ["CALLIND", null, ["register:0:8"]]
+ 00c0961c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0961c ["INT_ADD", "register:40f0:8", ["const:c0961c:8", "const:4:8"]]
+ 00c0961c ["CALLIND", null, ["register:0:8"]]
- 00c05ce0 bytes 00013fd6
+ 00c0961c bytes 00013fd6
- 00c05d00 ["INT_ADD", "register:40f0:8", ["const:c05d00:8", "const:4:8"]]
- 00c05d00 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c0963c ["INT_ADD", "register:40f0:8", ["const:c0963c:8", "const:4:8"]]
+ 00c0963c ["CALL", null, ["callee:00c5cef0:8"]]
- 00c05d00 bytes 344e0194
+ 00c0963c bytes 2d4e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b04161d1ba905a9e7cb39a708088f94"></a>

### [`00c0663c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c0663c.md) → [`00c09f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09f78.md) _ZNSt6__ndk119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEaSEOS5_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md) [`00c5f7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c62f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f70.md) [`00c630c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c630c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c06680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c0663c.md#insn-00c06680) · [`00c066ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c0663c.md#insn-00c066ac)
- 新版 [`00c09fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09f78.md#insn-00c09fbc) · [`00c09fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09f78.md#insn-00c09fe8)

~~~diff
- 00c06680 ["INT_ADD", "register:40f0:8", ["const:c06680:8", "const:4:8"]]
- 00c06680 ["CALL", null, ["callee:00c62f70:8"]]
+ 00c09fbc ["INT_ADD", "register:40f0:8", ["const:c09fbc:8", "const:4:8"]]
+ 00c09fbc ["CALL", null, ["callee:00c62f70:8"]]
- 00c06680 bytes f4630194
+ 00c09fbc bytes ed630194
- 00c066ac ["INT_ADD", "register:40f0:8", ["const:c066ac:8", "const:4:8"]]
- 00c066ac ["CALL", null, ["callee:00c630c0:8"]]
+ 00c09fe8 ["INT_ADD", "register:40f0:8", ["const:c09fe8:8", "const:4:8"]]
+ 00c09fe8 ["CALL", null, ["callee:00c630c0:8"]]
- 00c066ac bytes 3d640194
+ 00c09fe8 bytes 36640194
~~~


<a id="compare-cd135b8165e74b95241aa01b90614d56"></a>

### [`00c066c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c066c8.md) → [`00c0a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a004.md) _ZNSt6__ndk114basic_ifstreamIcNS_11char_traitsIcEEE4openEPKcj

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c070e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c070e0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md) [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md) [`00c5b3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3c0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c0aa1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aa1c.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ec50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec50.md) [`00c5ecb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecb0.md) [`00c5ece0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ece0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c06720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c066c8.md#insn-00c06720) · [`00c06730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c066c8.md#insn-00c06730) · [`00c0674c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c066c8.md#insn-00c0674c)
- 新版 [`00c0a05c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a004.md#insn-00c0a05c) · [`00c0a06c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a004.md#insn-00c0a06c) · [`00c0a088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a004.md#insn-00c0a088)

~~~diff
- 00c06720 ["INT_ADD", "register:40f0:8", ["const:c06720:8", "const:4:8"]]
- 00c06720 ["CALL", null, ["callee:00c0aa1c:8"]]
+ 00c0a05c ["INT_ADD", "register:40f0:8", ["const:c0a05c:8", "const:4:8"]]
+ 00c0a05c ["CALL", null, ["callee:00c0aa1c:8"]]
- 00c06720 bytes 70020094
+ 00c0a05c bytes 70020094
- 00c06730 ["INT_ADD", "register:40f0:8", ["const:c06730:8", "const:4:8"]]
- 00c06730 ["CALL", null, ["callee:00c5ece0:8"]]
+ 00c0a06c ["INT_ADD", "register:40f0:8", ["const:c0a06c:8", "const:4:8"]]
+ 00c0a06c ["CALL", null, ["callee:00c5ece0:8"]]
- 00c06730 bytes 24530194
+ 00c0a06c bytes 1d530194
- 00c0674c ["INT_ADD", "register:40f0:8", ["const:c0674c:8", "const:4:8"]]
- 00c0674c ["CALL", null, ["callee:00c5ecb0:8"]]
+ 00c0a088 ["INT_ADD", "register:40f0:8", ["const:c0a088:8", "const:4:8"]]
+ 00c0a088 ["CALL", null, ["callee:00c5ecb0:8"]]
- 00c0674c bytes 11530194
+ 00c0a088 bytes 0a530194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-959c9dcfcd418e78e9b69373b17cdc58"></a>

### [`00c06778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06778.md) → [`00c0a0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a0b4.md) _ZNSt6__ndk114basic_ifstreamIcNS_11char_traitsIcEEE4openERKNS_12basic_stringIcS2_NS_9allocatorIcEEEEj

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c070e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c070e0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md) [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md) [`00c5b3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3c0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c0aa1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aa1c.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ec50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec50.md) [`00c5ecb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecb0.md) [`00c5ece0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ece0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c067dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06778.md#insn-00c067dc) · [`00c067ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06778.md#insn-00c067ec) · [`00c06808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06778.md#insn-00c06808)
- 新版 [`00c0a118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a0b4.md#insn-00c0a118) · [`00c0a128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a0b4.md#insn-00c0a128) · [`00c0a144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a0b4.md#insn-00c0a144)

~~~diff
- 00c067dc ["INT_ADD", "register:40f0:8", ["const:c067dc:8", "const:4:8"]]
- 00c067dc ["CALL", null, ["callee:00c0aa1c:8"]]
+ 00c0a118 ["INT_ADD", "register:40f0:8", ["const:c0a118:8", "const:4:8"]]
+ 00c0a118 ["CALL", null, ["callee:00c0aa1c:8"]]
- 00c067dc bytes 41020094
+ 00c0a118 bytes 41020094
- 00c067ec ["INT_ADD", "register:40f0:8", ["const:c067ec:8", "const:4:8"]]
- 00c067ec ["CALL", null, ["callee:00c5ece0:8"]]
+ 00c0a128 ["INT_ADD", "register:40f0:8", ["const:c0a128:8", "const:4:8"]]
+ 00c0a128 ["CALL", null, ["callee:00c5ece0:8"]]
- 00c067ec bytes f5520194
+ 00c0a128 bytes ee520194
- 00c06808 ["INT_ADD", "register:40f0:8", ["const:c06808:8", "const:4:8"]]
- 00c06808 ["CALL", null, ["callee:00c5ecb0:8"]]
+ 00c0a144 ["INT_ADD", "register:40f0:8", ["const:c0a144:8", "const:4:8"]]
+ 00c0a144 ["CALL", null, ["callee:00c5ecb0:8"]]
- 00c06808 bytes e2520194
+ 00c0a144 bytes db520194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0986cc70e9f4d351808d0419cf212cfd"></a>

### [`00c06834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06834.md) → [`00c0a170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a170.md) _ZNSt6__ndk114basic_ofstreamIcNS_11char_traitsIcEEE4openEPKcj

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c070e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c070e0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md) [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md) [`00c5b3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3c0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c0aa1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aa1c.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ec50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec50.md) [`00c5ecb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecb0.md) [`00c5ece0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ece0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0688c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06834.md#insn-00c0688c) · [`00c0689c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06834.md#insn-00c0689c) · [`00c068b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06834.md#insn-00c068b8)
- 新版 [`00c0a1c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a170.md#insn-00c0a1c8) · [`00c0a1d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a170.md#insn-00c0a1d8) · [`00c0a1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a170.md#insn-00c0a1f4)

~~~diff
- 00c0688c ["INT_ADD", "register:40f0:8", ["const:c0688c:8", "const:4:8"]]
- 00c0688c ["CALL", null, ["callee:00c0aa1c:8"]]
+ 00c0a1c8 ["INT_ADD", "register:40f0:8", ["const:c0a1c8:8", "const:4:8"]]
+ 00c0a1c8 ["CALL", null, ["callee:00c0aa1c:8"]]
- 00c0688c bytes 15020094
+ 00c0a1c8 bytes 15020094
- 00c0689c ["INT_ADD", "register:40f0:8", ["const:c0689c:8", "const:4:8"]]
- 00c0689c ["CALL", null, ["callee:00c5ece0:8"]]
+ 00c0a1d8 ["INT_ADD", "register:40f0:8", ["const:c0a1d8:8", "const:4:8"]]
+ 00c0a1d8 ["CALL", null, ["callee:00c5ece0:8"]]
- 00c0689c bytes c9520194
+ 00c0a1d8 bytes c2520194
- 00c068b8 ["INT_ADD", "register:40f0:8", ["const:c068b8:8", "const:4:8"]]
- 00c068b8 ["CALL", null, ["callee:00c5ecb0:8"]]
+ 00c0a1f4 ["INT_ADD", "register:40f0:8", ["const:c0a1f4:8", "const:4:8"]]
+ 00c0a1f4 ["CALL", null, ["callee:00c5ecb0:8"]]
- 00c068b8 bytes b6520194
+ 00c0a1f4 bytes af520194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b6244e8b5da70f971d3dd0de1a2390d"></a>

### [`00c068e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c068e4.md) → [`00c0a220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a220.md) _ZNSt6__ndk114basic_ofstreamIcNS_11char_traitsIcEEE4openERKNS_12basic_stringIcS2_NS_9allocatorIcEEEEj

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c070e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c070e0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md) [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md) [`00c5b3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3c0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c0aa1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aa1c.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ec50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec50.md) [`00c5ecb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecb0.md) [`00c5ece0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ece0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c06948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c068e4.md#insn-00c06948) · [`00c06958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c068e4.md#insn-00c06958) · [`00c06974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c068e4.md#insn-00c06974)
- 新版 [`00c0a284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a220.md#insn-00c0a284) · [`00c0a294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a220.md#insn-00c0a294) · [`00c0a2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a220.md#insn-00c0a2b0)

~~~diff
- 00c06948 ["INT_ADD", "register:40f0:8", ["const:c06948:8", "const:4:8"]]
- 00c06948 ["CALL", null, ["callee:00c0aa1c:8"]]
+ 00c0a284 ["INT_ADD", "register:40f0:8", ["const:c0a284:8", "const:4:8"]]
+ 00c0a284 ["CALL", null, ["callee:00c0aa1c:8"]]
- 00c06948 bytes e6010094
+ 00c0a284 bytes e6010094
- 00c06958 ["INT_ADD", "register:40f0:8", ["const:c06958:8", "const:4:8"]]
- 00c06958 ["CALL", null, ["callee:00c5ece0:8"]]
+ 00c0a294 ["INT_ADD", "register:40f0:8", ["const:c0a294:8", "const:4:8"]]
+ 00c0a294 ["CALL", null, ["callee:00c5ece0:8"]]
- 00c06958 bytes 9a520194
+ 00c0a294 bytes 93520194
- 00c06974 ["INT_ADD", "register:40f0:8", ["const:c06974:8", "const:4:8"]]
- 00c06974 ["CALL", null, ["callee:00c5ecb0:8"]]
+ 00c0a2b0 ["INT_ADD", "register:40f0:8", ["const:c0a2b0:8", "const:4:8"]]
+ 00c0a2b0 ["CALL", null, ["callee:00c5ecb0:8"]]
- 00c06974 bytes 87520194
+ 00c0a2b0 bytes 80520194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80cd0a76a7909b33e25c54c429f857e3"></a>

### [`00c06d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06d2c.md) → [`00c0a668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a668.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE5closeEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ec50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c06d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06d2c.md#insn-00c06d54) · [`00c06d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06d2c.md#insn-00c06d60) · [`00c06d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06d2c.md#insn-00c06d88)
- 新版 [`00c0a690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a668.md#insn-00c0a690) · [`00c0a69c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a668.md#insn-00c0a69c) · [`00c0a6c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a668.md#insn-00c0a6c4)

~~~diff
- 00c06d54 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c06d54 ["INT_ADD", "register:40f0:8", ["const:c06d54:8", "const:4:8"]]
- 00c06d54 ["CALLIND", null, ["register:0:8"]]
+ 00c0a690 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0a690 ["INT_ADD", "register:40f0:8", ["const:c0a690:8", "const:4:8"]]
+ 00c0a690 ["CALLIND", null, ["register:0:8"]]
- 00c06d54 bytes 00013fd6
+ 00c0a690 bytes 00013fd6
- 00c06d60 ["INT_ADD", "register:40f0:8", ["const:c06d60:8", "const:4:8"]]
- 00c06d60 ["CALL", null, ["callee:00c5ec50:8"]]
+ 00c0a69c ["INT_ADD", "register:40f0:8", ["const:c0a69c:8", "const:4:8"]]
+ 00c0a69c ["CALL", null, ["callee:00c5ec50:8"]]
- 00c06d60 bytes 74510194
+ 00c0a69c bytes 6d510194
- 00c06d88 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c06d88 ["INT_ADD", "register:40f0:8", ["const:c06d88:8", "const:4:8"]]
- 00c06d88 ["CALLIND", null, ["register:0:8"]]
+ 00c0a6c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0a6c4 ["INT_ADD", "register:40f0:8", ["const:c0a6c4:8", "const:4:8"]]
+ 00c0a6c4 ["CALLIND", null, ["register:0:8"]]
- 00c06d88 bytes 00013fd6
+ 00c0a6c4 bytes 00013fd6
~~~


<a id="compare-fc053b46cb19afd5b2a4c0f2a5bf3b7e"></a>

### [`00c06db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06db8.md) → [`00c0a6f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a6f4.md) FUN_00c0a6f4

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5a250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a250.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5db70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5db70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c06dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06db8.md#insn-00c06dcc)
- 新版 [`00c0a708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a6f4.md#insn-00c0a708)

~~~diff
- 00c06dcc ["INT_ADD", "register:40f0:8", ["const:c06dcc:8", "const:4:8"]]
- 00c06dcc ["CALL", null, ["callee:00c5db70:8"]]
+ 00c0a708 ["INT_ADD", "register:40f0:8", ["const:c0a708:8", "const:4:8"]]
+ 00c0a708 ["CALL", null, ["callee:00c5db70:8"]]
- 00c06dcc bytes 214d0194
+ 00c0a708 bytes 1a4d0194
~~~


<a id="compare-ef33d48b74f02f6f11fd8f4dfb218c54"></a>

### [`00c06de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06de4.md) → [`00c0a720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a720.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE4swapERS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md) [`00c62f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c06e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06de4.md#insn-00c06e08) · [`00c06e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06de4.md#insn-00c06e14) · [`00c06e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06de4.md#insn-00c06e20)
- 新版 [`00c0a744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a720.md#insn-00c0a744) · [`00c0a750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a720.md#insn-00c0a750) · [`00c0a75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a720.md#insn-00c0a75c)

~~~diff
- 00c06e08 ["INT_ADD", "register:40f0:8", ["const:c06e08:8", "const:4:8"]]
- 00c06e08 ["CALL", null, ["callee:00c5f420:8"]]
+ 00c0a744 ["INT_ADD", "register:40f0:8", ["const:c0a744:8", "const:4:8"]]
+ 00c0a744 ["CALL", null, ["callee:00c5f420:8"]]
- 00c06e08 bytes 3e530194
+ 00c0a744 bytes 37530194
- 00c06e14 ["INT_ADD", "register:40f0:8", ["const:c06e14:8", "const:4:8"]]
- 00c06e14 ["CALL", null, ["callee:00c62f30:8"]]
+ 00c0a750 ["INT_ADD", "register:40f0:8", ["const:c0a750:8", "const:4:8"]]
+ 00c0a750 ["CALL", null, ["callee:00c62f30:8"]]
- 00c06e14 bytes ff610194
+ 00c0a750 bytes f8610194
- 00c06e20 ["INT_ADD", "register:40f0:8", ["const:c06e20:8", "const:4:8"]]
- 00c06e20 ["CALL", null, ["callee:00c62f30:8"]]
+ 00c0a75c ["INT_ADD", "register:40f0:8", ["const:c0a75c:8", "const:4:8"]]
+ 00c0a75c ["CALL", null, ["callee:00c62f30:8"]]
- 00c06e20 bytes fc610194
+ 00c0a75c bytes f5610194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a03f7252126469126040f1c5e2c60b38"></a>

### [`00c07b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07b24.md) → [`00c0b460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b460.md) FUN_00c0b460

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c592d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592d0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbf0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c07b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07b24.md#insn-00c07b38)
- 新版 [`00c0b474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b460.md#insn-00c0b474)

~~~diff
- 00c07b38 ["INT_ADD", "register:40f0:8", ["const:c07b38:8", "const:4:8"]]
- 00c07b38 ["CALL", null, ["callee:00c5cbf0:8"]]
+ 00c0b474 ["INT_ADD", "register:40f0:8", ["const:c0b474:8", "const:4:8"]]
+ 00c0b474 ["CALL", null, ["callee:00c5cbf0:8"]]
- 00c07b38 bytes e6450194
+ 00c0b474 bytes df450194
~~~


<a id="compare-577479d4719a58000bfbb579a18c5af0"></a>

### [`00c07be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07be8.md) → [`00c0b524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b524.md) FUN_00c0b524

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c630f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c630f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c07c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07be8.md#insn-00c07c28) · [`00c07c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07be8.md#insn-00c07c88) · [`00c07cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07be8.md#insn-00c07cd4)
- 新版 [`00c0b564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b524.md#insn-00c0b564) · [`00c0b5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b524.md#insn-00c0b5c4) · [`00c0b610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b524.md#insn-00c0b610)

~~~diff
- 00c07c28 ["INT_ADD", "register:40f0:8", ["const:c07c28:8", "const:4:8"]]
- 00c07c28 ["CALL", null, ["callee:00c630f0:8"]]
+ 00c0b564 ["INT_ADD", "register:40f0:8", ["const:c0b564:8", "const:4:8"]]
+ 00c0b564 ["CALL", null, ["callee:00c630f0:8"]]
- 00c07c28 bytes ea5e0194
+ 00c0b564 bytes e35e0194
- 00c07c88 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c07c88 ["INT_ADD", "register:40f0:8", ["const:c07c88:8", "const:4:8"]]
- 00c07c88 ["CALLIND", null, ["register:0:8"]]
+ 00c0b5c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0b5c4 ["INT_ADD", "register:40f0:8", ["const:c0b5c4:8", "const:4:8"]]
+ 00c0b5c4 ["CALLIND", null, ["register:0:8"]]
- 00c07c88 bytes 00013fd6
+ 00c0b5c4 bytes 00013fd6
- 00c07cd4 ["INT_ADD", "register:40f0:8", ["const:c07cd4:8", "const:4:8"]]
- 00c07cd4 ["CALL", null, ["callee:00c630f0:8"]]
+ 00c0b610 ["INT_ADD", "register:40f0:8", ["const:c0b610:8", "const:4:8"]]
+ 00c0b610 ["CALL", null, ["callee:00c630f0:8"]]
- 00c07cd4 bytes bf5e0194
+ 00c0b610 bytes b85e0194
~~~


<a id="compare-018e4c7f2232774c01873631c5451d53"></a>

### [`00c07d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07d10.md) → [`00c0b64c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b64c.md) FUN_00c0b64c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c07bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07bd0.md) [`00c07bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07bdc.md) · 呼出先 2件 [`00c5f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7d0.md) [`00c5f7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7e0.md)
- 新版 呼出元 2件 [`00c0b50c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b50c.md) [`00c0b518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b518.md) · 呼出先 2件 [`00c630f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c630f0.md) [`00c63100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63100.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c07d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07d10.md#insn-00c07d60) · [`00c07d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07d10.md#insn-00c07d94) · [`00c07de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07d10.md#insn-00c07de0)
- 新版 [`00c0b69c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b64c.md#insn-00c0b69c) · [`00c0b6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b64c.md#insn-00c0b6d0) · [`00c0b71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b64c.md#insn-00c0b71c)

~~~diff
- 00c07d60 ["INT_ADD", "register:40f0:8", ["const:c07d60:8", "const:4:8"]]
- 00c07d60 ["CALL", null, ["callee:00c63100:8"]]
+ 00c0b69c ["INT_ADD", "register:40f0:8", ["const:c0b69c:8", "const:4:8"]]
+ 00c0b69c ["CALL", null, ["callee:00c63100:8"]]
- 00c07d60 bytes a05e0194
+ 00c0b69c bytes 995e0194
- 00c07d94 ["INT_ADD", "register:40f0:8", ["const:c07d94:8", "const:4:8"]]
- 00c07d94 ["CALL", null, ["callee:00c63100:8"]]
+ 00c0b6d0 ["INT_ADD", "register:40f0:8", ["const:c0b6d0:8", "const:4:8"]]
+ 00c0b6d0 ["CALL", null, ["callee:00c63100:8"]]
- 00c07d94 bytes 935e0194
+ 00c0b6d0 bytes 8c5e0194
- 00c07de0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c07de0 ["INT_ADD", "register:40f0:8", ["const:c07de0:8", "const:4:8"]]
- 00c07de0 ["CALLIND", null, ["register:0:8"]]
+ 00c0b71c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0b71c ["INT_ADD", "register:40f0:8", ["const:c0b71c:8", "const:4:8"]]
+ 00c0b71c ["CALLIND", null, ["register:0:8"]]
- 00c07de0 bytes 00013fd6
+ 00c0b71c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77ab4e27578e24555b286d526bc7907f"></a>

### [`00c07eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07eb8.md) → [`00c0b7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b7f4.md) FUN_00c0b7f4

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c592d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592d0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbf0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c07ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07eb8.md#insn-00c07ecc)
- 新版 [`00c0b808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b7f4.md#insn-00c0b808)

~~~diff
- 00c07ecc ["INT_ADD", "register:40f0:8", ["const:c07ecc:8", "const:4:8"]]
- 00c07ecc ["CALL", null, ["callee:00c5cbf0:8"]]
+ 00c0b808 ["INT_ADD", "register:40f0:8", ["const:c0b808:8", "const:4:8"]]
+ 00c0b808 ["CALL", null, ["callee:00c5cbf0:8"]]
- 00c07ecc bytes 01450194
+ 00c0b808 bytes fa440194
~~~


<a id="compare-e0f54cab853f7fab39b606cea2077cc5"></a>

### [`00c07f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07f40.md) → [`00c0b87c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b87c.md) FUN_00c0b87c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ee00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee00.md) [`00c5ee70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c07f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07f40.md#insn-00c07f78) · [`00c07f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07f40.md#insn-00c07f98) · [`00c07fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07f40.md#insn-00c07fc0)
- 新版 [`00c0b8b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b87c.md#insn-00c0b8b4) · [`00c0b8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b87c.md#insn-00c0b8d4) · [`00c0b8fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b87c.md#insn-00c0b8fc)

~~~diff
- 00c07f78 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c07f78 ["INT_ADD", "register:40f0:8", ["const:c07f78:8", "const:4:8"]]
- 00c07f78 ["CALLIND", null, ["register:0:8"]]
+ 00c0b8b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0b8b4 ["INT_ADD", "register:40f0:8", ["const:c0b8b4:8", "const:4:8"]]
+ 00c0b8b4 ["CALLIND", null, ["register:0:8"]]
- 00c07f78 bytes 00013fd6
+ 00c0b8b4 bytes 00013fd6
- 00c07f98 ["INT_ADD", "register:40f0:8", ["const:c07f98:8", "const:4:8"]]
- 00c07f98 ["CALL", null, ["callee:00c5ee70:8"]]
+ 00c0b8d4 ["INT_ADD", "register:40f0:8", ["const:c0b8d4:8", "const:4:8"]]
+ 00c0b8d4 ["CALL", null, ["callee:00c5ee70:8"]]
- 00c07f98 bytes 6e4d0194
+ 00c0b8d4 bytes 674d0194
- 00c07fc0 ["INT_ADD", "register:40f0:8", ["const:c07fc0:8", "const:4:8"]]
- 00c07fc0 ["CALL", null, ["callee:00c5ee00:8"]]
+ 00c0b8fc ["INT_ADD", "register:40f0:8", ["const:c0b8fc:8", "const:4:8"]]
+ 00c0b8fc ["CALL", null, ["callee:00c5ee00:8"]]
- 00c07fc0 bytes 484d0194
+ 00c0b8fc bytes 414d0194
~~~


<a id="compare-8f03b8b25a5849c33b808fc09ff239b7"></a>

### [`00c07fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07fe4.md) → [`00c0b920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b920.md) FUN_00c0b920

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ee70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0804c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07fe4.md#insn-00c0804c)
- 新版 [`00c0b988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b920.md#insn-00c0b988)

~~~diff
- 00c0804c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0804c ["INT_ADD", "register:40f0:8", ["const:c0804c:8", "const:4:8"]]
- 00c0804c ["CALLIND", null, ["register:0:8"]]
+ 00c0b988 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0b988 ["INT_ADD", "register:40f0:8", ["const:c0b988:8", "const:4:8"]]
+ 00c0b988 ["CALLIND", null, ["register:0:8"]]
- 00c0804c bytes 00013fd6
+ 00c0b988 bytes 00013fd6
~~~


<a id="compare-c43622633ce7374e64754edc8f0deca3"></a>

### [`00c08088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08088.md) → [`00c0b9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b9c4.md) FUN_00c0b9c4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ee70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c080d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08088.md#insn-00c080d4) · [`00c08120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08088.md#insn-00c08120) · [`00c0815c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08088.md#insn-00c0815c)
- 新版 [`00c0ba10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b9c4.md#insn-00c0ba10) · [`00c0ba5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b9c4.md#insn-00c0ba5c) · [`00c0ba98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b9c4.md#insn-00c0ba98)

~~~diff
- 00c080d4 ["INT_ADD", "register:40f0:8", ["const:c080d4:8", "const:4:8"]]
- 00c080d4 ["CALL", null, ["callee:00c5ee70:8"]]
+ 00c0ba10 ["INT_ADD", "register:40f0:8", ["const:c0ba10:8", "const:4:8"]]
+ 00c0ba10 ["CALL", null, ["callee:00c5ee70:8"]]
- 00c080d4 bytes 1f4d0194
+ 00c0ba10 bytes 184d0194
- 00c08120 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c08120 ["INT_ADD", "register:40f0:8", ["const:c08120:8", "const:4:8"]]
- 00c08120 ["CALLIND", null, ["register:0:8"]]
+ 00c0ba5c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0ba5c ["INT_ADD", "register:40f0:8", ["const:c0ba5c:8", "const:4:8"]]
+ 00c0ba5c ["CALLIND", null, ["register:0:8"]]
- 00c08120 bytes 00013fd6
+ 00c0ba5c bytes 00013fd6
- 00c0815c ["INT_ADD", "register:40f0:8", ["const:c0815c:8", "const:4:8"]]
- 00c0815c ["CALL", null, ["callee:00c5ee70:8"]]
+ 00c0ba98 ["INT_ADD", "register:40f0:8", ["const:c0ba98:8", "const:4:8"]]
+ 00c0ba98 ["CALL", null, ["callee:00c5ee70:8"]]
- 00c0815c bytes fd4c0194
+ 00c0ba98 bytes f64c0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9180f57fb26d8dfefe9c12869d77bb39"></a>

### [`00c081b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c081b8.md) → [`00c0baf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0baf4.md) FUN_00c0baf4

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f6f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63010.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c081cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c081b8.md#insn-00c081cc)
- 新版 [`00c0bb08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0baf4.md#insn-00c0bb08)

~~~diff
- 00c081cc ["INT_ADD", "register:40f0:8", ["const:c081cc:8", "const:4:8"]]
- 00c081cc ["CALL", null, ["callee:00c63010:8"]]
+ 00c0bb08 ["INT_ADD", "register:40f0:8", ["const:c0bb08:8", "const:4:8"]]
+ 00c0bb08 ["CALL", null, ["callee:00c63010:8"]]
- 00c081cc bytes 495d0194
+ 00c0bb08 bytes 425d0194
~~~


<a id="compare-356a56d92bac8e8ca8aed209639f8281"></a>

### [`00c0827c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c0827c.md) → [`00c0bbb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bbb8.md) FUN_00c0bbb8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7d0.md) [`00c5f7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c630f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c630f0.md) [`00c63110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63110.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c082bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c0827c.md#insn-00c082bc) · [`00c0831c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c0827c.md#insn-00c0831c) · [`00c08368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c0827c.md#insn-00c08368)
- 新版 [`00c0bbf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bbb8.md#insn-00c0bbf8) · [`00c0bc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bbb8.md#insn-00c0bc58) · [`00c0bca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bbb8.md#insn-00c0bca4)

~~~diff
- 00c082bc ["INT_ADD", "register:40f0:8", ["const:c082bc:8", "const:4:8"]]
- 00c082bc ["CALL", null, ["callee:00c63110:8"]]
+ 00c0bbf8 ["INT_ADD", "register:40f0:8", ["const:c0bbf8:8", "const:4:8"]]
+ 00c0bbf8 ["CALL", null, ["callee:00c63110:8"]]
- 00c082bc bytes 4d5d0194
+ 00c0bbf8 bytes 465d0194
- 00c0831c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0831c ["INT_ADD", "register:40f0:8", ["const:c0831c:8", "const:4:8"]]
- 00c0831c ["CALLIND", null, ["register:0:8"]]
+ 00c0bc58 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0bc58 ["INT_ADD", "register:40f0:8", ["const:c0bc58:8", "const:4:8"]]
+ 00c0bc58 ["CALLIND", null, ["register:0:8"]]
- 00c0831c bytes 00013fd6
+ 00c0bc58 bytes 00013fd6
- 00c08368 ["INT_ADD", "register:40f0:8", ["const:c08368:8", "const:4:8"]]
- 00c08368 ["CALL", null, ["callee:00c630f0:8"]]
+ 00c0bca4 ["INT_ADD", "register:40f0:8", ["const:c0bca4:8", "const:4:8"]]
+ 00c0bca4 ["CALL", null, ["callee:00c630f0:8"]]
- 00c08368 bytes 1a5d0194
+ 00c0bca4 bytes 135d0194
~~~


<a id="compare-0bc89e2380a0b4f00bba1244257ce72f"></a>

### [`00c08544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08544.md) → [`00c0be80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0be80.md) FUN_00c0be80

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f6f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63010.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c08558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08544.md#insn-00c08558)
- 新版 [`00c0be94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0be80.md#insn-00c0be94)

~~~diff
- 00c08558 ["INT_ADD", "register:40f0:8", ["const:c08558:8", "const:4:8"]]
- 00c08558 ["CALL", null, ["callee:00c63010:8"]]
+ 00c0be94 ["INT_ADD", "register:40f0:8", ["const:c0be94:8", "const:4:8"]]
+ 00c0be94 ["CALL", null, ["callee:00c63010:8"]]
- 00c08558 bytes 665c0194
+ 00c0be94 bytes 5f5c0194
~~~


<a id="compare-dcf8bc2a288785b2fea805447f93adf4"></a>

### [`00c085cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c085cc.md) → [`00c0bf08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bf08.md) FUN_00c0bf08

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ee00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee00.md) [`00c5ee70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c08604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c085cc.md#insn-00c08604) · [`00c08624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c085cc.md#insn-00c08624) · [`00c0864c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c085cc.md#insn-00c0864c)
- 新版 [`00c0bf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bf08.md#insn-00c0bf40) · [`00c0bf60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bf08.md#insn-00c0bf60) · [`00c0bf88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bf08.md#insn-00c0bf88)

~~~diff
- 00c08604 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c08604 ["INT_ADD", "register:40f0:8", ["const:c08604:8", "const:4:8"]]
- 00c08604 ["CALLIND", null, ["register:0:8"]]
+ 00c0bf40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0bf40 ["INT_ADD", "register:40f0:8", ["const:c0bf40:8", "const:4:8"]]
+ 00c0bf40 ["CALLIND", null, ["register:0:8"]]
- 00c08604 bytes 00013fd6
+ 00c0bf40 bytes 00013fd6
- 00c08624 ["INT_ADD", "register:40f0:8", ["const:c08624:8", "const:4:8"]]
- 00c08624 ["CALL", null, ["callee:00c5ee70:8"]]
+ 00c0bf60 ["INT_ADD", "register:40f0:8", ["const:c0bf60:8", "const:4:8"]]
+ 00c0bf60 ["CALL", null, ["callee:00c5ee70:8"]]
- 00c08624 bytes cb4b0194
+ 00c0bf60 bytes c44b0194
- 00c0864c ["INT_ADD", "register:40f0:8", ["const:c0864c:8", "const:4:8"]]
- 00c0864c ["CALL", null, ["callee:00c5ee00:8"]]
+ 00c0bf88 ["INT_ADD", "register:40f0:8", ["const:c0bf88:8", "const:4:8"]]
+ 00c0bf88 ["CALL", null, ["callee:00c5ee00:8"]]
- 00c0864c bytes a54b0194
+ 00c0bf88 bytes 9e4b0194
~~~


<a id="compare-fb14b1f53a0acc7d1c0f350ca61b3b34"></a>

### [`00c08670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08670.md) → [`00c0bfac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bfac.md) FUN_00c0bfac

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ee70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c086d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08670.md#insn-00c086d8)
- 新版 [`00c0c014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bfac.md#insn-00c0c014)

~~~diff
- 00c086d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c086d8 ["INT_ADD", "register:40f0:8", ["const:c086d8:8", "const:4:8"]]
- 00c086d8 ["CALLIND", null, ["register:0:8"]]
+ 00c0c014 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0c014 ["INT_ADD", "register:40f0:8", ["const:c0c014:8", "const:4:8"]]
+ 00c0c014 ["CALLIND", null, ["register:0:8"]]
- 00c086d8 bytes 00013fd6
+ 00c0c014 bytes 00013fd6
~~~


<a id="compare-f486c4d042e876f51f4d2d6a169ee83a"></a>

### [`00c08714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08714.md) → [`00c0c050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c050.md) FUN_00c0c050

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md) [`00c5f810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f810.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ee70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee70.md) [`00c63130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63130.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c08754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08714.md#insn-00c08754) · [`00c087a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08714.md#insn-00c087a0) · [`00c087dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08714.md#insn-00c087dc)
- 新版 [`00c0c090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c050.md#insn-00c0c090) · [`00c0c0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c050.md#insn-00c0c0dc) · [`00c0c118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c050.md#insn-00c0c118)

~~~diff
- 00c08754 ["INT_ADD", "register:40f0:8", ["const:c08754:8", "const:4:8"]]
- 00c08754 ["CALL", null, ["callee:00c63130:8"]]
+ 00c0c090 ["INT_ADD", "register:40f0:8", ["const:c0c090:8", "const:4:8"]]
+ 00c0c090 ["CALL", null, ["callee:00c63130:8"]]
- 00c08754 bytes 2f5c0194
+ 00c0c090 bytes 285c0194
- 00c087a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c087a0 ["INT_ADD", "register:40f0:8", ["const:c087a0:8", "const:4:8"]]
- 00c087a0 ["CALLIND", null, ["register:0:8"]]
+ 00c0c0dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0c0dc ["INT_ADD", "register:40f0:8", ["const:c0c0dc:8", "const:4:8"]]
+ 00c0c0dc ["CALLIND", null, ["register:0:8"]]
- 00c087a0 bytes 00013fd6
+ 00c0c0dc bytes 00013fd6
- 00c087dc ["INT_ADD", "register:40f0:8", ["const:c087dc:8", "const:4:8"]]
- 00c087dc ["CALL", null, ["callee:00c5ee70:8"]]
+ 00c0c118 ["INT_ADD", "register:40f0:8", ["const:c0c118:8", "const:4:8"]]
+ 00c0c118 ["CALL", null, ["callee:00c5ee70:8"]]
- 00c087dc bytes 5d4b0194
+ 00c0c118 bytes 564b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-505fa9e2f927801341199599f80e7af0"></a>

### [`00c08884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08884.md) → [`00c0c1c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c1c0.md) _ZNSt6__ndk17collateIcED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f830.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63150.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c08898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08884.md#insn-00c08898)
- 新版 [`00c0c1d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c1c0.md#insn-00c0c1d4)

~~~diff
- 00c08898 ["INT_ADD", "register:40f0:8", ["const:c08898:8", "const:4:8"]]
- 00c08898 ["CALL", null, ["callee:00c63150:8"]]
+ 00c0c1d4 ["INT_ADD", "register:40f0:8", ["const:c0c1d4:8", "const:4:8"]]
+ 00c0c1d4 ["CALL", null, ["callee:00c63150:8"]]
- 00c08898 bytes e65b0194
+ 00c0c1d4 bytes df5b0194
~~~


<a id="compare-43f510b56e345f2c2ec35629894596b3"></a>

### [`00c08914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08914.md) → [`00c0c250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c250.md) _ZNKSt6__ndk17collateIcE12do_transformEPKcS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0897c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08914.md#insn-00c0897c) · [`00c089a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08914.md#insn-00c089a4) · [`00c089cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08914.md#insn-00c089cc)
- 新版 [`00c0c2b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c250.md#insn-00c0c2b8) · [`00c0c2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c250.md#insn-00c0c2e0) · [`00c0c308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c250.md#insn-00c0c308)

~~~diff
- 00c0897c ["INT_ADD", "register:40f0:8", ["const:c0897c:8", "const:4:8"]]
- 00c0897c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00c0c2b8 ["INT_ADD", "register:40f0:8", ["const:c0c2b8:8", "const:4:8"]]
+ 00c0c2b8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00c0897c bytes 11420194
+ 00c0c2b8 bytes 0a420194
- 00c089a4 ["INT_ADD", "register:40f0:8", ["const:c089a4:8", "const:4:8"]]
- 00c089a4 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c0c2e0 ["INT_ADD", "register:40f0:8", ["const:c0c2e0:8", "const:4:8"]]
+ 00c0c2e0 ["CALL", null, ["callee:00c5cc50:8"]]
- 00c089a4 bytes 63420194
+ 00c0c2e0 bytes 5c420194
- 00c089cc ["INT_ADD", "register:40f0:8", ["const:c089cc:8", "const:4:8"]]
- 00c089cc ["CALL", null, ["callee:0043dd04:8"]]
+ 00c0c308 ["INT_ADD", "register:40f0:8", ["const:c0c308:8", "const:4:8"]]
+ 00c0c308 ["CALL", null, ["callee:0043dd04:8"]]
- 00c089cc bytes 42cce097
+ 00c0c308 bytes 7fc6e097
~~~


<a id="compare-d9332956d6828a7b27ac54478b024d94"></a>

### [`00c0ac08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0ac08.md) → [`00c0e544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0e544.md) FUN_00c0e544

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0ac00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0ac00.md) · 呼出先 6件 [`00c37c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37c0c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f880.md)
- 新版 呼出元 1件 [`00c0e53c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0e53c.md) · 呼出先 6件 [`00c3b548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b548.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63190.md) [`00c631a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0ac54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0ac08.md#insn-00c0ac54) · [`00c0ac70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0ac08.md#insn-00c0ac70) · [`00c0ad00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0ac08.md#insn-00c0ad00)
- 新版 [`00c0e590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0e544.md#insn-00c0e590) · [`00c0e5ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0e544.md#insn-00c0e5ac) · [`00c0e63c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0e544.md#insn-00c0e63c)

~~~diff
- 00c0ac54 ["INT_ADD", "register:40f0:8", ["const:c0ac54:8", "const:4:8"]]
- 00c0ac54 ["CALL", null, ["callee:00c631a0:8"]]
+ 00c0e590 ["INT_ADD", "register:40f0:8", ["const:c0e590:8", "const:4:8"]]
+ 00c0e590 ["CALL", null, ["callee:00c631a0:8"]]
- 00c0ac54 bytes 0b530194
+ 00c0e590 bytes 04530194
- 00c0ac70 ["INT_ADD", "register:40f0:8", ["const:c0ac70:8", "const:4:8"]]
- 00c0ac70 ["CALL", null, ["callee:00c60ac0:8"]]
+ 00c0e5ac ["INT_ADD", "register:40f0:8", ["const:c0e5ac:8", "const:4:8"]]
+ 00c0e5ac ["CALL", null, ["callee:00c60ac0:8"]]
- 00c0ac70 bytes 4c490194
+ 00c0e5ac bytes 45490194
- 00c0ad00 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0ad00 ["INT_ADD", "register:40f0:8", ["const:c0ad00:8", "const:4:8"]]
- 00c0ad00 ["CALLIND", null, ["register:0:8"]]
+ 00c0e63c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0e63c ["INT_ADD", "register:40f0:8", ["const:c0e63c:8", "const:4:8"]]
+ 00c0e63c ["CALLIND", null, ["register:0:8"]]
- 00c0ad00 bytes 00013fd6
+ 00c0e63c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bdaec28a78eaea137e98c1a1895970dc"></a>

### [`00c0b020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b020.md) → [`00c0e95c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0e95c.md) FUN_00c0e95c

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0b018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b018.md) · 呼出先 6件 [`00c37d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37d24.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f880.md)
- 新版 呼出元 1件 [`00c0e954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0e954.md) · 呼出先 6件 [`00c3b660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b660.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63190.md) [`00c631a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0b06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b020.md#insn-00c0b06c) · [`00c0b088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b020.md#insn-00c0b088) · [`00c0b118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b020.md#insn-00c0b118)
- 新版 [`00c0e9a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0e95c.md#insn-00c0e9a8) · [`00c0e9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0e95c.md#insn-00c0e9c4) · [`00c0ea54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0e95c.md#insn-00c0ea54)

~~~diff
- 00c0b06c ["INT_ADD", "register:40f0:8", ["const:c0b06c:8", "const:4:8"]]
- 00c0b06c ["CALL", null, ["callee:00c631a0:8"]]
+ 00c0e9a8 ["INT_ADD", "register:40f0:8", ["const:c0e9a8:8", "const:4:8"]]
+ 00c0e9a8 ["CALL", null, ["callee:00c631a0:8"]]
- 00c0b06c bytes 05520194
+ 00c0e9a8 bytes fe510194
- 00c0b088 ["INT_ADD", "register:40f0:8", ["const:c0b088:8", "const:4:8"]]
- 00c0b088 ["CALL", null, ["callee:00c60ac0:8"]]
+ 00c0e9c4 ["INT_ADD", "register:40f0:8", ["const:c0e9c4:8", "const:4:8"]]
+ 00c0e9c4 ["CALL", null, ["callee:00c60ac0:8"]]
- 00c0b088 bytes 46480194
+ 00c0e9c4 bytes 3f480194
- 00c0b118 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0b118 ["INT_ADD", "register:40f0:8", ["const:c0b118:8", "const:4:8"]]
- 00c0b118 ["CALLIND", null, ["register:0:8"]]
+ 00c0ea54 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0ea54 ["INT_ADD", "register:40f0:8", ["const:c0ea54:8", "const:4:8"]]
+ 00c0ea54 ["CALLIND", null, ["register:0:8"]]
- 00c0b118 bytes 00013fd6
+ 00c0ea54 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f5aa5f5ed746e99410f6e9f7136cedb5"></a>

### [`00c0b438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b438.md) → [`00c0ed74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0ed74.md) FUN_00c0ed74

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0b430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b430.md) · 呼出先 6件 [`00c37e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37e3c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f880.md)
- 新版 呼出元 1件 [`00c0ed6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0ed6c.md) · 呼出先 6件 [`00c3b778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b778.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63190.md) [`00c631a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0b484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b438.md#insn-00c0b484) · [`00c0b4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b438.md#insn-00c0b4a0) · [`00c0b530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b438.md#insn-00c0b530)
- 新版 [`00c0edc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0ed74.md#insn-00c0edc0) · [`00c0eddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0ed74.md#insn-00c0eddc) · [`00c0ee6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0ed74.md#insn-00c0ee6c)

~~~diff
- 00c0b484 ["INT_ADD", "register:40f0:8", ["const:c0b484:8", "const:4:8"]]
- 00c0b484 ["CALL", null, ["callee:00c631a0:8"]]
+ 00c0edc0 ["INT_ADD", "register:40f0:8", ["const:c0edc0:8", "const:4:8"]]
+ 00c0edc0 ["CALL", null, ["callee:00c631a0:8"]]
- 00c0b484 bytes ff500194
+ 00c0edc0 bytes f8500194
- 00c0b4a0 ["INT_ADD", "register:40f0:8", ["const:c0b4a0:8", "const:4:8"]]
- 00c0b4a0 ["CALL", null, ["callee:00c60ac0:8"]]
+ 00c0eddc ["INT_ADD", "register:40f0:8", ["const:c0eddc:8", "const:4:8"]]
+ 00c0eddc ["CALL", null, ["callee:00c60ac0:8"]]
- 00c0b4a0 bytes 40470194
+ 00c0eddc bytes 39470194
- 00c0b530 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0b530 ["INT_ADD", "register:40f0:8", ["const:c0b530:8", "const:4:8"]]
- 00c0b530 ["CALLIND", null, ["register:0:8"]]
+ 00c0ee6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0ee6c ["INT_ADD", "register:40f0:8", ["const:c0ee6c:8", "const:4:8"]]
+ 00c0ee6c ["CALLIND", null, ["register:0:8"]]
- 00c0b530 bytes 00013fd6
+ 00c0ee6c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff53b71d400e10ea9cb42334b499f5a8"></a>

### [`00c0bf3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0bf3c.md) → [`00c0f878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f878.md) FUN_00c0f878

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00c0b848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b848.md) [`00c0ecbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0ecbc.md) · 呼出先 2件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5f8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8b0.md)
- 新版 呼出元 2件 [`00c0f184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f184.md) [`00c125f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c12/00c125f8.md) · 呼出先 2件 [`00c631c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631c0.md) [`00c631d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0bf3c.md#insn-00c0bfa0) · [`00c0bfbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0bf3c.md#insn-00c0bfbc) · [`00c0bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0bf3c.md#insn-00c0bfcc)
- 新版 [`00c0f8dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f878.md#insn-00c0f8dc) · [`00c0f8f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f878.md#insn-00c0f8f8) · [`00c0f908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f878.md#insn-00c0f908)

~~~diff
- 00c0bfa0 ["INT_ADD", "register:40f0:8", ["const:c0bfa0:8", "const:4:8"]]
- 00c0bfa0 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c0f8dc ["INT_ADD", "register:40f0:8", ["const:c0f8dc:8", "const:4:8"]]
+ 00c0f8dc ["CALL", null, ["callee:00c631c0:8"]]
- 00c0bfa0 bytes 404e0194
+ 00c0f8dc bytes 394e0194
- 00c0bfbc ["INT_ADD", "register:40f0:8", ["const:c0bfbc:8", "const:4:8"]]
- 00c0bfbc ["CALL", null, ["callee:00c631d0:8"]]
+ 00c0f8f8 ["INT_ADD", "register:40f0:8", ["const:c0f8f8:8", "const:4:8"]]
+ 00c0f8f8 ["CALL", null, ["callee:00c631d0:8"]]
- 00c0bfbc bytes 3d4e0194
+ 00c0f8f8 bytes 364e0194
- 00c0bfcc ["INT_ADD", "register:40f0:8", ["const:c0bfcc:8", "const:4:8"]]
- 00c0bfcc ["CALL", null, ["callee:00c631c0:8"]]
+ 00c0f908 ["INT_ADD", "register:40f0:8", ["const:c0f908:8", "const:4:8"]]
+ 00c0f908 ["CALL", null, ["callee:00c631c0:8"]]
- 00c0bfcc bytes 354e0194
+ 00c0f908 bytes 2e4e0194
~~~


<a id="compare-5fe50c95ddbe05afe9d974b9cd94e8e6"></a>

### [`00c0d840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d840.md) → [`00c1117c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c1117c.md) FUN_00c1117c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0d838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d838.md) · 呼出先 6件 [`00c3797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c3797c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8c0.md)
- 新版 呼出元 1件 [`00c11174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c11174.md) · 呼出先 6件 [`00c3b2b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b2b8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63190.md) [`00c631e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0d8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d840.md#insn-00c0d8c8) · [`00c0d8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d840.md#insn-00c0d8e4) · [`00c0d954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d840.md#insn-00c0d954)
- 新版 [`00c11204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c1117c.md#insn-00c11204) · [`00c11220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c1117c.md#insn-00c11220) · [`00c11290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c1117c.md#insn-00c11290)

~~~diff
- 00c0d8c8 ["INT_ADD", "register:40f0:8", ["const:c0d8c8:8", "const:4:8"]]
- 00c0d8c8 ["CALL", null, ["callee:00c631e0:8"]]
+ 00c11204 ["INT_ADD", "register:40f0:8", ["const:c11204:8", "const:4:8"]]
+ 00c11204 ["CALL", null, ["callee:00c631e0:8"]]
- 00c0d8c8 bytes fe470194
+ 00c11204 bytes f7470194
- 00c0d8e4 ["INT_ADD", "register:40f0:8", ["const:c0d8e4:8", "const:4:8"]]
- 00c0d8e4 ["CALL", null, ["callee:00c60ac0:8"]]
+ 00c11220 ["INT_ADD", "register:40f0:8", ["const:c11220:8", "const:4:8"]]
+ 00c11220 ["CALL", null, ["callee:00c60ac0:8"]]
- 00c0d8e4 bytes 2f3e0194
+ 00c11220 bytes 283e0194
- 00c0d954 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0d954 ["INT_ADD", "register:40f0:8", ["const:c0d954:8", "const:4:8"]]
- 00c0d954 ["CALLIND", null, ["register:0:8"]]
+ 00c11290 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c11290 ["INT_ADD", "register:40f0:8", ["const:c11290:8", "const:4:8"]]
+ 00c11290 ["CALLIND", null, ["register:0:8"]]
- 00c0d954 bytes 00013fd6
+ 00c11290 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15b8c4e18feda3f08383f45c7a0106cb"></a>

### [`00c0e4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e4ac.md) → [`00c11de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c11de8.md) FUN_00c11de8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0e4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e4a4.md) · 呼出先 6件 [`00c37d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37d24.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8e0.md)
- 新版 呼出元 1件 [`00c11de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c11de0.md) · 呼出先 6件 [`00c3b660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b660.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63190.md) [`00c63200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63200.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0e4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e4ac.md#insn-00c0e4f8) · [`00c0e514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e4ac.md#insn-00c0e514) · [`00c0e594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e4ac.md#insn-00c0e594)
- 新版 [`00c11e34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c11de8.md#insn-00c11e34) · [`00c11e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c11de8.md#insn-00c11e50) · [`00c11ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c11de8.md#insn-00c11ed0)

~~~diff
- 00c0e4f8 ["INT_ADD", "register:40f0:8", ["const:c0e4f8:8", "const:4:8"]]
- 00c0e4f8 ["CALL", null, ["callee:00c63200:8"]]
+ 00c11e34 ["INT_ADD", "register:40f0:8", ["const:c11e34:8", "const:4:8"]]
+ 00c11e34 ["CALL", null, ["callee:00c63200:8"]]
- 00c0e4f8 bytes fa440194
+ 00c11e34 bytes f3440194
- 00c0e514 ["INT_ADD", "register:40f0:8", ["const:c0e514:8", "const:4:8"]]
- 00c0e514 ["CALL", null, ["callee:00c60ac0:8"]]
+ 00c11e50 ["INT_ADD", "register:40f0:8", ["const:c11e50:8", "const:4:8"]]
+ 00c11e50 ["CALL", null, ["callee:00c60ac0:8"]]
- 00c0e514 bytes 233b0194
+ 00c11e50 bytes 1c3b0194
- 00c0e594 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0e594 ["INT_ADD", "register:40f0:8", ["const:c0e594:8", "const:4:8"]]
- 00c0e594 ["CALLIND", null, ["register:0:8"]]
+ 00c11ed0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c11ed0 ["INT_ADD", "register:40f0:8", ["const:c11ed0:8", "const:4:8"]]
+ 00c11ed0 ["CALLIND", null, ["register:0:8"]]
- 00c0e594 bytes 00013fd6
+ 00c11ed0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b35c03ab5c15ce8cfa97e7500cb8ec5"></a>

### [`00c0e8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e8b8.md) → [`00c121f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c12/00c121f4.md) FUN_00c121f4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0e8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e8b0.md) · 呼出先 6件 [`00c37e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37e3c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8e0.md)
- 新版 呼出元 1件 [`00c121ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c12/00c121ec.md) · 呼出先 6件 [`00c3b778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b778.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63190.md) [`00c63200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63200.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0e904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e8b8.md#insn-00c0e904) · [`00c0e920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e8b8.md#insn-00c0e920) · [`00c0e9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e8b8.md#insn-00c0e9a0)
- 新版 [`00c12240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c12/00c121f4.md#insn-00c12240) · [`00c1225c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c12/00c121f4.md#insn-00c1225c) · [`00c122dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c12/00c121f4.md#insn-00c122dc)

~~~diff
- 00c0e904 ["INT_ADD", "register:40f0:8", ["const:c0e904:8", "const:4:8"]]
- 00c0e904 ["CALL", null, ["callee:00c63200:8"]]
+ 00c12240 ["INT_ADD", "register:40f0:8", ["const:c12240:8", "const:4:8"]]
+ 00c12240 ["CALL", null, ["callee:00c63200:8"]]
- 00c0e904 bytes f7430194
+ 00c12240 bytes f0430194
- 00c0e920 ["INT_ADD", "register:40f0:8", ["const:c0e920:8", "const:4:8"]]
- 00c0e920 ["CALL", null, ["callee:00c60ac0:8"]]
+ 00c1225c ["INT_ADD", "register:40f0:8", ["const:c1225c:8", "const:4:8"]]
+ 00c1225c ["CALL", null, ["callee:00c60ac0:8"]]
- 00c0e920 bytes 203a0194
+ 00c1225c bytes 193a0194
- 00c0e9a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0e9a0 ["INT_ADD", "register:40f0:8", ["const:c0e9a0:8", "const:4:8"]]
- 00c0e9a0 ["CALLIND", null, ["register:0:8"]]
+ 00c122dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c122dc ["INT_ADD", "register:40f0:8", ["const:c122dc:8", "const:4:8"]]
+ 00c122dc ["CALLIND", null, ["register:0:8"]]
- 00c0e9a0 bytes 00013fd6
+ 00c122dc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb7d9c8b318fd2a859f861f132028314"></a>

### [`00c15594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15594.md) → [`00c18ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c18/00c18ed0.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE12__get_minuteERiRS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c15bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15bc0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c194fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c19/00c194fc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c155c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15594.md#insn-00c155c0)
- 新版 [`00c18efc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c18/00c18ed0.md#insn-00c18efc)

~~~diff
- 00c155c0 ["INT_ADD", "register:40f0:8", ["const:c155c0:8", "const:4:8"]]
- 00c155c0 ["CALL", null, ["callee:00c194fc:8"]]
+ 00c18efc ["INT_ADD", "register:40f0:8", ["const:c18efc:8", "const:4:8"]]
+ 00c18efc ["CALL", null, ["callee:00c194fc:8"]]
- 00c155c0 bytes 80010094
+ 00c18efc bytes 80010094
~~~


<a id="compare-6a4e727e9dddfab0ebbd9e831baec409"></a>

### [`00c158c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c158c4.md) → [`00c19200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c19/00c19200.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE12__get_secondERiRS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c15bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15bc0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c194fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c19/00c194fc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c158f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c158c4.md#insn-00c158f0)
- 新版 [`00c1922c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c19/00c19200.md#insn-00c1922c)

~~~diff
- 00c158f0 ["INT_ADD", "register:40f0:8", ["const:c158f0:8", "const:4:8"]]
- 00c158f0 ["CALL", null, ["callee:00c194fc:8"]]
+ 00c1922c ["INT_ADD", "register:40f0:8", ["const:c1922c:8", "const:4:8"]]
+ 00c1922c ["CALL", null, ["callee:00c194fc:8"]]
- 00c158f0 bytes b4000094
+ 00c1922c bytes b4000094
~~~


<a id="compare-369f17d7736d80b5d615ca4ee493a3e1"></a>

### [`00c15984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15984.md) → [`00c192c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c19/00c192c0.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE11__get_year4ERiRS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c15bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15bc0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c194fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c19/00c194fc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c159b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15984.md#insn-00c159b0)
- 新版 [`00c192ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c19/00c192c0.md#insn-00c192ec)

~~~diff
- 00c159b0 ["INT_ADD", "register:40f0:8", ["const:c159b0:8", "const:4:8"]]
- 00c159b0 ["CALL", null, ["callee:00c194fc:8"]]
+ 00c192ec ["INT_ADD", "register:40f0:8", ["const:c192ec:8", "const:4:8"]]
+ 00c192ec ["CALL", null, ["callee:00c194fc:8"]]
- 00c159b0 bytes 84000094
+ 00c192ec bytes 84000094
~~~


<a id="compare-0f0f230a61f6c16be9d7e94c8c15f934"></a>

### [`00c170e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c170e0.md) → [`00c1aa1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1aa1c.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE9__get_dayERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c1b240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1b/00c1b240.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1710c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c170e0.md#insn-00c1710c)
- 新版 [`00c1aa48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1aa1c.md#insn-00c1aa48)

~~~diff
- 00c1710c ["INT_ADD", "register:40f0:8", ["const:c1710c:8", "const:4:8"]]
- 00c1710c ["CALL", null, ["callee:00c1b240:8"]]
+ 00c1aa48 ["INT_ADD", "register:40f0:8", ["const:c1aa48:8", "const:4:8"]]
+ 00c1aa48 ["CALL", null, ["callee:00c1b240:8"]]
- 00c1710c bytes fe010094
+ 00c1aa48 bytes fe010094
~~~


<a id="compare-72274e706d6b2f238f4c4cba73dc8ed2"></a>

### [`00c17604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17604.md) → [`00c1af40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1af40.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE12__get_secondERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c1b240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1b/00c1b240.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c17630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17604.md#insn-00c17630)
- 新版 [`00c1af6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1af40.md#insn-00c1af6c)

~~~diff
- 00c17630 ["INT_ADD", "register:40f0:8", ["const:c17630:8", "const:4:8"]]
- 00c17630 ["CALL", null, ["callee:00c1b240:8"]]
+ 00c1af6c ["INT_ADD", "register:40f0:8", ["const:c1af6c:8", "const:4:8"]]
+ 00c1af6c ["CALL", null, ["callee:00c1b240:8"]]
- 00c17630 bytes b5000094
+ 00c1af6c bytes b5000094
~~~


<a id="compare-28ca4a9b3cad1b8a2b84ff70499f957f"></a>

### [`00c1e744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e744.md) → [`00c22080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c22/00c22080.md) _ZNSt6__ndk114codecvt_bynameIcc9mbstate_tED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fa70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fa70.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63390.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1e758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e744.md#insn-00c1e758)
- 新版 [`00c22094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c22/00c22080.md#insn-00c22094)

~~~diff
- 00c1e758 ["INT_ADD", "register:40f0:8", ["const:c1e758:8", "const:4:8"]]
- 00c1e758 ["CALL", null, ["callee:00c63390:8"]]
+ 00c22094 ["INT_ADD", "register:40f0:8", ["const:c22094:8", "const:4:8"]]
+ 00c22094 ["CALL", null, ["callee:00c63390:8"]]
- 00c1e758 bytes c6040194
+ 00c22094 bytes bf040194
~~~


<a id="compare-8e154a007b6f714545ee37bad8e2380d"></a>

### [`00c1e7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e7ac.md) → [`00c220e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c22/00c220e8.md) _ZNSt6__ndk114codecvt_bynameIDsc9mbstate_tED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5faa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5faa0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c633c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c633c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1e7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e7ac.md#insn-00c1e7c0)
- 新版 [`00c220fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c22/00c220e8.md#insn-00c220fc)

~~~diff
- 00c1e7c0 ["INT_ADD", "register:40f0:8", ["const:c1e7c0:8", "const:4:8"]]
- 00c1e7c0 ["CALL", null, ["callee:00c633c0:8"]]
+ 00c220fc ["INT_ADD", "register:40f0:8", ["const:c220fc:8", "const:4:8"]]
+ 00c220fc ["CALL", null, ["callee:00c633c0:8"]]
- 00c1e7c0 bytes b8040194
+ 00c220fc bytes b1040194
~~~


<a id="compare-e6e2a1824b83c71155a3466401eff667"></a>

### [`00c1e814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e814.md) → [`00c22150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c22/00c22150.md) _ZNSt6__ndk114codecvt_bynameIDsDu9mbstate_tED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fae0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63400.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1e828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e814.md#insn-00c1e828)
- 新版 [`00c22164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c22/00c22150.md#insn-00c22164)

~~~diff
- 00c1e828 ["INT_ADD", "register:40f0:8", ["const:c1e828:8", "const:4:8"]]
- 00c1e828 ["CALL", null, ["callee:00c63400:8"]]
+ 00c22164 ["INT_ADD", "register:40f0:8", ["const:c22164:8", "const:4:8"]]
+ 00c22164 ["CALL", null, ["callee:00c63400:8"]]
- 00c1e828 bytes ae040194
+ 00c22164 bytes a7040194
~~~


<a id="compare-d90c69f41e1ef1b3711a7bb99eba4709"></a>

### [`00c25f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25f90.md) → [`00c298cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c298cc.md) FUN_00c298cc

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c25ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25ebc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c297f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c297f8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c25fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25f90.md#insn-00c25fa4)
- 新版 [`00c298e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c298cc.md#insn-00c298e0)

~~~diff
- 00c25fa4 ["INT_ADD", "register:40f0:8", ["const:c25fa4:8", "const:4:8"]]
- 00c25fa4 ["CALL", null, ["callee:00c297f8:8"]]
+ 00c298e0 ["INT_ADD", "register:40f0:8", ["const:c298e0:8", "const:4:8"]]
+ 00c298e0 ["CALL", null, ["callee:00c297f8:8"]]
- 00c25fa4 bytes c6ffff97
+ 00c298e0 bytes c6ffff97
~~~


<a id="compare-8c48e1c511bb0ef2c245e2c01de9927d"></a>

### [`00c26348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26348.md) → [`00c29c84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29c84.md) _ZNSt6__ndk16localeC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c207a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c20/00c207a0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c240dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c24/00c240dc.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c26368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26348.md#insn-00c26368) · [`00c26378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26348.md#insn-00c26378) · [`00c26388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26348.md#insn-00c26388)
- 新版 [`00c29ca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29c84.md#insn-00c29ca4) · [`00c29cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29c84.md#insn-00c29cb4) · [`00c29cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29c84.md#insn-00c29cc4)

~~~diff
- 00c26368 ["INT_ADD", "register:40f0:8", ["const:c26368:8", "const:4:8"]]
- 00c26368 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00c29ca4 ["INT_ADD", "register:40f0:8", ["const:c29ca4:8", "const:4:8"]]
+ 00c29ca4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00c26368 bytes 96cb0094
+ 00c29ca4 bytes 8fcb0094
- 00c26378 ["INT_ADD", "register:40f0:8", ["const:c26378:8", "const:4:8"]]
- 00c26378 ["CALL", null, ["callee:00c240dc:8"]]
+ 00c29cb4 ["INT_ADD", "register:40f0:8", ["const:c29cb4:8", "const:4:8"]]
+ 00c29cb4 ["CALL", null, ["callee:00c240dc:8"]]
- 00c26378 bytes 0ae9ff97
+ 00c29cb4 bytes 0ae9ff97
- 00c26388 ["INT_ADD", "register:40f0:8", ["const:c26388:8", "const:4:8"]]
- 00c26388 ["CALL", null, ["callee:00c58920:8"]]
+ 00c29cc4 ["INT_ADD", "register:40f0:8", ["const:c29cc4:8", "const:4:8"]]
+ 00c29cc4 ["CALL", null, ["callee:00c58920:8"]]
- 00c26388 bytes 1abb0094
+ 00c29cc4 bytes 17bb0094
~~~


<a id="compare-28165984711f2c9a7b25505f91940a59"></a>

### [`00c26504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26504.md) → [`00c29e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29e40.md) _ZNSt6__ndk16localeC1ERKS0_RKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c22c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22c3c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c26578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26578.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2652c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26504.md#insn-00c2652c) · [`00c26540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26504.md#insn-00c26540) · [`00c26550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26504.md#insn-00c26550)
- 新版 [`00c29e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29e40.md#insn-00c29e68) · [`00c29e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29e40.md#insn-00c29e7c) · [`00c29e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29e40.md#insn-00c29e8c)

~~~diff
- 00c2652c ["INT_ADD", "register:40f0:8", ["const:c2652c:8", "const:4:8"]]
- 00c2652c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00c29e68 ["INT_ADD", "register:40f0:8", ["const:c29e68:8", "const:4:8"]]
+ 00c29e68 ["CALL", null, ["callee:00c5cae0:8"]]
- 00c2652c bytes 25cb0094
+ 00c29e68 bytes 1ecb0094
- 00c26540 ["INT_ADD", "register:40f0:8", ["const:c26540:8", "const:4:8"]]
- 00c26540 ["CALL", null, ["callee:00c26578:8"]]
+ 00c29e7c ["INT_ADD", "register:40f0:8", ["const:c29e7c:8", "const:4:8"]]
+ 00c29e7c ["CALL", null, ["callee:00c26578:8"]]
- 00c26540 bytes bff1ff97
+ 00c29e7c bytes bff1ff97
- 00c26550 ["INT_ADD", "register:40f0:8", ["const:c26550:8", "const:4:8"]]
- 00c26550 ["CALL", null, ["callee:00c58920:8"]]
+ 00c29e8c ["INT_ADD", "register:40f0:8", ["const:c29e8c:8", "const:4:8"]]
+ 00c29e8c ["CALL", null, ["callee:00c58920:8"]]
- 00c26550 bytes a8ba0094
+ 00c29e8c bytes a5ba0094
~~~


<a id="compare-e4d71cda9e48e1aed460275fc0c87b37"></a>

### [`00c2657c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c2657c.md) → [`00c29eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29eb8.md) _ZNSt6__ndk16localeC1ERKS0_S2_i

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c265a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c2657c.md#insn-00c265a4) · [`00c265b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c2657c.md#insn-00c265b8) · [`00c265c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c2657c.md#insn-00c265c8)
- 新版 [`00c29ee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29eb8.md#insn-00c29ee0) · [`00c29ef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29eb8.md#insn-00c29ef4) · [`00c29f04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29eb8.md#insn-00c29f04)

~~~diff
- 00c265a4 ["INT_ADD", "register:40f0:8", ["const:c265a4:8", "const:4:8"]]
- 00c265a4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00c29ee0 ["INT_ADD", "register:40f0:8", ["const:c29ee0:8", "const:4:8"]]
+ 00c29ee0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00c265a4 bytes 07cb0094
+ 00c29ee0 bytes 00cb0094
- 00c265b8 ["INT_ADD", "register:40f0:8", ["const:c265b8:8", "const:4:8"]]
- 00c265b8 ["CALL", null, ["callee:00c26bc8:8"]]
+ 00c29ef4 ["INT_ADD", "register:40f0:8", ["const:c29ef4:8", "const:4:8"]]
+ 00c29ef4 ["CALL", null, ["callee:00c26bc8:8"]]
- 00c265b8 bytes 35f3ff97
+ 00c29ef4 bytes 35f3ff97
- 00c265c8 ["INT_ADD", "register:40f0:8", ["const:c265c8:8", "const:4:8"]]
- 00c265c8 ["CALL", null, ["callee:00c58920:8"]]
+ 00c29f04 ["INT_ADD", "register:40f0:8", ["const:c29f04:8", "const:4:8"]]
+ 00c29f04 ["CALL", null, ["callee:00c58920:8"]]
- 00c265c8 bytes 8aba0094
+ 00c29f04 bytes 87ba0094
~~~


<a id="compare-1a8c8aca58638d6d5ddb7fce9167c732"></a>

### [`00c26a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26a44.md) → [`00c2a380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a380.md) _ZNKSt6__ndk16localeeqERKS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c26af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26a44.md#insn-00c26af0)
- 新版 [`00c2a42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a380.md#insn-00c2a42c)

~~~diff
- 00c26af0 ["INT_ADD", "register:40f0:8", ["const:c26af0:8", "const:4:8"]]
- 00c26af0 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00c2a42c ["INT_ADD", "register:40f0:8", ["const:c2a42c:8", "const:4:8"]]
+ 00c2a42c ["CALL", null, ["callee:00c5cca0:8"]]
- 00c26af0 bytes 24ca0094
+ 00c2a42c bytes 1dca0094
~~~


<a id="compare-05fdc1108a017c65d521c7e659fee20d"></a>

### [`00c26b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26b34.md) → [`00c2a470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a470.md) _ZNSt6__ndk16locale5facetD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc40.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63560.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c26b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26b34.md#insn-00c26b48)
- 新版 [`00c2a484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a470.md#insn-00c2a484)

~~~diff
- 00c26b48 ["INT_ADD", "register:40f0:8", ["const:c26b48:8", "const:4:8"]]
- 00c26b48 ["CALL", null, ["callee:00c63560:8"]]
+ 00c2a484 ["INT_ADD", "register:40f0:8", ["const:c2a484:8", "const:4:8"]]
+ 00c2a484 ["CALL", null, ["callee:00c63560:8"]]
- 00c26b48 bytes 3ee40094
+ 00c2a484 bytes 37e40094
~~~


<a id="compare-4c00bbd478aed64244edf15903d0fdfe"></a>

### [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) → [`00c2a584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a584.md) FUN_00c2a584

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 13件 [`00c26b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26b70.md) [`00c271b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c271b4.md) [`00c284ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c284ac.md) [`00c28a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28a24.md) [`00c295c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c295c0.md) · 呼出先 2件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c5a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a300.md)
- 新版 呼出元 13件 [`00c2a4ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a4ac.md) [`00c2aaf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2aaf0.md) [`00c2bde8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2bde8.md) [`00c2c360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c360.md) [`00c2cefc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cefc.md) · 呼出先 2件 [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5dc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c26c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md#insn-00c26c68) · [`00c26c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md#insn-00c26c7c)
- 新版 [`00c2a5a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a584.md#insn-00c2a5a4) · [`00c2a5b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a584.md#insn-00c2a5b8)

~~~diff
- 00c26c68 ["INT_ADD", "register:40f0:8", ["const:c26c68:8", "const:4:8"]]
- 00c26c68 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00c2a5a4 ["INT_ADD", "register:40f0:8", ["const:c2a5a4:8", "const:4:8"]]
+ 00c2a5a4 ["CALL", null, ["callee:00c5cc30:8"]]
- 00c26c68 bytes aac90094
+ 00c2a5a4 bytes a3c90094
- 00c26c7c ["INT_ADD", "register:40f0:8", ["const:c26c7c:8", "const:4:8"]]
- 00c26c7c ["CALL", null, ["callee:00c5dc20:8"]]
+ 00c2a5b8 ["INT_ADD", "register:40f0:8", ["const:c2a5b8:8", "const:4:8"]]
+ 00c2a5b8 ["CALL", null, ["callee:00c5dc20:8"]]
- 00c26c7c bytes a1cd0094
+ 00c2a5b8 bytes 9acd0094
~~~


<a id="compare-98c202c519c803aa1d1ad5a48e4e6b6e"></a>

### [`00c26db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26db4.md) → [`00c2a6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a6f0.md) _ZNSt6__ndk114collate_bynameIcED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63570.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c26dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26db4.md#insn-00c26dc8)
- 新版 [`00c2a704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a6f0.md#insn-00c2a704)

~~~diff
- 00c26dc8 ["INT_ADD", "register:40f0:8", ["const:c26dc8:8", "const:4:8"]]
- 00c26dc8 ["CALL", null, ["callee:00c63570:8"]]
+ 00c2a704 ["INT_ADD", "register:40f0:8", ["const:c2a704:8", "const:4:8"]]
+ 00c2a704 ["CALL", null, ["callee:00c63570:8"]]
- 00c26dc8 bytes a2e30094
+ 00c2a704 bytes 9be30094
~~~


<a id="compare-3cf18f54c07ad6d5fd249e5ee38619e6"></a>

### [`00c26de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26de0.md) → [`00c2a71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a71c.md) _ZNKSt6__ndk114collate_bynameIcE10do_compareEPKcS3_S3_S3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5fc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc60.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c63580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c26e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26de0.md#insn-00c26e60) · [`00c26e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26de0.md#insn-00c26e88) · [`00c26ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26de0.md#insn-00c26ecc)
- 新版 [`00c2a79c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a71c.md#insn-00c2a79c) · [`00c2a7c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a71c.md#insn-00c2a7c4) · [`00c2a808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a71c.md#insn-00c2a808)

~~~diff
- 00c26e60 ["INT_ADD", "register:40f0:8", ["const:c26e60:8", "const:4:8"]]
- 00c26e60 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00c2a79c ["INT_ADD", "register:40f0:8", ["const:c2a79c:8", "const:4:8"]]
+ 00c2a79c ["CALL", null, ["callee:00c5cae0:8"]]
- 00c26e60 bytes d8c80094
+ 00c2a79c bytes d1c80094
- 00c26e88 ["INT_ADD", "register:40f0:8", ["const:c26e88:8", "const:4:8"]]
- 00c26e88 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c2a7c4 ["INT_ADD", "register:40f0:8", ["const:c2a7c4:8", "const:4:8"]]
+ 00c2a7c4 ["CALL", null, ["callee:00c5cc50:8"]]
- 00c26e88 bytes 2ac90094
+ 00c2a7c4 bytes 23c90094
- 00c26ecc ["INT_ADD", "register:40f0:8", ["const:c26ecc:8", "const:4:8"]]
- 00c26ecc ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c2a808 ["INT_ADD", "register:40f0:8", ["const:c2a808:8", "const:4:8"]]
+ 00c2a808 ["CALL", null, ["callee:00c5cc50:8"]]
- 00c26ecc bytes 19c90094
+ 00c2a808 bytes 12c90094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4cc5cb77c9315ae17cab256fd2914f0c"></a>

### [`00c26fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26fb8.md) → [`00c2a8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a8f4.md) _ZNKSt6__ndk114collate_bynameIcE12do_transformEPKcS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c27030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26fb8.md#insn-00c27030) · [`00c27058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26fb8.md#insn-00c27058) · [`00c27084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26fb8.md#insn-00c27084)
- 新版 [`00c2a96c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a8f4.md#insn-00c2a96c) · [`00c2a994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a8f4.md#insn-00c2a994) · [`00c2a9c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a8f4.md#insn-00c2a9c0)

~~~diff
- 00c27030 ["INT_ADD", "register:40f0:8", ["const:c27030:8", "const:4:8"]]
- 00c27030 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00c2a96c ["INT_ADD", "register:40f0:8", ["const:c2a96c:8", "const:4:8"]]
+ 00c2a96c ["CALL", null, ["callee:00c5cae0:8"]]
- 00c27030 bytes 64c80094
+ 00c2a96c bytes 5dc80094
- 00c27058 ["INT_ADD", "register:40f0:8", ["const:c27058:8", "const:4:8"]]
- 00c27058 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c2a994 ["INT_ADD", "register:40f0:8", ["const:c2a994:8", "const:4:8"]]
+ 00c2a994 ["CALL", null, ["callee:00c5cc50:8"]]
- 00c27058 bytes b6c80094
+ 00c2a994 bytes afc80094
- 00c27084 ["INT_ADD", "register:40f0:8", ["const:c27084:8", "const:4:8"]]
- 00c27084 ["CALL", null, ["callee:00c63590:8"]]
+ 00c2a9c0 ["INT_ADD", "register:40f0:8", ["const:c2a9c0:8", "const:4:8"]]
+ 00c2a9c0 ["CALL", null, ["callee:00c63590:8"]]
- 00c27084 bytes fbe20094
+ 00c2a9c0 bytes f4e20094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b855031d407f786a013b3db7eb3e9b60"></a>

### [`00c27394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27394.md) → [`00c2acd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2acd0.md) _ZNSt6__ndk114collate_bynameIwED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c635a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c635a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c273a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27394.md#insn-00c273a8)
- 新版 [`00c2ace4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2acd0.md#insn-00c2ace4)

~~~diff
- 00c273a8 ["INT_ADD", "register:40f0:8", ["const:c273a8:8", "const:4:8"]]
- 00c273a8 ["CALL", null, ["callee:00c635a0:8"]]
+ 00c2ace4 ["INT_ADD", "register:40f0:8", ["const:c2ace4:8", "const:4:8"]]
+ 00c2ace4 ["CALL", null, ["callee:00c635a0:8"]]
- 00c273a8 bytes 36e20094
+ 00c2ace4 bytes 2fe20094
~~~


<a id="compare-b1654da4401ae6039af6885c9754705c"></a>

### [`00c275d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c275d8.md) → [`00c2af14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2af14.md) _ZNKSt6__ndk114collate_bynameIwE12do_transformEPKwS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`006d9b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9b98.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c27664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c275d8.md#insn-00c27664) · [`00c27698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c275d8.md#insn-00c27698) · [`00c276c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c275d8.md#insn-00c276c8)
- 新版 [`00c2afa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2af14.md#insn-00c2afa0) · [`00c2afd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2af14.md#insn-00c2afd4) · [`00c2b004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2af14.md#insn-00c2b004)

~~~diff
- 00c27664 ["INT_ADD", "register:40f0:8", ["const:c27664:8", "const:4:8"]]
- 00c27664 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00c2afa0 ["INT_ADD", "register:40f0:8", ["const:c2afa0:8", "const:4:8"]]
+ 00c2afa0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00c27664 bytes d7c60094
+ 00c2afa0 bytes d0c60094
- 00c27698 ["INT_ADD", "register:40f0:8", ["const:c27698:8", "const:4:8"]]
- 00c27698 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c2afd4 ["INT_ADD", "register:40f0:8", ["const:c2afd4:8", "const:4:8"]]
+ 00c2afd4 ["CALL", null, ["callee:00c5cc50:8"]]
- 00c27698 bytes 26c70094
+ 00c2afd4 bytes 1fc70094
- 00c276c8 ["INT_ADD", "register:40f0:8", ["const:c276c8:8", "const:4:8"]]
- 00c276c8 ["CALL", null, ["callee:00c635c0:8"]]
+ 00c2b004 ["INT_ADD", "register:40f0:8", ["const:c2b004:8", "const:4:8"]]
+ 00c2b004 ["CALL", null, ["callee:00c635c0:8"]]
- 00c276c8 bytes 76e10094
+ 00c2b004 bytes 6fe10094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-30404bfa37b11d201e160d8628b0a039"></a>

### [`00c2780c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c2780c.md) → [`00c2b148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b148.md) _ZNSt6__ndk15ctypeIwED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fcb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fcb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c635d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c635d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c27820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c2780c.md#insn-00c27820)
- 新版 [`00c2b15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b148.md#insn-00c2b15c)

~~~diff
- 00c27820 ["INT_ADD", "register:40f0:8", ["const:c27820:8", "const:4:8"]]
- 00c27820 ["CALL", null, ["callee:00c635d0:8"]]
+ 00c2b15c ["INT_ADD", "register:40f0:8", ["const:c2b15c:8", "const:4:8"]]
+ 00c2b15c ["CALL", null, ["callee:00c635d0:8"]]
- 00c27820 bytes 24e10094
+ 00c2b15c bytes 1de10094
~~~


<a id="compare-f03f0c5d5446facf415acd82137be064"></a>

### [`00c27fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27fa8.md) → [`00c2b8e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b8e4.md) _ZNSt6__ndk15ctypeIcED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fce0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63600.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c27fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27fa8.md#insn-00c27fbc)
- 新版 [`00c2b8f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b8e4.md#insn-00c2b8f8)

~~~diff
- 00c27fbc ["INT_ADD", "register:40f0:8", ["const:c27fbc:8", "const:4:8"]]
- 00c27fbc ["CALL", null, ["callee:00c63600:8"]]
+ 00c2b8f8 ["INT_ADD", "register:40f0:8", ["const:c2b8f8:8", "const:4:8"]]
+ 00c2b8f8 ["CALL", null, ["callee:00c63600:8"]]
- 00c27fbc bytes 49df0094
+ 00c2b8f8 bytes 42df0094
~~~


<a id="compare-d64eb76ddd83374f4bb5fc4529d87c7b"></a>

### [`00c28668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28668.md) → [`00c2bfa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2bfa4.md) _ZNSt6__ndk112ctype_bynameIcED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fd10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd10.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63630.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2867c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28668.md#insn-00c2867c)
- 新版 [`00c2bfb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2bfa4.md#insn-00c2bfb8)

~~~diff
- 00c2867c ["INT_ADD", "register:40f0:8", ["const:c2867c:8", "const:4:8"]]
- 00c2867c ["CALL", null, ["callee:00c63630:8"]]
+ 00c2bfb8 ["INT_ADD", "register:40f0:8", ["const:c2bfb8:8", "const:4:8"]]
+ 00c2bfb8 ["CALL", null, ["callee:00c63630:8"]]
- 00c2867c bytes a5dd0094
+ 00c2bfb8 bytes 9edd0094
~~~


<a id="compare-e7ad3d32c0afa248629ad9781820c525"></a>

### [`00c28bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28bc0.md) → [`00c2c4fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c4fc.md) _ZNSt6__ndk112ctype_bynameIwED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63670.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c28bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28bc0.md#insn-00c28bd4)
- 新版 [`00c2c510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c4fc.md#insn-00c2c510)

~~~diff
- 00c28bd4 ["INT_ADD", "register:40f0:8", ["const:c28bd4:8", "const:4:8"]]
- 00c28bd4 ["CALL", null, ["callee:00c63670:8"]]
+ 00c2c510 ["INT_ADD", "register:40f0:8", ["const:c2c510:8", "const:4:8"]]
+ 00c2c510 ["CALL", null, ["callee:00c63670:8"]]
- 00c28bd4 bytes 5fdc0094
+ 00c2c510 bytes 58dc0094
~~~


<a id="compare-572adc8de67ff2fbcb992e0898bd7dde"></a>

### [`00c28bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28bec.md) → [`00c2c528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c528.md) _ZNKSt6__ndk112ctype_bynameIwE5do_isEmw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 10件 [`00c5fcc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fcc0.md) [`00c5fd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd60.md) [`00c5fd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd70.md) [`00c5fd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd80.md) [`00c5fd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd90.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00c635e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c635e0.md) [`00c63680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63680.md) [`00c63690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63690.md) [`00c636a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c636a0.md) [`00c636b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c636b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c28c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28bec.md#insn-00c28c24) · [`00c28c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28bec.md#insn-00c28c3c) · [`00c28c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28bec.md#insn-00c28c70)
- 新版 [`00c2c560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c528.md#insn-00c2c560) · [`00c2c578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c528.md#insn-00c2c578) · [`00c2c5ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c528.md#insn-00c2c5ac)

~~~diff
- 00c28c24 ["INT_ADD", "register:40f0:8", ["const:c28c24:8", "const:4:8"]]
- 00c28c24 ["CALL", null, ["callee:00c63680:8"]]
+ 00c2c560 ["INT_ADD", "register:40f0:8", ["const:c2c560:8", "const:4:8"]]
+ 00c2c560 ["CALL", null, ["callee:00c63680:8"]]
- 00c28c24 bytes 4fdc0094
+ 00c2c560 bytes 48dc0094
- 00c28c3c ["INT_ADD", "register:40f0:8", ["const:c28c3c:8", "const:4:8"]]
- 00c28c3c ["CALL", null, ["callee:00c63690:8"]]
+ 00c2c578 ["INT_ADD", "register:40f0:8", ["const:c2c578:8", "const:4:8"]]
+ 00c2c578 ["CALL", null, ["callee:00c63690:8"]]
- 00c28c3c bytes 4ddc0094
+ 00c2c578 bytes 46dc0094
- 00c28c70 ["INT_ADD", "register:40f0:8", ["const:c28c70:8", "const:4:8"]]
- 00c28c70 ["CALL", null, ["callee:00c636a0:8"]]
+ 00c2c5ac ["INT_ADD", "register:40f0:8", ["const:c2c5ac:8", "const:4:8"]]
+ 00c2c5ac ["CALL", null, ["callee:00c636a0:8"]]
- 00c28c70 bytes 44dc0094
+ 00c2c5ac bytes 3ddc0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c7fe78a79d5a88366fc1fbc20e9ceffa"></a>

### [`00c28edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28edc.md) → [`00c2c818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c818.md) _ZNKSt6__ndk112ctype_bynameIwE10do_scan_isEmPKwS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 10件 [`00c5fcc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fcc0.md) [`00c5fd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd60.md) [`00c5fd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd70.md) [`00c5fd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd80.md) [`00c5fd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd90.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00c635e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c635e0.md) [`00c63680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63680.md) [`00c63690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63690.md) [`00c636a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c636a0.md) [`00c636b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c636b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c28f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28edc.md#insn-00c28f2c) · [`00c28f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28edc.md#insn-00c28f40) · [`00c28f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28edc.md#insn-00c28f54)
- 新版 [`00c2c868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c818.md#insn-00c2c868) · [`00c2c87c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c818.md#insn-00c2c87c) · [`00c2c890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c818.md#insn-00c2c890)

~~~diff
- 00c28f2c ["INT_ADD", "register:40f0:8", ["const:c28f2c:8", "const:4:8"]]
- 00c28f2c ["CALL", null, ["callee:00c63680:8"]]
+ 00c2c868 ["INT_ADD", "register:40f0:8", ["const:c2c868:8", "const:4:8"]]
+ 00c2c868 ["CALL", null, ["callee:00c63680:8"]]
- 00c28f2c bytes 8ddb0094
+ 00c2c868 bytes 86db0094
- 00c28f40 ["INT_ADD", "register:40f0:8", ["const:c28f40:8", "const:4:8"]]
- 00c28f40 ["CALL", null, ["callee:00c63690:8"]]
+ 00c2c87c ["INT_ADD", "register:40f0:8", ["const:c2c87c:8", "const:4:8"]]
+ 00c2c87c ["CALL", null, ["callee:00c63690:8"]]
- 00c28f40 bytes 8cdb0094
+ 00c2c87c bytes 85db0094
- 00c28f54 ["INT_ADD", "register:40f0:8", ["const:c28f54:8", "const:4:8"]]
- 00c28f54 ["CALL", null, ["callee:00c636b0:8"]]
+ 00c2c890 ["INT_ADD", "register:40f0:8", ["const:c2c890:8", "const:4:8"]]
+ 00c2c890 ["CALL", null, ["callee:00c636b0:8"]]
- 00c28f54 bytes 8fdb0094
+ 00c2c890 bytes 88db0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a49dcbf2b9890592ccd1e09729ff1006"></a>

### [`00c2900c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2900c.md) → [`00c2c948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c948.md) _ZNKSt6__ndk112ctype_bynameIwE11do_scan_notEmPKwS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 10件 [`00c5fcc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fcc0.md) [`00c5fd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd60.md) [`00c5fd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd70.md) [`00c5fd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd80.md) [`00c5fd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd90.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00c635e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c635e0.md) [`00c63680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63680.md) [`00c63690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63690.md) [`00c636a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c636a0.md) [`00c636b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c636b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2900c.md#insn-00c29048) · [`00c29070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2900c.md#insn-00c29070) · [`00c29084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2900c.md#insn-00c29084)
- 新版 [`00c2c984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c948.md#insn-00c2c984) · [`00c2c9ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c948.md#insn-00c2c9ac) · [`00c2c9c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c948.md#insn-00c2c9c0)

~~~diff
- 00c29048 ["INT_ADD", "register:40f0:8", ["const:c29048:8", "const:4:8"]]
- 00c29048 ["CALL", null, ["callee:00c63680:8"]]
+ 00c2c984 ["INT_ADD", "register:40f0:8", ["const:c2c984:8", "const:4:8"]]
+ 00c2c984 ["CALL", null, ["callee:00c63680:8"]]
- 00c29048 bytes 46db0094
+ 00c2c984 bytes 3fdb0094
- 00c29070 ["INT_ADD", "register:40f0:8", ["const:c29070:8", "const:4:8"]]
- 00c29070 ["CALL", null, ["callee:00c63690:8"]]
+ 00c2c9ac ["INT_ADD", "register:40f0:8", ["const:c2c9ac:8", "const:4:8"]]
+ 00c2c9ac ["CALL", null, ["callee:00c63690:8"]]
- 00c29070 bytes 40db0094
+ 00c2c9ac bytes 39db0094
- 00c29084 ["INT_ADD", "register:40f0:8", ["const:c29084:8", "const:4:8"]]
- 00c29084 ["CALL", null, ["callee:00c636b0:8"]]
+ 00c2c9c0 ["INT_ADD", "register:40f0:8", ["const:c2c9c0:8", "const:4:8"]]
+ 00c2c9c0 ["CALL", null, ["callee:00c636b0:8"]]
- 00c29084 bytes 43db0094
+ 00c2c9c0 bytes 3cdb0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56a47580ece773be3a4b641f6ef12888"></a>

### [`00c29150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29150.md) → [`00c2ca8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2ca8c.md) _ZNKSt6__ndk112ctype_bynameIwE10do_toupperEPwPKw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5fdf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fdf0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c63710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63710.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29150.md#insn-00c29180)
- 新版 [`00c2cabc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2ca8c.md#insn-00c2cabc)

~~~diff
- 00c29180 ["INT_ADD", "register:40f0:8", ["const:c29180:8", "const:4:8"]]
- 00c29180 ["CALL", null, ["callee:00c63710:8"]]
+ 00c2cabc ["INT_ADD", "register:40f0:8", ["const:c2cabc:8", "const:4:8"]]
+ 00c2cabc ["CALL", null, ["callee:00c63710:8"]]
- 00c29180 bytes 1cdb0094
+ 00c2cabc bytes 15db0094
~~~


<a id="compare-0b625a138a38d2565a78c049b8da2fb8"></a>

### [`00c291c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c291c0.md) → [`00c2cafc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cafc.md) _ZNKSt6__ndk112ctype_bynameIwE10do_tolowerEPwPKw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5fe00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe00.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c63720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63720.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c291f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c291c0.md#insn-00c291f0)
- 新版 [`00c2cb2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cafc.md#insn-00c2cb2c)

~~~diff
- 00c291f0 ["INT_ADD", "register:40f0:8", ["const:c291f0:8", "const:4:8"]]
- 00c291f0 ["CALL", null, ["callee:00c63720:8"]]
+ 00c2cb2c ["INT_ADD", "register:40f0:8", ["const:c2cb2c:8", "const:4:8"]]
+ 00c2cb2c ["CALL", null, ["callee:00c63720:8"]]
- 00c291f0 bytes 04db0094
+ 00c2cb2c bytes fdda0094
~~~


<a id="compare-cc79bf7f59fda002123cf51a2109704b"></a>

### [`00c2921c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2921c.md) → [`00c2cb58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cb58.md) _ZNKSt6__ndk112ctype_bynameIwE8do_widenEc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fe10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe10.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c631c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631c0.md) [`00c63730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63730.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2921c.md#insn-00c29238) · [`00c29248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2921c.md#insn-00c29248) · [`00c29258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2921c.md#insn-00c29258)
- 新版 [`00c2cb74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cb58.md#insn-00c2cb74) · [`00c2cb84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cb58.md#insn-00c2cb84) · [`00c2cb94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cb58.md#insn-00c2cb94)

~~~diff
- 00c29238 ["INT_ADD", "register:40f0:8", ["const:c29238:8", "const:4:8"]]
- 00c29238 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2cb74 ["INT_ADD", "register:40f0:8", ["const:c2cb74:8", "const:4:8"]]
+ 00c2cb74 ["CALL", null, ["callee:00c631c0:8"]]
- 00c29238 bytes 9ad90094
+ 00c2cb74 bytes 93d90094
- 00c29248 ["INT_ADD", "register:40f0:8", ["const:c29248:8", "const:4:8"]]
- 00c29248 ["CALL", null, ["callee:00c63730:8"]]
+ 00c2cb84 ["INT_ADD", "register:40f0:8", ["const:c2cb84:8", "const:4:8"]]
+ 00c2cb84 ["CALL", null, ["callee:00c63730:8"]]
- 00c29248 bytes f2da0094
+ 00c2cb84 bytes ebda0094
- 00c29258 ["INT_ADD", "register:40f0:8", ["const:c29258:8", "const:4:8"]]
- 00c29258 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2cb94 ["INT_ADD", "register:40f0:8", ["const:c2cb94:8", "const:4:8"]]
+ 00c2cb94 ["CALL", null, ["callee:00c631c0:8"]]
- 00c29258 bytes 92d90094
+ 00c2cb94 bytes 8bd90094
~~~


<a id="compare-1850186923f5240cebd95667e2d20a8d"></a>

### [`00c2928c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2928c.md) → [`00c2cbc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cbc8.md) _ZNKSt6__ndk112ctype_bynameIwE8do_widenEPKcS3_Pw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fe10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe10.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c631c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631c0.md) [`00c63730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63730.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c292dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2928c.md#insn-00c292dc) · [`00c292ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2928c.md#insn-00c292ec) · [`00c292fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2928c.md#insn-00c292fc)
- 新版 [`00c2cc18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cbc8.md#insn-00c2cc18) · [`00c2cc28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cbc8.md#insn-00c2cc28) · [`00c2cc38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cbc8.md#insn-00c2cc38)

~~~diff
- 00c292dc ["INT_ADD", "register:40f0:8", ["const:c292dc:8", "const:4:8"]]
- 00c292dc ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2cc18 ["INT_ADD", "register:40f0:8", ["const:c2cc18:8", "const:4:8"]]
+ 00c2cc18 ["CALL", null, ["callee:00c631c0:8"]]
- 00c292dc bytes 71d90094
+ 00c2cc18 bytes 6ad90094
- 00c292ec ["INT_ADD", "register:40f0:8", ["const:c292ec:8", "const:4:8"]]
- 00c292ec ["CALL", null, ["callee:00c63730:8"]]
+ 00c2cc28 ["INT_ADD", "register:40f0:8", ["const:c2cc28:8", "const:4:8"]]
+ 00c2cc28 ["CALL", null, ["callee:00c63730:8"]]
- 00c292ec bytes c9da0094
+ 00c2cc28 bytes c2da0094
- 00c292fc ["INT_ADD", "register:40f0:8", ["const:c292fc:8", "const:4:8"]]
- 00c292fc ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2cc38 ["INT_ADD", "register:40f0:8", ["const:c2cc38:8", "const:4:8"]]
+ 00c2cc38 ["CALL", null, ["callee:00c631c0:8"]]
- 00c292fc bytes 69d90094
+ 00c2cc38 bytes 62d90094
~~~


<a id="compare-9cddccd9892b4e94a381195a56915548"></a>

### [`00c29340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29340.md) → [`00c2cc7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cc7c.md) _ZNKSt6__ndk112ctype_bynameIwE9do_narrowEwc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fe20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c631c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631c0.md) [`00c63740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63740.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29340.md#insn-00c29360) · [`00c29370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29340.md#insn-00c29370) · [`00c29380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29340.md#insn-00c29380)
- 新版 [`00c2cc9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cc7c.md#insn-00c2cc9c) · [`00c2ccac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cc7c.md#insn-00c2ccac) · [`00c2ccbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2cc7c.md#insn-00c2ccbc)

~~~diff
- 00c29360 ["INT_ADD", "register:40f0:8", ["const:c29360:8", "const:4:8"]]
- 00c29360 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2cc9c ["INT_ADD", "register:40f0:8", ["const:c2cc9c:8", "const:4:8"]]
+ 00c2cc9c ["CALL", null, ["callee:00c631c0:8"]]
- 00c29360 bytes 50d90094
+ 00c2cc9c bytes 49d90094
- 00c29370 ["INT_ADD", "register:40f0:8", ["const:c29370:8", "const:4:8"]]
- 00c29370 ["CALL", null, ["callee:00c63740:8"]]
+ 00c2ccac ["INT_ADD", "register:40f0:8", ["const:c2ccac:8", "const:4:8"]]
+ 00c2ccac ["CALL", null, ["callee:00c63740:8"]]
- 00c29370 bytes acda0094
+ 00c2ccac bytes a5da0094
- 00c29380 ["INT_ADD", "register:40f0:8", ["const:c29380:8", "const:4:8"]]
- 00c29380 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2ccbc ["INT_ADD", "register:40f0:8", ["const:c2ccbc:8", "const:4:8"]]
+ 00c2ccbc ["CALL", null, ["callee:00c631c0:8"]]
- 00c29380 bytes 48d90094
+ 00c2ccbc bytes 41d90094
~~~


<a id="compare-82abbeeb1c96e063235831707d4a4dd2"></a>

### [`00c293b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c293b8.md) → [`00c2ccf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2ccf4.md) _ZNKSt6__ndk112ctype_bynameIwE9do_narrowEPKwS3_cPc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fe20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c631c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631c0.md) [`00c63740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63740.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c293b8.md#insn-00c29414) · [`00c29424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c293b8.md#insn-00c29424) · [`00c29434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c293b8.md#insn-00c29434)
- 新版 [`00c2cd50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2ccf4.md#insn-00c2cd50) · [`00c2cd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2ccf4.md#insn-00c2cd60) · [`00c2cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2ccf4.md#insn-00c2cd70)

~~~diff
- 00c29414 ["INT_ADD", "register:40f0:8", ["const:c29414:8", "const:4:8"]]
- 00c29414 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2cd50 ["INT_ADD", "register:40f0:8", ["const:c2cd50:8", "const:4:8"]]
+ 00c2cd50 ["CALL", null, ["callee:00c631c0:8"]]
- 00c29414 bytes 23d90094
+ 00c2cd50 bytes 1cd90094
- 00c29424 ["INT_ADD", "register:40f0:8", ["const:c29424:8", "const:4:8"]]
- 00c29424 ["CALL", null, ["callee:00c63740:8"]]
+ 00c2cd60 ["INT_ADD", "register:40f0:8", ["const:c2cd60:8", "const:4:8"]]
+ 00c2cd60 ["CALL", null, ["callee:00c63740:8"]]
- 00c29424 bytes 7fda0094
+ 00c2cd60 bytes 78da0094
- 00c29434 ["INT_ADD", "register:40f0:8", ["const:c29434:8", "const:4:8"]]
- 00c29434 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c2cd70 ["INT_ADD", "register:40f0:8", ["const:c2cd70:8", "const:4:8"]]
+ 00c2cd70 ["CALL", null, ["callee:00c631c0:8"]]
- 00c29434 bytes 1bd90094
+ 00c2cd70 bytes 14d90094
~~~



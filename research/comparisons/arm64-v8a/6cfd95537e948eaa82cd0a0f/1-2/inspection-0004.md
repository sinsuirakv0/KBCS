# v16.0.4 → v16.1.0 · 要調査の変更候補 (4)

[一覧の目次](README.md)

<a id="compare-af5c1d73fda6f6bbce7ab24f2d08091d"></a>

### [`004806cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004806cc.md) → [`004828fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004828fc.md) FUN_004828fc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a08104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a08/00a08104.md) · 呼出先 3件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f88c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a0b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0b/00a0b29c.md) · 呼出先 3件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561abc.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00480700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004806cc.md#insn-00480700) · [`00480714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004806cc.md#insn-00480714) · [`00480734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004806cc.md#insn-00480734)
- 新版 [`00482930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004828fc.md#insn-00482930) · [`00482944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004828fc.md#insn-00482944) · [`00482964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004828fc.md#insn-00482964)

~~~diff
- 00480700 ["COPY", "register:0:8", ["register:4040:8"]]
- 00480700 ["INT_ADD", "register:40f0:8", ["const:480700:8", "const:4:8"]]
- 00480700 ["CALLIND", null, ["register:0:8"]]
+ 00482930 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00482930 ["INT_ADD", "register:40f0:8", ["const:482930:8", "const:4:8"]]
+ 00482930 ["CALLIND", null, ["register:0:8"]]
- 00480700 bytes 00013fd6
+ 00482930 bytes 00013fd6
- 00480714 ["INT_ADD", "register:40f0:8", ["const:480714:8", "const:4:8"]]
- 00480714 ["CALL", null, ["callee:00561a64:8"]]
+ 00482944 ["INT_ADD", "register:40f0:8", ["const:482944:8", "const:4:8"]]
+ 00482944 ["CALL", null, ["callee:00561a64:8"]]
- 00480714 bytes 487c0394
+ 00482944 bytes 487c0394
- 00480734 ["INT_ADD", "register:40f0:8", ["const:480734:8", "const:4:8"]]
- 00480734 ["CALL", null, ["callee:00561abc:8"]]
+ 00482964 ["INT_ADD", "register:40f0:8", ["const:482964:8", "const:4:8"]]
+ 00482964 ["CALL", null, ["callee:00561abc:8"]]
- 00480734 bytes 567c0394
+ 00482964 bytes 567c0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd0ea35bd2b4625dd6b1971d40b885d6"></a>

### [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md) → [`00482990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md) FUN_00482990

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 37件 [`005b9e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e50.md) [`005e0474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e0474.md) [`005e04b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e04b8.md) [`005e0564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e0564.md) [`005e05fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e05fc.md) · 呼出先 3件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8a8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 37件 [`005bc07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc07c.md) [`005e26a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e26a0.md) [`005e26e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e26e4.md) [`005e2790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e2790.md) [`005e2828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e2828.md) · 呼出先 3件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561ad8.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00480794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md#insn-00480794) · [`004807a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md#insn-004807a8) · [`004807c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md#insn-004807c8)
- 新版 [`004829c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md#insn-004829c4) · [`004829d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md#insn-004829d8) · [`004829f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md#insn-004829f8)

~~~diff
- 00480794 ["COPY", "register:0:8", ["register:4040:8"]]
- 00480794 ["INT_ADD", "register:40f0:8", ["const:480794:8", "const:4:8"]]
- 00480794 ["CALLIND", null, ["register:0:8"]]
+ 004829c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004829c4 ["INT_ADD", "register:40f0:8", ["const:4829c4:8", "const:4:8"]]
+ 004829c4 ["CALLIND", null, ["register:0:8"]]
- 00480794 bytes 00013fd6
+ 004829c4 bytes 00013fd6
- 004807a8 ["INT_ADD", "register:40f0:8", ["const:4807a8:8", "const:4:8"]]
- 004807a8 ["CALL", null, ["callee:00561a64:8"]]
+ 004829d8 ["INT_ADD", "register:40f0:8", ["const:4829d8:8", "const:4:8"]]
+ 004829d8 ["CALL", null, ["callee:00561a64:8"]]
- 004807a8 bytes 237c0394
+ 004829d8 bytes 237c0394
- 004807c8 ["INT_ADD", "register:40f0:8", ["const:4807c8:8", "const:4:8"]]
- 004807c8 ["CALL", null, ["callee:00561ad8:8"]]
+ 004829f8 ["INT_ADD", "register:40f0:8", ["const:4829f8:8", "const:4:8"]]
+ 004829f8 ["CALL", null, ["callee:00561ad8:8"]]
- 004807c8 bytes 387c0394
+ 004829f8 bytes 387c0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e65ce18e48740fe20fdf7c639bcd519e"></a>

### [`004807f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004807f4.md) → [`00482a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482a24.md) FUN_00482a24

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a08104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a08/00a08104.md) · 呼出先 3件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8a8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a0b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0b/00a0b29c.md) · 呼出先 3件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561ad8.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00480828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004807f4.md#insn-00480828) · [`0048083c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004807f4.md#insn-0048083c) · [`0048085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004807f4.md#insn-0048085c)
- 新版 [`00482a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482a24.md#insn-00482a58) · [`00482a6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482a24.md#insn-00482a6c) · [`00482a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482a24.md#insn-00482a8c)

~~~diff
- 00480828 ["COPY", "register:0:8", ["register:4040:8"]]
- 00480828 ["INT_ADD", "register:40f0:8", ["const:480828:8", "const:4:8"]]
- 00480828 ["CALLIND", null, ["register:0:8"]]
+ 00482a58 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00482a58 ["INT_ADD", "register:40f0:8", ["const:482a58:8", "const:4:8"]]
+ 00482a58 ["CALLIND", null, ["register:0:8"]]
- 00480828 bytes 00013fd6
+ 00482a58 bytes 00013fd6
- 0048083c ["INT_ADD", "register:40f0:8", ["const:48083c:8", "const:4:8"]]
- 0048083c ["CALL", null, ["callee:00561a64:8"]]
+ 00482a6c ["INT_ADD", "register:40f0:8", ["const:482a6c:8", "const:4:8"]]
+ 00482a6c ["CALL", null, ["callee:00561a64:8"]]
- 0048083c bytes fe7b0394
+ 00482a6c bytes fe7b0394
- 0048085c ["INT_ADD", "register:40f0:8", ["const:48085c:8", "const:4:8"]]
- 0048085c ["CALL", null, ["callee:00561ad8:8"]]
+ 00482a8c ["INT_ADD", "register:40f0:8", ["const:482a8c:8", "const:4:8"]]
+ 00482a8c ["CALL", null, ["callee:00561ad8:8"]]
- 0048085c bytes 137c0394
+ 00482a8c bytes 137c0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-328bcf3c1e8a54acb3d5265584dc4dc5"></a>

### [`00480888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480888.md) → [`00482ab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ab8.md) FUN_00482ab8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0083a748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083a/0083a748.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0083ce18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083c/0083ce18.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004808bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480888.md#insn-004808bc) · [`004808ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480888.md#insn-004808ec) · [`00480920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480888.md#insn-00480920)
- 新版 [`00482aec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ab8.md#insn-00482aec) · [`00482b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ab8.md#insn-00482b1c) · [`00482b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ab8.md#insn-00482b50)

~~~diff
- 004808bc ["COPY", "register:0:8", ["register:4040:8"]]
- 004808bc ["INT_ADD", "register:40f0:8", ["const:4808bc:8", "const:4:8"]]
- 004808bc ["CALLIND", null, ["register:0:8"]]
+ 00482aec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00482aec ["INT_ADD", "register:40f0:8", ["const:482aec:8", "const:4:8"]]
+ 00482aec ["CALLIND", null, ["register:0:8"]]
- 004808bc bytes 00013fd6
+ 00482aec bytes 00013fd6
- 004808ec ["COPY", "register:0:8", ["register:4040:8"]]
- 004808ec ["INT_ADD", "register:40f0:8", ["const:4808ec:8", "const:4:8"]]
- 004808ec ["CALLIND", null, ["register:0:8"]]
+ 00482b1c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00482b1c ["INT_ADD", "register:40f0:8", ["const:482b1c:8", "const:4:8"]]
+ 00482b1c ["CALLIND", null, ["register:0:8"]]
- 004808ec bytes 00013fd6
+ 00482b1c bytes 00013fd6
- 00480920 ["COPY", "register:0:8", ["register:4040:8"]]
- 00480920 ["INT_ADD", "register:40f0:8", ["const:480920:8", "const:4:8"]]
- 00480920 ["CALLIND", null, ["register:0:8"]]
+ 00482b50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00482b50 ["INT_ADD", "register:40f0:8", ["const:482b50:8", "const:4:8"]]
+ 00482b50 ["CALLIND", null, ["register:0:8"]]
- 00480920 bytes 00013fd6
+ 00482b50 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-63cb3f4ad528f56a40d5f71d3b134573"></a>

### [`00480998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480998.md) → [`00482bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482bc8.md) FUN_00482bc8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a08104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a08/00a08104.md) · 呼出先 3件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8c8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a0b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0b/00a0b29c.md) · 呼出先 3件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561af8.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004809cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480998.md#insn-004809cc) · [`004809e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480998.md#insn-004809e0) · [`00480a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480998.md#insn-00480a00)
- 新版 [`00482bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482bc8.md#insn-00482bfc) · [`00482c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482bc8.md#insn-00482c10) · [`00482c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482bc8.md#insn-00482c30)

~~~diff
- 004809cc ["COPY", "register:0:8", ["register:4040:8"]]
- 004809cc ["INT_ADD", "register:40f0:8", ["const:4809cc:8", "const:4:8"]]
- 004809cc ["CALLIND", null, ["register:0:8"]]
+ 00482bfc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00482bfc ["INT_ADD", "register:40f0:8", ["const:482bfc:8", "const:4:8"]]
+ 00482bfc ["CALLIND", null, ["register:0:8"]]
- 004809cc bytes 00013fd6
+ 00482bfc bytes 00013fd6
- 004809e0 ["INT_ADD", "register:40f0:8", ["const:4809e0:8", "const:4:8"]]
- 004809e0 ["CALL", null, ["callee:00561a64:8"]]
+ 00482c10 ["INT_ADD", "register:40f0:8", ["const:482c10:8", "const:4:8"]]
+ 00482c10 ["CALL", null, ["callee:00561a64:8"]]
- 004809e0 bytes 957b0394
+ 00482c10 bytes 957b0394
- 00480a00 ["INT_ADD", "register:40f0:8", ["const:480a00:8", "const:4:8"]]
- 00480a00 ["CALL", null, ["callee:00561af8:8"]]
+ 00482c30 ["INT_ADD", "register:40f0:8", ["const:482c30:8", "const:4:8"]]
+ 00482c30 ["CALL", null, ["callee:00561af8:8"]]
- 00480a00 bytes b27b0394
+ 00482c30 bytes b27b0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-92011d649c3f340978bc8accdba369af"></a>

### [`00480a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480a2c.md) → [`00482c5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482c5c.md) FUN_00482c5c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a1bab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1bab8.md) · 呼出先 3件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8b8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a1ec60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ec60.md) · 呼出先 3件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561ae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561ae8.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00480a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480a2c.md#insn-00480a60) · [`00480a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480a2c.md#insn-00480a78) · [`00480a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480a2c.md#insn-00480a88)
- 新版 [`00482c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482c5c.md#insn-00482c90) · [`00482ca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482c5c.md#insn-00482ca8) · [`00482cb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482c5c.md#insn-00482cb8)

~~~diff
- 00480a60 ["COPY", "register:0:8", ["register:4040:8"]]
- 00480a60 ["INT_ADD", "register:40f0:8", ["const:480a60:8", "const:4:8"]]
- 00480a60 ["CALLIND", null, ["register:0:8"]]
+ 00482c90 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00482c90 ["INT_ADD", "register:40f0:8", ["const:482c90:8", "const:4:8"]]
+ 00482c90 ["CALLIND", null, ["register:0:8"]]
- 00480a60 bytes 00013fd6
+ 00482c90 bytes 00013fd6
- 00480a78 ["INT_ADD", "register:40f0:8", ["const:480a78:8", "const:4:8"]]
- 00480a78 ["CALL", null, ["callee:00561a64:8"]]
+ 00482ca8 ["INT_ADD", "register:40f0:8", ["const:482ca8:8", "const:4:8"]]
+ 00482ca8 ["CALL", null, ["callee:00561a64:8"]]
- 00480a78 bytes 6f7b0394
+ 00482ca8 bytes 6f7b0394
- 00480a88 ["INT_ADD", "register:40f0:8", ["const:480a88:8", "const:4:8"]]
- 00480a88 ["CALL", null, ["callee:00561ae8:8"]]
+ 00482cb8 ["INT_ADD", "register:40f0:8", ["const:482cb8:8", "const:4:8"]]
+ 00482cb8 ["CALL", null, ["callee:00561ae8:8"]]
- 00480a88 bytes 8c7b0394
+ 00482cb8 bytes 8c7b0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29deb2684298950a480fbad20eb42e23"></a>

### [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md) → [`00482ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ce4.md) FUN_00482ce4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 27件 [`005b9e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e50.md) [`00675f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00675/00675f94.md) [`006db480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db480.md) [`0072f13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072f/0072f13c.md) [`00732d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00732/00732d58.md) · 呼出先 3件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8d8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 27件 [`005bc07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc07c.md) [`00677fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00677/00677fd8.md) [`006dd564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006dd/006dd564.md) [`00731258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00731/00731258.md) [`00734e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00734/00734e74.md) · 呼出先 3件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561b08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561b08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00480ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md#insn-00480ae8) · [`00480b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md#insn-00480b00) · [`00480b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md#insn-00480b10)
- 新版 [`00482d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ce4.md#insn-00482d18) · [`00482d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ce4.md#insn-00482d30) · [`00482d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ce4.md#insn-00482d40)

~~~diff
- 00480ae8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00480ae8 ["INT_ADD", "register:40f0:8", ["const:480ae8:8", "const:4:8"]]
- 00480ae8 ["CALLIND", null, ["register:0:8"]]
+ 00482d18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00482d18 ["INT_ADD", "register:40f0:8", ["const:482d18:8", "const:4:8"]]
+ 00482d18 ["CALLIND", null, ["register:0:8"]]
- 00480ae8 bytes 00013fd6
+ 00482d18 bytes 00013fd6
- 00480b00 ["INT_ADD", "register:40f0:8", ["const:480b00:8", "const:4:8"]]
- 00480b00 ["CALL", null, ["callee:00561a64:8"]]
+ 00482d30 ["INT_ADD", "register:40f0:8", ["const:482d30:8", "const:4:8"]]
+ 00482d30 ["CALL", null, ["callee:00561a64:8"]]
- 00480b00 bytes 4d7b0394
+ 00482d30 bytes 4d7b0394
- 00480b10 ["INT_ADD", "register:40f0:8", ["const:480b10:8", "const:4:8"]]
- 00480b10 ["CALL", null, ["callee:00561b08:8"]]
+ 00482d40 ["INT_ADD", "register:40f0:8", ["const:482d40:8", "const:4:8"]]
+ 00482d40 ["CALL", null, ["callee:00561b08:8"]]
- 00480b10 bytes 727b0394
+ 00482d40 bytes 727b0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62008bfa4bba81c55554cff4368da744"></a>

### [`00480b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480b3c.md) → [`00482d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482d6c.md) FUN_00482d6c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`007384f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/007384f8.md) [`007a05a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a05a8.md) [`009827a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/009827a8.md) [`009aa7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa7ac.md) [`00a08104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a08/00a08104.md) · 呼出先 5件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8a8.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 6件 [`0073a610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073a610.md) [`007a2800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2800.md) [`00985984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00985/00985984.md) [`009ad8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ad/009ad8f0.md) [`00a0b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0b/00a0b29c.md) · 呼出先 5件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561ad8.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00480b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480b3c.md#insn-00480b78) · [`00480b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480b3c.md#insn-00480b8c) · [`00480b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480b3c.md#insn-00480b9c)
- 新版 [`00482da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482d6c.md#insn-00482da8) · [`00482dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482d6c.md#insn-00482dbc) · [`00482dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482d6c.md#insn-00482dcc)

~~~diff
- 00480b78 ["COPY", "register:0:8", ["register:4048:8"]]
- 00480b78 ["INT_ADD", "register:40f0:8", ["const:480b78:8", "const:4:8"]]
- 00480b78 ["CALLIND", null, ["register:0:8"]]
+ 00482da8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00482da8 ["INT_ADD", "register:40f0:8", ["const:482da8:8", "const:4:8"]]
+ 00482da8 ["CALLIND", null, ["register:0:8"]]
- 00480b78 bytes 20013fd6
+ 00482da8 bytes 20013fd6
- 00480b8c ["INT_ADD", "register:40f0:8", ["const:480b8c:8", "const:4:8"]]
- 00480b8c ["CALL", null, ["callee:00561a64:8"]]
+ 00482dbc ["INT_ADD", "register:40f0:8", ["const:482dbc:8", "const:4:8"]]
+ 00482dbc ["CALL", null, ["callee:00561a64:8"]]
- 00480b8c bytes 2a7b0394
+ 00482dbc bytes 2a7b0394
- 00480b9c ["INT_ADD", "register:40f0:8", ["const:480b9c:8", "const:4:8"]]
- 00480b9c ["CALL", null, ["callee:00561ad8:8"]]
+ 00482dcc ["INT_ADD", "register:40f0:8", ["const:482dcc:8", "const:4:8"]]
+ 00482dcc ["CALL", null, ["callee:00561ad8:8"]]
- 00480b9c bytes 437b0394
+ 00482dcc bytes 437b0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2fc62cc3ad8f8411c37050de592af108"></a>

### [`00480c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480c6c.md) → [`00482e9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482e9c.md) FUN_00482e9c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`007a05a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a05a8.md) [`00a08104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a08/00a08104.md) · 呼出先 4件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8a8.md) [`00597ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`007a2800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2800.md) [`00a0b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0b/00a0b29c.md) · 呼出先 4件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561ad8.md) [`00599d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599d18.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00480cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480c6c.md#insn-00480cb4) · [`00480cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480c6c.md#insn-00480cc8) · [`00480cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480c6c.md#insn-00480cd8)
- 新版 [`00482ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482e9c.md#insn-00482ee4) · [`00482ef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482e9c.md#insn-00482ef8) · [`00482f08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482e9c.md#insn-00482f08)

~~~diff
- 00480cb4 ["COPY", "register:0:8", ["register:4048:8"]]
- 00480cb4 ["INT_ADD", "register:40f0:8", ["const:480cb4:8", "const:4:8"]]
- 00480cb4 ["CALLIND", null, ["register:0:8"]]
+ 00482ee4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00482ee4 ["INT_ADD", "register:40f0:8", ["const:482ee4:8", "const:4:8"]]
+ 00482ee4 ["CALLIND", null, ["register:0:8"]]
- 00480cb4 bytes 20013fd6
+ 00482ee4 bytes 20013fd6
- 00480cc8 ["INT_ADD", "register:40f0:8", ["const:480cc8:8", "const:4:8"]]
- 00480cc8 ["CALL", null, ["callee:00561a64:8"]]
+ 00482ef8 ["INT_ADD", "register:40f0:8", ["const:482ef8:8", "const:4:8"]]
+ 00482ef8 ["CALL", null, ["callee:00561a64:8"]]
- 00480cc8 bytes db7a0394
+ 00482ef8 bytes db7a0394
- 00480cd8 ["INT_ADD", "register:40f0:8", ["const:480cd8:8", "const:4:8"]]
- 00480cd8 ["CALL", null, ["callee:00561ad8:8"]]
+ 00482f08 ["INT_ADD", "register:40f0:8", ["const:482f08:8", "const:4:8"]]
+ 00482f08 ["CALL", null, ["callee:00561ad8:8"]]
- 00480cd8 bytes f47a0394
+ 00482f08 bytes f47a0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7cb5025efca95c56c00e552b4a993285"></a>

### [`00480ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md) → [`004830d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004830d8.md) FUN_004830d8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 21件 [`005c11c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c11c4.md) [`0066b8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066b/0066b8ec.md) [`006db430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db430.md) [`007389e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/007389e4.md) [`00745848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00745/00745848.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 21件 [`005c33f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c33f0.md) [`0066d938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066d/0066d938.md) [`006dd514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006dd/006dd514.md) [`0073aafc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073aafc.md) [`0074795c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00747/0074795c.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00480ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md#insn-00480ed8) · [`00480efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md#insn-00480efc)
- 新版 [`00483108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004830d8.md#insn-00483108) · [`0048312c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004830d8.md#insn-0048312c)

~~~diff
- 00480ed8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00480ed8 ["INT_ADD", "register:40f0:8", ["const:480ed8:8", "const:4:8"]]
- 00480ed8 ["CALLIND", null, ["register:0:8"]]
+ 00483108 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00483108 ["INT_ADD", "register:40f0:8", ["const:483108:8", "const:4:8"]]
+ 00483108 ["CALLIND", null, ["register:0:8"]]
- 00480ed8 bytes 00013fd6
+ 00483108 bytes 00013fd6
- 00480efc ["INT_ADD", "register:40f0:8", ["const:480efc:8", "const:4:8"]]
- 00480efc ["CALL", null, ["callee:00c5cb30:8"]]
+ 0048312c ["INT_ADD", "register:40f0:8", ["const:48312c:8", "const:4:8"]]
+ 0048312c ["CALL", null, ["callee:00c5cb30:8"]]
- 00480efc bytes c5601f94
+ 0048312c bytes 81661f94
~~~


<a id="compare-0524cef01e8f039e56824a298d513394"></a>

### [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) → [`00483130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483130.md) FUN_00483130

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 27件 [`005c11c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c11c4.md) [`006762d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/006762d0.md) [`006a5188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a5188.md) [`006db430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db430.md) [`007389e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/007389e4.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 27件 [`005c33f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c33f0.md) [`00678314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678314.md) [`006a71c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a7/006a71c0.md) [`006dd514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006dd/006dd514.md) [`0073aafc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073aafc.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00480f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md#insn-00480f30) · [`00480f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md#insn-00480f54)
- 新版 [`00483160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483130.md#insn-00483160) · [`00483184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483130.md#insn-00483184)

~~~diff
- 00480f30 ["COPY", "register:0:8", ["register:4040:8"]]
- 00480f30 ["INT_ADD", "register:40f0:8", ["const:480f30:8", "const:4:8"]]
- 00480f30 ["CALLIND", null, ["register:0:8"]]
+ 00483160 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00483160 ["INT_ADD", "register:40f0:8", ["const:483160:8", "const:4:8"]]
+ 00483160 ["CALLIND", null, ["register:0:8"]]
- 00480f30 bytes 00013fd6
+ 00483160 bytes 00013fd6
- 00480f54 ["INT_ADD", "register:40f0:8", ["const:480f54:8", "const:4:8"]]
- 00480f54 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00483184 ["INT_ADD", "register:40f0:8", ["const:483184:8", "const:4:8"]]
+ 00483184 ["CALL", null, ["callee:00c5cb30:8"]]
- 00480f54 bytes af601f94
+ 00483184 bytes 6b661f94
~~~


<a id="compare-b0468aa306bdc9935e22422300df03f1"></a>

### [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md) → [`00483188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483188.md) FUN_00483188

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 23件 [`0066b8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066b/0066b8ec.md) [`0066bda4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066b/0066bda4.md) [`006a5188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a5188.md) [`006dcac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006dc/006dcac0.md) [`007389e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/007389e4.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 24件 [`0066d938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066d/0066d938.md) [`0066ddf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066d/0066ddf0.md) [`006a71c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a7/006a71c0.md) [`006deba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006de/006deba4.md) [`0073aafc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073aafc.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00480f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md#insn-00480f88) · [`00480fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md#insn-00480fac)
- 新版 [`004831b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483188.md#insn-004831b8) · [`004831dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483188.md#insn-004831dc)

~~~diff
- 00480f88 ["COPY", "register:0:8", ["register:4040:8"]]
- 00480f88 ["INT_ADD", "register:40f0:8", ["const:480f88:8", "const:4:8"]]
- 00480f88 ["CALLIND", null, ["register:0:8"]]
+ 004831b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004831b8 ["INT_ADD", "register:40f0:8", ["const:4831b8:8", "const:4:8"]]
+ 004831b8 ["CALLIND", null, ["register:0:8"]]
- 00480f88 bytes 00013fd6
+ 004831b8 bytes 00013fd6
- 00480fac ["INT_ADD", "register:40f0:8", ["const:480fac:8", "const:4:8"]]
- 00480fac ["CALL", null, ["callee:00c5cb30:8"]]
+ 004831dc ["INT_ADD", "register:40f0:8", ["const:4831dc:8", "const:4:8"]]
+ 004831dc ["CALL", null, ["callee:00c5cb30:8"]]
- 00480fac bytes 99601f94
+ 004831dc bytes 55661f94
~~~


<a id="compare-98808f56d8cab355343e1998058540c3"></a>

### [`00480fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480fb0.md) → [`004831e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004831e0.md) FUN_004831e0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00480fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480fb0.md#insn-00480fe0) · [`00481004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480fb0.md#insn-00481004)
- 新版 [`00483210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004831e0.md#insn-00483210) · [`00483234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004831e0.md#insn-00483234)

~~~diff
- 00480fe0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00480fe0 ["INT_ADD", "register:40f0:8", ["const:480fe0:8", "const:4:8"]]
- 00480fe0 ["CALLIND", null, ["register:0:8"]]
+ 00483210 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00483210 ["INT_ADD", "register:40f0:8", ["const:483210:8", "const:4:8"]]
+ 00483210 ["CALLIND", null, ["register:0:8"]]
- 00480fe0 bytes 00013fd6
+ 00483210 bytes 00013fd6
- 00481004 ["INT_ADD", "register:40f0:8", ["const:481004:8", "const:4:8"]]
- 00481004 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00483234 ["INT_ADD", "register:40f0:8", ["const:483234:8", "const:4:8"]]
+ 00483234 ["CALL", null, ["callee:00c5cb30:8"]]
- 00481004 bytes 83601f94
+ 00483234 bytes 3f661f94
~~~


<a id="compare-0c1d35330f3d0fe0d13fe034c8fed0a9"></a>

### [`00481008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481008.md) → [`00483238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483238.md) FUN_00483238

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00481038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481008.md#insn-00481038) · [`0048105c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481008.md#insn-0048105c)
- 新版 [`00483268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483238.md#insn-00483268) · [`0048328c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483238.md#insn-0048328c)

~~~diff
- 00481038 ["COPY", "register:0:8", ["register:4040:8"]]
- 00481038 ["INT_ADD", "register:40f0:8", ["const:481038:8", "const:4:8"]]
- 00481038 ["CALLIND", null, ["register:0:8"]]
+ 00483268 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00483268 ["INT_ADD", "register:40f0:8", ["const:483268:8", "const:4:8"]]
+ 00483268 ["CALLIND", null, ["register:0:8"]]
- 00481038 bytes 00013fd6
+ 00483268 bytes 00013fd6
- 0048105c ["INT_ADD", "register:40f0:8", ["const:48105c:8", "const:4:8"]]
- 0048105c ["CALL", null, ["callee:00c5cb30:8"]]
+ 0048328c ["INT_ADD", "register:40f0:8", ["const:48328c:8", "const:4:8"]]
+ 0048328c ["CALL", null, ["callee:00c5cb30:8"]]
- 0048105c bytes 6d601f94
+ 0048328c bytes 29661f94
~~~


<a id="compare-48a6c3442167d87e9cc404fcac0e28e0"></a>

### [`00481060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481060.md) → [`00483290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483290.md) FUN_00483290

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`0072f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072f/0072f380.md) [`00732f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00732/00732f10.md) [`007389e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/007389e4.md) [`00a160f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a16/00a160f4.md) [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 5件 [`0073149c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00731/0073149c.md) [`0073502c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00735/0073502c.md) [`0073aafc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073aafc.md) [`00a1929c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a19/00a1929c.md) [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00481090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481060.md#insn-00481090) · [`004810b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481060.md#insn-004810b4)
- 新版 [`004832c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483290.md#insn-004832c0) · [`004832e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483290.md#insn-004832e4)

~~~diff
- 00481090 ["COPY", "register:0:8", ["register:4040:8"]]
- 00481090 ["INT_ADD", "register:40f0:8", ["const:481090:8", "const:4:8"]]
- 00481090 ["CALLIND", null, ["register:0:8"]]
+ 004832c0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004832c0 ["INT_ADD", "register:40f0:8", ["const:4832c0:8", "const:4:8"]]
+ 004832c0 ["CALLIND", null, ["register:0:8"]]
- 00481090 bytes 00013fd6
+ 004832c0 bytes 00013fd6
- 004810b4 ["INT_ADD", "register:40f0:8", ["const:4810b4:8", "const:4:8"]]
- 004810b4 ["CALL", null, ["callee:00c5cb30:8"]]
+ 004832e4 ["INT_ADD", "register:40f0:8", ["const:4832e4:8", "const:4:8"]]
+ 004832e4 ["CALL", null, ["callee:00c5cb30:8"]]
- 004810b4 bytes 57601f94
+ 004832e4 bytes 13661f94
~~~


<a id="compare-d180500e0c299115fafcda4a8b69826a"></a>

### [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md) → [`004832e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004832e8.md) FUN_004832e8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 32件 [`005b9e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e0c.md) [`0066b8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066b/0066b8ec.md) [`006db430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db430.md) [`0072f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072f/0072f380.md) [`00732f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00732/00732f10.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 32件 [`005bc038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc038.md) [`0066d938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066d/0066d938.md) [`006dd514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006dd/006dd514.md) [`0073149c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00731/0073149c.md) [`0073502c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00735/0073502c.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004810e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md#insn-004810e8) · [`0048110c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md#insn-0048110c)
- 新版 [`00483318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004832e8.md#insn-00483318) · [`0048333c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004832e8.md#insn-0048333c)

~~~diff
- 004810e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004810e8 ["INT_ADD", "register:40f0:8", ["const:4810e8:8", "const:4:8"]]
- 004810e8 ["CALLIND", null, ["register:0:8"]]
+ 00483318 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00483318 ["INT_ADD", "register:40f0:8", ["const:483318:8", "const:4:8"]]
+ 00483318 ["CALLIND", null, ["register:0:8"]]
- 004810e8 bytes 00013fd6
+ 00483318 bytes 00013fd6
- 0048110c ["INT_ADD", "register:40f0:8", ["const:48110c:8", "const:4:8"]]
- 0048110c ["CALL", null, ["callee:00c5cb30:8"]]
+ 0048333c ["INT_ADD", "register:40f0:8", ["const:48333c:8", "const:4:8"]]
+ 0048333c ["CALL", null, ["callee:00c5cb30:8"]]
- 0048110c bytes 41601f94
+ 0048333c bytes fd651f94
~~~


<a id="compare-938e0ba63a4185f48b364f930ae06b2f"></a>

### [`00481110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481110.md) → [`00483340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483340.md) FUN_00483340

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00a160f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a16/00a160f4.md) [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 3件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f88c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00a1929c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a19/00a1929c.md) [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 3件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561abc.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048113c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481110.md#insn-0048113c) · [`0048114c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481110.md#insn-0048114c) · [`0048116c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481110.md#insn-0048116c)
- 新版 [`0048336c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483340.md#insn-0048336c) · [`0048337c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483340.md#insn-0048337c) · [`0048339c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483340.md#insn-0048339c)

~~~diff
- 0048113c ["INT_ADD", "register:40f0:8", ["const:48113c:8", "const:4:8"]]
- 0048113c ["CALL", null, ["callee:00561a64:8"]]
+ 0048336c ["INT_ADD", "register:40f0:8", ["const:48336c:8", "const:4:8"]]
+ 0048336c ["CALL", null, ["callee:00561a64:8"]]
- 0048113c bytes be790394
+ 0048336c bytes be790394
- 0048114c ["INT_ADD", "register:40f0:8", ["const:48114c:8", "const:4:8"]]
- 0048114c ["CALL", null, ["callee:00561abc:8"]]
+ 0048337c ["INT_ADD", "register:40f0:8", ["const:48337c:8", "const:4:8"]]
+ 0048337c ["CALL", null, ["callee:00561abc:8"]]
- 0048114c bytes d0790394
+ 0048337c bytes d0790394
- 0048116c ["COPY", "register:0:8", ["register:4040:8"]]
- 0048116c ["INT_ADD", "register:40f0:8", ["const:48116c:8", "const:4:8"]]
- 0048116c ["CALLIND", null, ["register:0:8"]]
+ 0048339c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048339c ["INT_ADD", "register:40f0:8", ["const:48339c:8", "const:4:8"]]
+ 0048339c ["CALLIND", null, ["register:0:8"]]
- 0048116c bytes 00013fd6
+ 0048339c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5128268a2a5ba41e272f81aa4c4451ca"></a>

### [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md) → [`004833c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md) FUN_004833c8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 30件 [`005b9e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e0c.md) [`005e0508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e0508.md) [`005e05a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e05a8.md) [`005e0654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e0654.md) [`006dcac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006dc/006dcac0.md) · 呼出先 3件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8a8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 30件 [`005bc038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc038.md) [`005e2734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e2734.md) [`005e27d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e27d4.md) [`005e2880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e2880.md) [`006deba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006de/006deba4.md) · 呼出先 3件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561ad8.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004811c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md#insn-004811c4) · [`004811d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md#insn-004811d4) · [`004811f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md#insn-004811f4)
- 新版 [`004833f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md#insn-004833f4) · [`00483404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md#insn-00483404) · [`00483424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md#insn-00483424)

~~~diff
- 004811c4 ["INT_ADD", "register:40f0:8", ["const:4811c4:8", "const:4:8"]]
- 004811c4 ["CALL", null, ["callee:00561a64:8"]]
+ 004833f4 ["INT_ADD", "register:40f0:8", ["const:4833f4:8", "const:4:8"]]
+ 004833f4 ["CALL", null, ["callee:00561a64:8"]]
- 004811c4 bytes 9c790394
+ 004833f4 bytes 9c790394
- 004811d4 ["INT_ADD", "register:40f0:8", ["const:4811d4:8", "const:4:8"]]
- 004811d4 ["CALL", null, ["callee:00561ad8:8"]]
+ 00483404 ["INT_ADD", "register:40f0:8", ["const:483404:8", "const:4:8"]]
+ 00483404 ["CALL", null, ["callee:00561ad8:8"]]
- 004811d4 bytes b5790394
+ 00483404 bytes b5790394
- 004811f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004811f4 ["INT_ADD", "register:40f0:8", ["const:4811f4:8", "const:4:8"]]
- 004811f4 ["CALLIND", null, ["register:0:8"]]
+ 00483424 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00483424 ["INT_ADD", "register:40f0:8", ["const:483424:8", "const:4:8"]]
+ 00483424 ["CALLIND", null, ["register:0:8"]]
- 004811f4 bytes 00013fd6
+ 00483424 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e552433633e69975e6d49a2894f50a07"></a>

### [`00481220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481220.md) → [`00483450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483450.md) FUN_00483450

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a160f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a16/00a160f4.md) · 呼出先 3件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a1929c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a19/00a1929c.md) · 呼出先 3件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561ae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048124c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481220.md#insn-0048124c) · [`0048125c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481220.md#insn-0048125c) · [`0048127c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481220.md#insn-0048127c)
- 新版 [`0048347c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483450.md#insn-0048347c) · [`0048348c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483450.md#insn-0048348c) · [`004834ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483450.md#insn-004834ac)

~~~diff
- 0048124c ["INT_ADD", "register:40f0:8", ["const:48124c:8", "const:4:8"]]
- 0048124c ["CALL", null, ["callee:00561a64:8"]]
+ 0048347c ["INT_ADD", "register:40f0:8", ["const:48347c:8", "const:4:8"]]
+ 0048347c ["CALL", null, ["callee:00561a64:8"]]
- 0048124c bytes 7a790394
+ 0048347c bytes 7a790394
- 0048125c ["INT_ADD", "register:40f0:8", ["const:48125c:8", "const:4:8"]]
- 0048125c ["CALL", null, ["callee:00561ae0:8"]]
+ 0048348c ["INT_ADD", "register:40f0:8", ["const:48348c:8", "const:4:8"]]
+ 0048348c ["CALL", null, ["callee:00561ae0:8"]]
- 0048125c bytes 95790394
+ 0048348c bytes 95790394
- 0048127c ["COPY", "register:0:8", ["register:4040:8"]]
- 0048127c ["INT_ADD", "register:40f0:8", ["const:48127c:8", "const:4:8"]]
- 0048127c ["CALLIND", null, ["register:0:8"]]
+ 004834ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 004834ac ["INT_ADD", "register:40f0:8", ["const:4834ac:8", "const:4:8"]]
+ 004834ac ["CALLIND", null, ["register:0:8"]]
- 0048127c bytes 00013fd6
+ 004834ac bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e7e0a72dfdd959366b2a6aa0f203759"></a>

### [`004812a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004812a8.md) → [`004834d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004834d8.md) FUN_004834d8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0083a948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083a/0083a948.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0083d018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d018.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00481340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004812a8.md#insn-00481340) · [`00481374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004812a8.md#insn-00481374)
- 新版 [`00483570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004834d8.md#insn-00483570) · [`004835a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004834d8.md#insn-004835a4)

~~~diff
- 00481340 ["COPY", "register:0:8", ["register:4040:8"]]
- 00481340 ["INT_ADD", "register:40f0:8", ["const:481340:8", "const:4:8"]]
- 00481340 ["CALLIND", null, ["register:0:8"]]
+ 00483570 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00483570 ["INT_ADD", "register:40f0:8", ["const:483570:8", "const:4:8"]]
+ 00483570 ["CALLIND", null, ["register:0:8"]]
- 00481340 bytes 00013fd6
+ 00483570 bytes 00013fd6
- 00481374 ["INT_ADD", "register:40f0:8", ["const:481374:8", "const:4:8"]]
- 00481374 ["CALL", null, ["callee:00c5cb30:8"]]
+ 004835a4 ["INT_ADD", "register:40f0:8", ["const:4835a4:8", "const:4:8"]]
+ 004835a4 ["CALL", null, ["callee:00c5cb30:8"]]
- 00481374 bytes a75f1f94
+ 004835a4 bytes 63651f94
~~~


<a id="compare-6ba0ac8516af342e14b673d54af2d232"></a>

### [`00481378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481378.md) → [`004835a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004835a8.md) FUN_004835a8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a23738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a23/00a23738.md) · 呼出先 3件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8b8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a268e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a26/00a268e0.md) · 呼出先 3件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561ae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561ae8.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004813a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481378.md#insn-004813a8) · [`004813b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481378.md#insn-004813b8) · [`004813d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481378.md#insn-004813d8)
- 新版 [`004835d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004835a8.md#insn-004835d8) · [`004835e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004835a8.md#insn-004835e8) · [`00483608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004835a8.md#insn-00483608)

~~~diff
- 004813a8 ["INT_ADD", "register:40f0:8", ["const:4813a8:8", "const:4:8"]]
- 004813a8 ["CALL", null, ["callee:00561a64:8"]]
+ 004835d8 ["INT_ADD", "register:40f0:8", ["const:4835d8:8", "const:4:8"]]
+ 004835d8 ["CALL", null, ["callee:00561a64:8"]]
- 004813a8 bytes 23790394
+ 004835d8 bytes 23790394
- 004813b8 ["INT_ADD", "register:40f0:8", ["const:4813b8:8", "const:4:8"]]
- 004813b8 ["CALL", null, ["callee:00561ae8:8"]]
+ 004835e8 ["INT_ADD", "register:40f0:8", ["const:4835e8:8", "const:4:8"]]
+ 004835e8 ["CALL", null, ["callee:00561ae8:8"]]
- 004813b8 bytes 40790394
+ 004835e8 bytes 40790394
- 004813d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004813d8 ["INT_ADD", "register:40f0:8", ["const:4813d8:8", "const:4:8"]]
- 004813d8 ["CALLIND", null, ["register:0:8"]]
+ 00483608 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00483608 ["INT_ADD", "register:40f0:8", ["const:483608:8", "const:4:8"]]
+ 00483608 ["CALLIND", null, ["register:0:8"]]
- 004813d8 bytes 00013fd6
+ 00483608 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6fd75a0658339c9999a90923b0bfc0fb"></a>

### [`00481408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481408.md) → [`00483638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483638.md) FUN_00483638

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 25件 [`005b9e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e0c.md) [`006762d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/006762d0.md) [`006db430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db430.md) [`0072f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072f/0072f380.md) [`00732f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00732/00732f10.md) · 呼出先 3件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8d8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 25件 [`005bc038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc038.md) [`00678314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678314.md) [`006dd514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006dd/006dd514.md) [`0073149c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00731/0073149c.md) [`0073502c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00735/0073502c.md) · 呼出先 3件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561b08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561b08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00481438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481408.md#insn-00481438) · [`00481448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481408.md#insn-00481448) · [`00481468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481408.md#insn-00481468)
- 新版 [`00483668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483638.md#insn-00483668) · [`00483678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483638.md#insn-00483678) · [`00483698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483638.md#insn-00483698)

~~~diff
- 00481438 ["INT_ADD", "register:40f0:8", ["const:481438:8", "const:4:8"]]
- 00481438 ["CALL", null, ["callee:00561a64:8"]]
+ 00483668 ["INT_ADD", "register:40f0:8", ["const:483668:8", "const:4:8"]]
+ 00483668 ["CALL", null, ["callee:00561a64:8"]]
- 00481438 bytes ff780394
+ 00483668 bytes ff780394
- 00481448 ["INT_ADD", "register:40f0:8", ["const:481448:8", "const:4:8"]]
- 00481448 ["CALL", null, ["callee:00561b08:8"]]
+ 00483678 ["INT_ADD", "register:40f0:8", ["const:483678:8", "const:4:8"]]
+ 00483678 ["CALL", null, ["callee:00561b08:8"]]
- 00481448 bytes 24790394
+ 00483678 bytes 24790394
- 00481468 ["COPY", "register:0:8", ["register:4040:8"]]
- 00481468 ["INT_ADD", "register:40f0:8", ["const:481468:8", "const:4:8"]]
- 00481468 ["CALLIND", null, ["register:0:8"]]
+ 00483698 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00483698 ["INT_ADD", "register:40f0:8", ["const:483698:8", "const:4:8"]]
+ 00483698 ["CALLIND", null, ["register:0:8"]]
- 00481468 bytes 00013fd6
+ 00483698 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66ad2acbd006a2ce3de29b0d9087381f"></a>

### [`00481498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481498.md) → [`004836c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004836c8.md) FUN_004836c8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`007382a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/007382a0.md) [`007a03bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a03bc.md) [`009828e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/009828e4.md) [`009aa6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa6cc.md) [`00a160f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a16/00a160f4.md) · 呼出先 6件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8a8.md) [`00597978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597978.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 6件 [`0073a3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073a3b8.md) [`007a2614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2614.md) [`00985ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00985/00985ac0.md) [`009ad810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ad/009ad810.md) [`00a1929c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a19/00a1929c.md) · 呼出先 6件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561ad8.md) [`00599ba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599ba8.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004814dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481498.md#insn-004814dc) · [`004814ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481498.md#insn-004814ec) · [`0048150c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481498.md#insn-0048150c)
- 新版 [`0048370c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004836c8.md#insn-0048370c) · [`0048371c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004836c8.md#insn-0048371c) · [`0048373c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004836c8.md#insn-0048373c)

~~~diff
- 004814dc ["INT_ADD", "register:40f0:8", ["const:4814dc:8", "const:4:8"]]
- 004814dc ["CALL", null, ["callee:00561a64:8"]]
+ 0048370c ["INT_ADD", "register:40f0:8", ["const:48370c:8", "const:4:8"]]
+ 0048370c ["CALL", null, ["callee:00561a64:8"]]
- 004814dc bytes d6780394
+ 0048370c bytes d6780394
- 004814ec ["INT_ADD", "register:40f0:8", ["const:4814ec:8", "const:4:8"]]
- 004814ec ["CALL", null, ["callee:00561ad8:8"]]
+ 0048371c ["INT_ADD", "register:40f0:8", ["const:48371c:8", "const:4:8"]]
+ 0048371c ["CALL", null, ["callee:00561ad8:8"]]
- 004814ec bytes ef780394
+ 0048371c bytes ef780394
- 0048150c ["COPY", "register:0:8", ["register:4040:8"]]
- 0048150c ["INT_ADD", "register:40f0:8", ["const:48150c:8", "const:4:8"]]
- 0048150c ["CALLIND", null, ["register:0:8"]]
+ 0048373c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048373c ["INT_ADD", "register:40f0:8", ["const:48373c:8", "const:4:8"]]
+ 0048373c ["CALLIND", null, ["register:0:8"]]
- 0048150c bytes 00013fd6
+ 0048373c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9764fa90fe18691b01ca1fc53757f8d2"></a>

### [`004815b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004815b0.md) → [`004837e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004837e0.md) FUN_004837e0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`007a03bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a03bc.md) [`00a160f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a16/00a160f4.md) · 呼出先 9件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8a8.md) [`00597dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dbc.md) [`00597dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dc8.md) [`00597dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dd4.md)
- 新版 呼出元 2件 [`007a2614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2614.md) [`00a1929c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a19/00a1929c.md) · 呼出先 9件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561ad8.md) [`00599fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599fec.md) [`00599ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599ff8.md) [`0059a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a004.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004815e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004815b0.md#insn-004815e0) · [`004815ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004815b0.md#insn-004815ec) · [`004815fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004815b0.md#insn-004815fc)
- 新版 [`00483810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004837e0.md#insn-00483810) · [`0048381c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004837e0.md#insn-0048381c) · [`0048382c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004837e0.md#insn-0048382c)

~~~diff
- 004815e0 ["INT_ADD", "register:40f0:8", ["const:4815e0:8", "const:4:8"]]
- 004815e0 ["CALL", null, ["callee:00599fec:8"]]
+ 00483810 ["INT_ADD", "register:40f0:8", ["const:483810:8", "const:4:8"]]
+ 00483810 ["CALL", null, ["callee:00599fec:8"]]
- 004815e0 bytes f7590494
+ 00483810 bytes f7590494
- 004815ec ["INT_ADD", "register:40f0:8", ["const:4815ec:8", "const:4:8"]]
- 004815ec ["CALL", null, ["callee:00561a64:8"]]
+ 0048381c ["INT_ADD", "register:40f0:8", ["const:48381c:8", "const:4:8"]]
+ 0048381c ["CALL", null, ["callee:00561a64:8"]]
- 004815ec bytes 92780394
+ 0048381c bytes 92780394
- 004815fc ["INT_ADD", "register:40f0:8", ["const:4815fc:8", "const:4:8"]]
- 004815fc ["CALL", null, ["callee:00561ad8:8"]]
+ 0048382c ["INT_ADD", "register:40f0:8", ["const:48382c:8", "const:4:8"]]
+ 0048382c ["CALL", null, ["callee:00561ad8:8"]]
- 004815fc bytes ab780394
+ 0048382c bytes ab780394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f716f49b1bdf7c9c08072c704508df7d"></a>

### [`004821f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004821f0.md) → [`00484420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484420.md) FUN_00484420

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 11件 [`00482e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/00482e7c.md) [`004b4254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b4254.md) [`005adbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md) [`006e6184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e6/006e6184.md) [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 11件 [`004850ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00485/004850ac.md) [`004b6484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b6/004b6484.md) [`005afe10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afe10.md) [`006e8268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e8/006e8268.md) [`006f49b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f4/006f49b8.md) · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048222c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004821f0.md#insn-0048222c) · [`00482280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004821f0.md#insn-00482280) · [`004822b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004821f0.md#insn-004822b4)
- 新版 [`0048445c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484420.md#insn-0048445c) · [`004844b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484420.md#insn-004844b0) · [`004844e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484420.md#insn-004844e4)

~~~diff
- 0048222c ["INT_ADD", "register:40f0:8", ["const:48222c:8", "const:4:8"]]
- 0048222c ["CALL", null, ["callee:00c5cc30:8"]]
+ 0048445c ["INT_ADD", "register:40f0:8", ["const:48445c:8", "const:4:8"]]
+ 0048445c ["CALL", null, ["callee:00c5cc30:8"]]
- 0048222c bytes 395c1f94
+ 0048445c bytes f5611f94
- 00482280 ["INT_ADD", "register:40f0:8", ["const:482280:8", "const:4:8"]]
- 00482280 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004844b0 ["INT_ADD", "register:40f0:8", ["const:4844b0:8", "const:4:8"]]
+ 004844b0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00482280 bytes d05b1f94
+ 004844b0 bytes 8c611f94
- 004822b4 ["INT_ADD", "register:40f0:8", ["const:4822b4:8", "const:4:8"]]
- 004822b4 ["CALL", null, ["callee:00c5cb90:8"]]
+ 004844e4 ["INT_ADD", "register:40f0:8", ["const:4844e4:8", "const:4:8"]]
+ 004844e4 ["CALL", null, ["callee:00c5cb90:8"]]
- 004822b4 bytes ef5b1f94
+ 004844e4 bytes ab611f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-369ab8d2ad76e79fe791ae47476415c0"></a>

### [`004822f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004822f4.md) → [`00484524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484524.md) FUN_00484524

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 8件 [`0043efd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043efd0.md) [`0043fc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043f/0043fc8c.md) [`004712a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/004712a4.md) [`00484a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484a4c.md) [`00484b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484b30.md) · 呼出先 5件 [`00550f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f14.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59760.md)
- 新版 呼出元 8件 [`00441200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00441/00441200.md) [`00441ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00441/00441ebc.md) [`004734d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/004734d4.md) [`00486c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486c7c.md) [`00486d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486d60.md) · 呼出先 5件 [`00553144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553144.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d080.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00482330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004822f4.md#insn-00482330) · [`00482350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004822f4.md#insn-00482350) · [`00482364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004822f4.md#insn-00482364)
- 新版 [`00484560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484524.md#insn-00484560) · [`00484580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484524.md#insn-00484580) · [`00484594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484524.md#insn-00484594)

~~~diff
- 00482330 ["INT_ADD", "register:40f0:8", ["const:482330:8", "const:4:8"]]
- 00482330 ["CALL", null, ["callee:00553144:8"]]
+ 00484560 ["INT_ADD", "register:40f0:8", ["const:484560:8", "const:4:8"]]
+ 00484560 ["CALL", null, ["callee:00553144:8"]]
- 00482330 bytes f93a0394
+ 00484560 bytes f93a0394
- 00482350 ["INT_ADD", "register:40f0:8", ["const:482350:8", "const:4:8"]]
- 00482350 ["CALL", null, ["callee:00c58950:8"]]
+ 00484580 ["INT_ADD", "register:40f0:8", ["const:484580:8", "const:4:8"]]
+ 00484580 ["CALL", null, ["callee:00c58950:8"]]
- 00482350 bytes 344b1f94
+ 00484580 bytes f4501f94
- 00482364 ["COPY", "register:0:8", ["register:4040:8"]]
- 00482364 ["INT_ADD", "register:40f0:8", ["const:482364:8", "const:4:8"]]
- 00482364 ["CALLIND", null, ["register:0:8"]]
+ 00484594 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00484594 ["INT_ADD", "register:40f0:8", ["const:484594:8", "const:4:8"]]
+ 00484594 ["CALLIND", null, ["register:0:8"]]
- 00482364 bytes 00013fd6
+ 00484594 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c92066d17a014357376b899038c0cca"></a>

### [`00482450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/00482450.md) → [`00484680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484680.md) FUN_00484680

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048248c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/00482450.md#insn-0048248c) · [`0048249c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/00482450.md#insn-0048249c) · [`004824b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/00482450.md#insn-004824b0)
- 新版 [`004846bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484680.md#insn-004846bc) · [`004846cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484680.md#insn-004846cc) · [`004846e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484680.md#insn-004846e0)

~~~diff
- 0048248c ["COPY", "register:0:8", ["register:4048:8"]]
- 0048248c ["INT_ADD", "register:40f0:8", ["const:48248c:8", "const:4:8"]]
- 0048248c ["CALLIND", null, ["register:0:8"]]
+ 004846bc ["COPY", "register:0:8", ["register:4048:8"]]
+ 004846bc ["INT_ADD", "register:40f0:8", ["const:4846bc:8", "const:4:8"]]
+ 004846bc ["CALLIND", null, ["register:0:8"]]
- 0048248c bytes 20013fd6
+ 004846bc bytes 20013fd6
- 0048249c ["COPY", "register:0:8", ["register:4040:8"]]
- 0048249c ["INT_ADD", "register:40f0:8", ["const:48249c:8", "const:4:8"]]
- 0048249c ["CALLIND", null, ["register:0:8"]]
+ 004846cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004846cc ["INT_ADD", "register:40f0:8", ["const:4846cc:8", "const:4:8"]]
+ 004846cc ["CALLIND", null, ["register:0:8"]]
- 0048249c bytes 00013fd6
+ 004846cc bytes 00013fd6
- 004824b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 004824b0 ["INT_ADD", "register:40f0:8", ["const:4824b0:8", "const:4:8"]]
- 004824b0 ["CALLIND", null, ["register:0:8"]]
+ 004846e0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004846e0 ["INT_ADD", "register:40f0:8", ["const:4846e0:8", "const:4:8"]]
+ 004846e0 ["CALLIND", null, ["register:0:8"]]
- 004824b0 bytes 00013fd6
+ 004846e0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74efb943352488a00ca3a80304652b74"></a>

### [`004825c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004825c0.md) → [`004847f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/004847f0.md) FUN_004847f0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00a160f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a16/00a160f4.md) [`00a23738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a23/00a23738.md) · 呼出先 8件 [`0043df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043df14.md) [`00550f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f98.md) [`00597980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597980.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`00a1929c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a19/00a1929c.md) [`00a268e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a26/00a268e0.md) · 呼出先 8件 [`00440144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440144.md) [`005531c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005531c8.md) [`00599bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bb0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048263c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004825c0.md#insn-0048263c) · [`0048265c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004825c0.md#insn-0048265c) · [`00482670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004825c0.md#insn-00482670)
- 新版 [`0048486c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/004847f0.md#insn-0048486c) · [`0048488c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/004847f0.md#insn-0048488c) · [`004848a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/004847f0.md#insn-004848a0)

~~~diff
- 0048263c ["INT_ADD", "register:40f0:8", ["const:48263c:8", "const:4:8"]]
- 0048263c ["CALL", null, ["callee:00599bb0:8"]]
+ 0048486c ["INT_ADD", "register:40f0:8", ["const:48486c:8", "const:4:8"]]
+ 0048486c ["CALL", null, ["callee:00599bb0:8"]]
- 0048263c bytes d1540494
+ 0048486c bytes d1540494
- 0048265c ["INT_ADD", "register:40f0:8", ["const:48265c:8", "const:4:8"]]
- 0048265c ["CALL", null, ["callee:00c58950:8"]]
+ 0048488c ["INT_ADD", "register:40f0:8", ["const:48488c:8", "const:4:8"]]
+ 0048488c ["CALL", null, ["callee:00c58950:8"]]
- 0048265c bytes 714a1f94
+ 0048488c bytes 31501f94
- 00482670 ["COPY", "register:0:8", ["register:4040:8"]]
- 00482670 ["INT_ADD", "register:40f0:8", ["const:482670:8", "const:4:8"]]
- 00482670 ["CALLIND", null, ["register:0:8"]]
+ 004848a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004848a0 ["INT_ADD", "register:40f0:8", ["const:4848a0:8", "const:4:8"]]
+ 004848a0 ["CALLIND", null, ["register:0:8"]]
- 00482670 bytes 00013fd6
+ 004848a0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d88e01b8395b6433bf73b91cbecc9cd6"></a>

### [`0048276c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/0048276c.md) → [`0048499c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/0048499c.md) FUN_0048499c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`0063a600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a600.md) [`00982be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982be0.md) · 呼出先 5件 [`00597980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597980.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59760.md)
- 新版 呼出元 3件 [`0043e7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e7f8.md) [`0063c648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063c/0063c648.md) [`00985dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00985/00985dbc.md) · 呼出先 5件 [`00599bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bb0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d080.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004827e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/0048276c.md#insn-004827e8) · [`00482808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/0048276c.md#insn-00482808) · [`0048281c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/0048276c.md#insn-0048281c)
- 新版 [`00484a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/0048499c.md#insn-00484a18) · [`00484a38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/0048499c.md#insn-00484a38) · [`00484a4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/0048499c.md#insn-00484a4c)

~~~diff
- 004827e8 ["INT_ADD", "register:40f0:8", ["const:4827e8:8", "const:4:8"]]
- 004827e8 ["CALL", null, ["callee:00599bb0:8"]]
+ 00484a18 ["INT_ADD", "register:40f0:8", ["const:484a18:8", "const:4:8"]]
+ 00484a18 ["CALL", null, ["callee:00599bb0:8"]]
- 004827e8 bytes 66540494
+ 00484a18 bytes 66540494
- 00482808 ["INT_ADD", "register:40f0:8", ["const:482808:8", "const:4:8"]]
- 00482808 ["CALL", null, ["callee:00c58950:8"]]
+ 00484a38 ["INT_ADD", "register:40f0:8", ["const:484a38:8", "const:4:8"]]
+ 00484a38 ["CALL", null, ["callee:00c58950:8"]]
- 00482808 bytes 064a1f94
+ 00484a38 bytes c64f1f94
- 0048281c ["COPY", "register:0:8", ["register:4040:8"]]
- 0048281c ["INT_ADD", "register:40f0:8", ["const:48281c:8", "const:4:8"]]
- 0048281c ["CALLIND", null, ["register:0:8"]]
+ 00484a4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00484a4c ["INT_ADD", "register:40f0:8", ["const:484a4c:8", "const:4:8"]]
+ 00484a4c ["CALLIND", null, ["register:0:8"]]
- 0048281c bytes 00013fd6
+ 00484a4c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bbf5eded36c36c9bde04fc967c30a1cd"></a>

### [`004828a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004828a8.md) → [`00484ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484ad8.md) FUN_00484ad8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`0063a600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a600.md) [`00982be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982be0.md) · 呼出先 0件 
- 新版 呼出元 3件 [`0043e7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e7f8.md) [`0063c648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063c/0063c648.md) [`00985dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00985/00985dbc.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004828d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004828a8.md#insn-004828d0)
- 新版 [`00484b00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484ad8.md#insn-00484b00)

~~~diff
- 004828d0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004828d0 ["INT_ADD", "register:40f0:8", ["const:4828d0:8", "const:4:8"]]
- 004828d0 ["CALLIND", null, ["register:0:8"]]
+ 00484b00 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00484b00 ["INT_ADD", "register:40f0:8", ["const:484b00:8", "const:4:8"]]
+ 00484b00 ["CALLIND", null, ["register:0:8"]]
- 004828d0 bytes 20013fd6
+ 00484b00 bytes 20013fd6
~~~


<a id="compare-c22724c33d1e7ab02798b426ac87607f"></a>

### [`00483bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00483/00483bfc.md) → [`00485e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00485/00485e2c.md) FUN_00485e2c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00482e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/00482e7c.md) [`0064b5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064b/0064b5a8.md) · 呼出先 1件 [`004859e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/004859e8.md)
- 新版 呼出元 2件 [`004850ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00485/004850ac.md) [`0064d600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0064d/0064d600.md) · 呼出先 1件 [`00487c18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487c18.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00483c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00483/00483bfc.md#insn-00483c18)
- 新版 [`00485e48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00485/00485e2c.md#insn-00485e48)

~~~diff
- 00483c18 ["INT_ADD", "register:40f0:8", ["const:483c18:8", "const:4:8"]]
- 00483c18 ["CALL", null, ["callee:00487c18:8"]]
+ 00485e48 ["INT_ADD", "register:40f0:8", ["const:485e48:8", "const:4:8"]]
+ 00485e48 ["CALL", null, ["callee:00487c18:8"]]
- 00483c18 bytes 74070094
+ 00485e48 bytes 74070094
~~~


<a id="compare-10663376c12f6744c2697f83bb1e03ec"></a>

### [`00484220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484220.md) → [`00486450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486450.md) FUN_00486450

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048423c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484220.md#insn-0048423c) · [`0048425c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484220.md#insn-0048425c)
- 新版 [`0048646c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486450.md#insn-0048646c) · [`0048648c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486450.md#insn-0048648c)

~~~diff
- 0048423c ["INT_ADD", "register:40f0:8", ["const:48423c:8", "const:4:8"]]
- 0048423c ["CALL", null, ["callee:00c58950:8"]]
+ 0048646c ["INT_ADD", "register:40f0:8", ["const:48646c:8", "const:4:8"]]
+ 0048646c ["CALL", null, ["callee:00c58950:8"]]
- 0048423c bytes 79431f94
+ 0048646c bytes 39491f94
- 0048425c ["COPY", "register:0:8", ["register:4040:8"]]
- 0048425c ["INT_ADD", "register:40f0:8", ["const:48425c:8", "const:4:8"]]
- 0048425c ["CALLIND", null, ["register:0:8"]]
+ 0048648c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048648c ["INT_ADD", "register:40f0:8", ["const:48648c:8", "const:4:8"]]
+ 0048648c ["CALLIND", null, ["register:0:8"]]
- 0048425c bytes 00013fd6
+ 0048648c bytes 00013fd6
~~~


<a id="compare-d2517f010e93d29e9901bde35e5119f5"></a>

### [`00484270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484270.md) → [`004864a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/004864a0.md) FUN_004864a0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048428c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484270.md#insn-0048428c) · [`004842ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484270.md#insn-004842ac)
- 新版 [`004864bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/004864a0.md#insn-004864bc) · [`004864dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/004864a0.md#insn-004864dc)

~~~diff
- 0048428c ["INT_ADD", "register:40f0:8", ["const:48428c:8", "const:4:8"]]
- 0048428c ["CALL", null, ["callee:00c58950:8"]]
+ 004864bc ["INT_ADD", "register:40f0:8", ["const:4864bc:8", "const:4:8"]]
+ 004864bc ["CALL", null, ["callee:00c58950:8"]]
- 0048428c bytes 65431f94
+ 004864bc bytes 25491f94
- 004842ac ["COPY", "register:0:8", ["register:4040:8"]]
- 004842ac ["INT_ADD", "register:40f0:8", ["const:4842ac:8", "const:4:8"]]
- 004842ac ["CALLIND", null, ["register:0:8"]]
+ 004864dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004864dc ["INT_ADD", "register:40f0:8", ["const:4864dc:8", "const:4:8"]]
+ 004864dc ["CALLIND", null, ["register:0:8"]]
- 004842ac bytes 00013fd6
+ 004864dc bytes 00013fd6
~~~


<a id="compare-2ef8a286c148f3eaf5ebe14cfc8c6e8a"></a>

### [`004842c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/004842c0.md) → [`004864f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/004864f0.md) FUN_004864f0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004842dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/004842c0.md#insn-004842dc) · [`004842fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/004842c0.md#insn-004842fc)
- 新版 [`0048650c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/004864f0.md#insn-0048650c) · [`0048652c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/004864f0.md#insn-0048652c)

~~~diff
- 004842dc ["INT_ADD", "register:40f0:8", ["const:4842dc:8", "const:4:8"]]
- 004842dc ["CALL", null, ["callee:00c58950:8"]]
+ 0048650c ["INT_ADD", "register:40f0:8", ["const:48650c:8", "const:4:8"]]
+ 0048650c ["CALL", null, ["callee:00c58950:8"]]
- 004842dc bytes 51431f94
+ 0048650c bytes 11491f94
- 004842fc ["COPY", "register:0:8", ["register:4040:8"]]
- 004842fc ["INT_ADD", "register:40f0:8", ["const:4842fc:8", "const:4:8"]]
- 004842fc ["CALLIND", null, ["register:0:8"]]
+ 0048652c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048652c ["INT_ADD", "register:40f0:8", ["const:48652c:8", "const:4:8"]]
+ 0048652c ["CALLIND", null, ["register:0:8"]]
- 004842fc bytes 00013fd6
+ 0048652c bytes 00013fd6
~~~


<a id="compare-bc3bcd6fa677a2221ab7c763c750e1b9"></a>

### [`00484310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484310.md) → [`00486540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486540.md) FUN_00486540

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048432c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484310.md#insn-0048432c) · [`0048434c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484310.md#insn-0048434c)
- 新版 [`0048655c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486540.md#insn-0048655c) · [`0048657c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486540.md#insn-0048657c)

~~~diff
- 0048432c ["INT_ADD", "register:40f0:8", ["const:48432c:8", "const:4:8"]]
- 0048432c ["CALL", null, ["callee:00c58950:8"]]
+ 0048655c ["INT_ADD", "register:40f0:8", ["const:48655c:8", "const:4:8"]]
+ 0048655c ["CALL", null, ["callee:00c58950:8"]]
- 0048432c bytes 3d431f94
+ 0048655c bytes fd481f94
- 0048434c ["COPY", "register:0:8", ["register:4040:8"]]
- 0048434c ["INT_ADD", "register:40f0:8", ["const:48434c:8", "const:4:8"]]
- 0048434c ["CALLIND", null, ["register:0:8"]]
+ 0048657c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048657c ["INT_ADD", "register:40f0:8", ["const:48657c:8", "const:4:8"]]
+ 0048657c ["CALLIND", null, ["register:0:8"]]
- 0048434c bytes 00013fd6
+ 0048657c bytes 00013fd6
~~~


<a id="compare-3d431297a58ac86b87f877c0175b40b0"></a>

### [`00484360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484360.md) → [`00486590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486590.md) FUN_00486590

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a1bab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1bab8.md) · 呼出先 9件 [`0043df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043df14.md) [`00550f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f90.md) [`00550f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f98.md) [`0059822c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059822c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00a1ec60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ec60.md) · 呼出先 9件 [`00440144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440144.md) [`005531c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005531c0.md) [`005531c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005531c8.md) [`0059a45c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a45c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004843cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484360.md#insn-004843cc) · [`00484430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484360.md#insn-00484430) · [`00484440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484360.md#insn-00484440)
- 新版 [`004865fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486590.md#insn-004865fc) · [`00486660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486590.md#insn-00486660) · [`00486670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486590.md#insn-00486670)

~~~diff
- 004843cc ["INT_ADD", "register:40f0:8", ["const:4843cc:8", "const:4:8"]]
- 004843cc ["CALL", null, ["callee:00c5cc20:8"]]
+ 004865fc ["INT_ADD", "register:40f0:8", ["const:4865fc:8", "const:4:8"]]
+ 004865fc ["CALL", null, ["callee:00c5cc20:8"]]
- 004843cc bytes cd531f94
+ 004865fc bytes 89591f94
- 00484430 ["INT_ADD", "register:40f0:8", ["const:484430:8", "const:4:8"]]
- 00484430 ["CALL", null, ["callee:0059a45c:8"]]
+ 00486660 ["INT_ADD", "register:40f0:8", ["const:486660:8", "const:4:8"]]
+ 00486660 ["CALL", null, ["callee:0059a45c:8"]]
- 00484430 bytes 7f4f0494
+ 00486660 bytes 7f4f0494
- 00484440 ["INT_ADD", "register:40f0:8", ["const:484440:8", "const:4:8"]]
- 00484440 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00486670 ["INT_ADD", "register:40f0:8", ["const:486670:8", "const:4:8"]]
+ 00486670 ["CALL", null, ["callee:00c5cb00:8"]]
- 00484440 bytes 68531f94
+ 00486670 bytes 24591f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b54870d4e660a15f983fd2258d334fec"></a>

### [`00484580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484580.md) → [`004867b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/004867b0.md) FUN_004867b0

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`008806d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00880/008806d4.md) [`0088271c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00882/0088271c.md) [`008828f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00882/008828f0.md) · 呼出先 12件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043df14.md) [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`00550f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f90.md)
- 新版 呼出元 3件 [`00882ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00882/00882ebc.md) [`00884f04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00884/00884f04.md) [`008850d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00885/008850d8.md) · 呼出先 12件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440144.md) [`00475ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md) [`005531c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005531c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004845b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484580.md#insn-004845b0) · [`004845c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484580.md#insn-004845c0) · [`004845d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484580.md#insn-004845d0)
- 新版 [`004867e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/004867b0.md#insn-004867e0) · [`004867f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/004867b0.md#insn-004867f0) · [`00486800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/004867b0.md#insn-00486800)

~~~diff
- 004845b0 ["INT_ADD", "register:40f0:8", ["const:4845b0:8", "const:4:8"]]
- 004845b0 ["CALL", null, ["callee:005531c8:8"]]
+ 004867e0 ["INT_ADD", "register:40f0:8", ["const:4867e0:8", "const:4:8"]]
+ 004867e0 ["CALL", null, ["callee:005531c8:8"]]
- 004845b0 bytes 7a320394
+ 004867e0 bytes 7a320394
- 004845c0 ["INT_ADD", "register:40f0:8", ["const:4845c0:8", "const:4:8"]]
- 004845c0 ["CALL", null, ["callee:00440144:8"]]
+ 004867f0 ["INT_ADD", "register:40f0:8", ["const:4867f0:8", "const:4:8"]]
+ 004867f0 ["CALL", null, ["callee:00440144:8"]]
- 004845c0 bytes 55e6fe97
+ 004867f0 bytes 55e6fe97
- 004845d0 ["INT_ADD", "register:40f0:8", ["const:4845d0:8", "const:4:8"]]
- 004845d0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00486800 ["INT_ADD", "register:40f0:8", ["const:486800:8", "const:4:8"]]
+ 00486800 ["CALL", null, ["callee:00c5cb00:8"]]
- 004845d0 bytes 04531f94
+ 00486800 bytes c0581f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11b553e4e9385928f4c3254121349a78"></a>

### [`00484a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484a4c.md) → [`00486c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486c7c.md) FUN_00486c7c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b12400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b12/00b12400.md) · 呼出先 5件 [`0043df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043df14.md) [`004822f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004822f4.md) [`00550f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f94.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00b15d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b15/00b15d1c.md) · 呼出先 5件 [`00440144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440144.md) [`00484524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484524.md) [`005531c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005531c4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00484a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484a4c.md#insn-00484a7c) · [`00484a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484a4c.md#insn-00484a8c) · [`00484a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484a4c.md#insn-00484a9c)
- 新版 [`00486cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486c7c.md#insn-00486cac) · [`00486cbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486c7c.md#insn-00486cbc) · [`00486ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486c7c.md#insn-00486ccc)

~~~diff
- 00484a7c ["INT_ADD", "register:40f0:8", ["const:484a7c:8", "const:4:8"]]
- 00484a7c ["CALL", null, ["callee:005531c4:8"]]
+ 00486cac ["INT_ADD", "register:40f0:8", ["const:486cac:8", "const:4:8"]]
+ 00486cac ["CALL", null, ["callee:005531c4:8"]]
- 00484a7c bytes 46310394
+ 00486cac bytes 46310394
- 00484a8c ["INT_ADD", "register:40f0:8", ["const:484a8c:8", "const:4:8"]]
- 00484a8c ["CALL", null, ["callee:00440144:8"]]
+ 00486cbc ["INT_ADD", "register:40f0:8", ["const:486cbc:8", "const:4:8"]]
+ 00486cbc ["CALL", null, ["callee:00440144:8"]]
- 00484a8c bytes 22e5fe97
+ 00486cbc bytes 22e5fe97
- 00484a9c ["INT_ADD", "register:40f0:8", ["const:484a9c:8", "const:4:8"]]
- 00484a9c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00486ccc ["INT_ADD", "register:40f0:8", ["const:486ccc:8", "const:4:8"]]
+ 00486ccc ["CALL", null, ["callee:00c5cb00:8"]]
- 00484a9c bytes d1511f94
+ 00486ccc bytes 8d571f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce673656bf0025ba42dfe88663ecd53f"></a>

### [`0048516c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/0048516c.md) → [`0048739c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/0048739c.md) FUN_0048739c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`008806d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00880/008806d4.md) [`00a15de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a15/00a15de8.md) · 呼出先 4件 [`00597988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597988.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00882ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00882/00882ebc.md) [`00a18f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a18/00a18f90.md) · 呼出先 4件 [`00599bb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bb8.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004851a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/0048516c.md#insn-004851a4) · [`004851c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/0048516c.md#insn-004851c4) · [`004851d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/0048516c.md#insn-004851d8)
- 新版 [`004873d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/0048739c.md#insn-004873d4) · [`004873f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/0048739c.md#insn-004873f4) · [`00487408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/0048739c.md#insn-00487408)

~~~diff
- 004851a4 ["INT_ADD", "register:40f0:8", ["const:4851a4:8", "const:4:8"]]
- 004851a4 ["CALL", null, ["callee:00599bb8:8"]]
+ 004873d4 ["INT_ADD", "register:40f0:8", ["const:4873d4:8", "const:4:8"]]
+ 004873d4 ["CALL", null, ["callee:00599bb8:8"]]
- 004851a4 bytes f9490494
+ 004873d4 bytes f9490494
- 004851c4 ["INT_ADD", "register:40f0:8", ["const:4851c4:8", "const:4:8"]]
- 004851c4 ["CALL", null, ["callee:00c58950:8"]]
+ 004873f4 ["INT_ADD", "register:40f0:8", ["const:4873f4:8", "const:4:8"]]
+ 004873f4 ["CALL", null, ["callee:00c58950:8"]]
- 004851c4 bytes 973f1f94
+ 004873f4 bytes 57451f94
- 004851d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004851d8 ["INT_ADD", "register:40f0:8", ["const:4851d8:8", "const:4:8"]]
- 004851d8 ["CALLIND", null, ["register:0:8"]]
+ 00487408 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00487408 ["INT_ADD", "register:40f0:8", ["const:487408:8", "const:4:8"]]
+ 00487408 ["CALLIND", null, ["register:0:8"]]
- 004851d8 bytes 00013fd6
+ 00487408 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-947ce8cc51ad7d7dc1de3e80d41a7a96"></a>

### [`00485258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/00485258.md) → [`00487488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487488.md) FUN_00487488

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0059797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059797c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00599bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048528c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/00485258.md#insn-0048528c) · [`004852a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/00485258.md#insn-004852a8) · [`004852c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/00485258.md#insn-004852c0)
- 新版 [`004874bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487488.md#insn-004874bc) · [`004874d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487488.md#insn-004874d8) · [`004874f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487488.md#insn-004874f0)

~~~diff
- 0048528c ["COPY", "register:0:8", ["register:4040:8"]]
- 0048528c ["INT_ADD", "register:40f0:8", ["const:48528c:8", "const:4:8"]]
- 0048528c ["CALLIND", null, ["register:0:8"]]
+ 004874bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004874bc ["INT_ADD", "register:40f0:8", ["const:4874bc:8", "const:4:8"]]
+ 004874bc ["CALLIND", null, ["register:0:8"]]
- 0048528c bytes 00013fd6
+ 004874bc bytes 00013fd6
- 004852a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004852a8 ["INT_ADD", "register:40f0:8", ["const:4852a8:8", "const:4:8"]]
- 004852a8 ["CALLIND", null, ["register:0:8"]]
+ 004874d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004874d8 ["INT_ADD", "register:40f0:8", ["const:4874d8:8", "const:4:8"]]
+ 004874d8 ["CALLIND", null, ["register:0:8"]]
- 004852a8 bytes 00013fd6
+ 004874d8 bytes 00013fd6
- 004852c0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004852c0 ["INT_ADD", "register:40f0:8", ["const:4852c0:8", "const:4:8"]]
- 004852c0 ["CALLIND", null, ["register:0:8"]]
+ 004874f0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004874f0 ["INT_ADD", "register:40f0:8", ["const:4874f0:8", "const:4:8"]]
+ 004874f0 ["CALLIND", null, ["register:0:8"]]
- 004852c0 bytes 20013fd6
+ 004874f0 bytes 20013fd6
~~~


<a id="compare-3e613b88f560e6a79a1bbb03ed34218f"></a>

### [`004852e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/004852e4.md) → [`00487514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487514.md) FUN_00487514

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00485310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/004852e4.md#insn-00485310) · [`00485330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/004852e4.md#insn-00485330) · [`00485348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/004852e4.md#insn-00485348)
- 新版 [`00487540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487514.md#insn-00487540) · [`00487560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487514.md#insn-00487560) · [`00487578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487514.md#insn-00487578)

~~~diff
- 00485310 ["COPY", "register:0:8", ["register:4040:8"]]
- 00485310 ["INT_ADD", "register:40f0:8", ["const:485310:8", "const:4:8"]]
- 00485310 ["CALLIND", null, ["register:0:8"]]
+ 00487540 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00487540 ["INT_ADD", "register:40f0:8", ["const:487540:8", "const:4:8"]]
+ 00487540 ["CALLIND", null, ["register:0:8"]]
- 00485310 bytes 00013fd6
+ 00487540 bytes 00013fd6
- 00485330 ["COPY", "register:0:8", ["register:4048:8"]]
- 00485330 ["INT_ADD", "register:40f0:8", ["const:485330:8", "const:4:8"]]
- 00485330 ["CALLIND", null, ["register:0:8"]]
+ 00487560 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00487560 ["INT_ADD", "register:40f0:8", ["const:487560:8", "const:4:8"]]
+ 00487560 ["CALLIND", null, ["register:0:8"]]
- 00485330 bytes 20013fd6
+ 00487560 bytes 20013fd6
- 00485348 ["COPY", "register:0:8", ["register:4048:8"]]
- 00485348 ["INT_ADD", "register:40f0:8", ["const:485348:8", "const:4:8"]]
- 00485348 ["CALLIND", null, ["register:0:8"]]
+ 00487578 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00487578 ["INT_ADD", "register:40f0:8", ["const:487578:8", "const:4:8"]]
+ 00487578 ["CALLIND", null, ["register:0:8"]]
- 00485348 bytes 20013fd6
+ 00487578 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e53e9eb172e702bb2780ebf82c7a64fb"></a>

### [`004853ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/004853ec.md) → [`0048761c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/0048761c.md) FUN_0048761c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`008806d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00880/008806d4.md) · 呼出先 9件 [`0055ebe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ebe0.md) [`005607c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607c8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`00882ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00882/00882ebc.md) · 呼出先 9件 [`00560e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560e10.md) [`005629f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/005629f8.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048541c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/004853ec.md#insn-0048541c) · [`00485430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/004853ec.md#insn-00485430) · [`00485448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/004853ec.md#insn-00485448)
- 新版 [`0048764c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/0048761c.md#insn-0048764c) · [`00487660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/0048761c.md#insn-00487660) · [`00487678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/0048761c.md#insn-00487678)

~~~diff
- 0048541c ["COPY", "register:0:8", ["register:4040:8"]]
- 0048541c ["INT_ADD", "register:40f0:8", ["const:48541c:8", "const:4:8"]]
- 0048541c ["CALLIND", null, ["register:0:8"]]
+ 0048764c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048764c ["INT_ADD", "register:40f0:8", ["const:48764c:8", "const:4:8"]]
+ 0048764c ["CALLIND", null, ["register:0:8"]]
- 0048541c bytes 00013fd6
+ 0048764c bytes 00013fd6
- 00485430 ["INT_ADD", "register:40f0:8", ["const:485430:8", "const:4:8"]]
- 00485430 ["CALL", null, ["callee:00560e10:8"]]
+ 00487660 ["INT_ADD", "register:40f0:8", ["const:487660:8", "const:4:8"]]
+ 00487660 ["CALL", null, ["callee:00560e10:8"]]
- 00485430 bytes ec650394
+ 00487660 bytes ec650394
- 00485448 ["COPY", "register:0:8", ["register:4048:8"]]
- 00485448 ["INT_ADD", "register:40f0:8", ["const:485448:8", "const:4:8"]]
- 00485448 ["CALLIND", null, ["register:0:8"]]
+ 00487678 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00487678 ["INT_ADD", "register:40f0:8", ["const:487678:8", "const:4:8"]]
+ 00487678 ["CALLIND", null, ["register:0:8"]]
- 00485448 bytes 20013fd6
+ 00487678 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-648ec83eb2dd266f324d5212e7eccd98"></a>

### [`00485990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/00485990.md) → [`00487bc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487bc0.md) FUN_00487bc0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`008806d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00880/008806d4.md) · 呼出先 3件 [`00485720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/00485720.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`00882ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00882/00882ebc.md) · 呼出先 3件 [`00487950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487950.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004859a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/00485990.md#insn-004859a0) · [`004859b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/00485990.md#insn-004859b8) · [`004859cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/00485990.md#insn-004859cc)
- 新版 [`00487bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487bc0.md#insn-00487bd0) · [`00487be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487bc0.md#insn-00487be8) · [`00487bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487bc0.md#insn-00487bfc)

~~~diff
- 004859a0 ["INT_ADD", "register:40f0:8", ["const:4859a0:8", "const:4:8"]]
- 004859a0 ["CALL", null, ["callee:00487950:8"]]
+ 00487bd0 ["INT_ADD", "register:40f0:8", ["const:487bd0:8", "const:4:8"]]
+ 00487bd0 ["CALL", null, ["callee:00487950:8"]]
- 004859a0 bytes 60ffff97
+ 00487bd0 bytes 60ffff97
- 004859b8 ["INT_ADD", "register:40f0:8", ["const:4859b8:8", "const:4:8"]]
- 004859b8 ["CALL", null, ["callee:00c58950:8"]]
+ 00487be8 ["INT_ADD", "register:40f0:8", ["const:487be8:8", "const:4:8"]]
+ 00487be8 ["CALL", null, ["callee:00c58950:8"]]
- 004859b8 bytes 9a3d1f94
+ 00487be8 bytes 5a431f94
- 004859cc ["COPY", "register:0:8", ["register:4040:8"]]
- 004859cc ["INT_ADD", "register:40f0:8", ["const:4859cc:8", "const:4:8"]]
- 004859cc ["CALLIND", null, ["register:0:8"]]
+ 00487bfc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00487bfc ["INT_ADD", "register:40f0:8", ["const:487bfc:8", "const:4:8"]]
+ 00487bfc ["CALLIND", null, ["register:0:8"]]
- 004859cc bytes 00013fd6
+ 00487bfc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-290e5c0b3f330da966a42ec42339d7d4"></a>

### [`004859e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/004859e8.md) → [`00487c18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487c18.md) FUN_00487c18

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`00482e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/00482e7c.md) [`00483bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00483/00483bfc.md) [`0048e504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e504.md) [`0064b5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064b/0064b5a8.md) [`0089e834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089e/0089e834.md) · 呼出先 6件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00485c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/00485c1c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 5件 [`004850ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00485/004850ac.md) [`00485e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00485/00485e2c.md) [`00490734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490734.md) [`0064d600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0064d/0064d600.md) [`008a1010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a1/008a1010.md) · 呼出先 6件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00487e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487e4c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00485a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/004859e8.md#insn-00485a4c) · [`00485a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/004859e8.md#insn-00485a88) · [`00485b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/004859e8.md#insn-00485b28)
- 新版 [`00487c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487c18.md#insn-00487c7c) · [`00487cb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487c18.md#insn-00487cb8) · [`00487d58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487c18.md#insn-00487d58)

~~~diff
- 00485a4c ["INT_ADD", "register:40f0:8", ["const:485a4c:8", "const:4:8"]]
- 00485a4c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00487c7c ["INT_ADD", "register:40f0:8", ["const:487c7c:8", "const:4:8"]]
+ 00487c7c ["CALL", null, ["callee:00c5cb00:8"]]
- 00485a4c bytes e54d1f94
+ 00487c7c bytes a1531f94
- 00485a88 ["INT_ADD", "register:40f0:8", ["const:485a88:8", "const:4:8"]]
- 00485a88 ["CALL", null, ["callee:00c5cc20:8"]]
+ 00487cb8 ["INT_ADD", "register:40f0:8", ["const:487cb8:8", "const:4:8"]]
+ 00487cb8 ["CALL", null, ["callee:00c5cc20:8"]]
- 00485a88 bytes 1e4e1f94
+ 00487cb8 bytes da531f94
- 00485b28 ["INT_ADD", "register:40f0:8", ["const:485b28:8", "const:4:8"]]
- 00485b28 ["CALL", null, ["callee:00487e4c:8"]]
+ 00487d58 ["INT_ADD", "register:40f0:8", ["const:487d58:8", "const:4:8"]]
+ 00487d58 ["CALL", null, ["callee:00487e4c:8"]]
- 00485b28 bytes 3d000094
+ 00487d58 bytes 3d000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-902d887a085b304ff086caa9107d4fb0"></a>

### [`00485c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/00485c1c.md) → [`00487e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487e4c.md) FUN_00487e4c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004859e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/004859e8.md) · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00487c18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487c18.md) · 呼出先 7件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00485cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/00485c1c.md#insn-00485cc4) · [`00485d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/00485c1c.md#insn-00485d80) · [`00485dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/00485c1c.md#insn-00485dd8)
- 新版 [`00487ef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487e4c.md#insn-00487ef4) · [`00487fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487e4c.md#insn-00487fb0) · [`00488008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00487/00487e4c.md#insn-00488008)

~~~diff
- 00485cc4 ["INT_ADD", "register:40f0:8", ["const:485cc4:8", "const:4:8"]]
- 00485cc4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00487ef4 ["INT_ADD", "register:40f0:8", ["const:487ef4:8", "const:4:8"]]
+ 00487ef4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00485cc4 bytes 3f4d1f94
+ 00487ef4 bytes fb521f94
- 00485d80 ["INT_ADD", "register:40f0:8", ["const:485d80:8", "const:4:8"]]
- 00485d80 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00487fb0 ["INT_ADD", "register:40f0:8", ["const:487fb0:8", "const:4:8"]]
+ 00487fb0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00485d80 bytes 104d1f94
+ 00487fb0 bytes cc521f94
- 00485dd8 ["INT_ADD", "register:40f0:8", ["const:485dd8:8", "const:4:8"]]
- 00485dd8 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00488008 ["INT_ADD", "register:40f0:8", ["const:488008:8", "const:4:8"]]
+ 00488008 ["CALL", null, ["callee:00c5cc50:8"]]
- 00485dd8 bytes 564d1f94
+ 00488008 bytes 12531f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e00b9284f8bb36dd8517ad2befaa436"></a>

### [`0048719c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/0048719c.md) → [`004893cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/004893cc.md) FUN_004893cc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004871c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/0048719c.md#insn-004871c4)
- 新版 [`004893f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/004893cc.md#insn-004893f4)

~~~diff
- 004871c4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004871c4 ["INT_ADD", "register:40f0:8", ["const:4871c4:8", "const:4:8"]]
- 004871c4 ["CALLIND", null, ["register:0:8"]]
+ 004893f4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004893f4 ["INT_ADD", "register:40f0:8", ["const:4893f4:8", "const:4:8"]]
+ 004893f4 ["CALLIND", null, ["register:0:8"]]
- 004871c4 bytes 20013fd6
+ 004893f4 bytes 20013fd6
~~~


<a id="compare-603307208cd224eb28b1597eee48f367"></a>

### [`004872b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/004872b4.md) → [`004894e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/004894e4.md) FUN_004894e4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004872d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/004872b4.md#insn-004872d0) · [`004872f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/004872b4.md#insn-004872f0)
- 新版 [`00489500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/004894e4.md#insn-00489500) · [`00489520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/004894e4.md#insn-00489520)

~~~diff
- 004872d0 ["INT_ADD", "register:40f0:8", ["const:4872d0:8", "const:4:8"]]
- 004872d0 ["CALL", null, ["callee:00c58950:8"]]
+ 00489500 ["INT_ADD", "register:40f0:8", ["const:489500:8", "const:4:8"]]
+ 00489500 ["CALL", null, ["callee:00c58950:8"]]
- 004872d0 bytes 54371f94
+ 00489500 bytes 143d1f94
- 004872f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 004872f0 ["INT_ADD", "register:40f0:8", ["const:4872f0:8", "const:4:8"]]
- 004872f0 ["CALLIND", null, ["register:0:8"]]
+ 00489520 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00489520 ["INT_ADD", "register:40f0:8", ["const:489520:8", "const:4:8"]]
+ 00489520 ["CALLIND", null, ["register:0:8"]]
- 004872f0 bytes 00013fd6
+ 00489520 bytes 00013fd6
~~~


<a id="compare-3e851b5c883c23069c8d6177d25b8955"></a>

### [`00487304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487304.md) → [`00489534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489534.md) FUN_00489534

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00487344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487304.md#insn-00487344) · [`00487360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487304.md#insn-00487360) · [`00487380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487304.md#insn-00487380)
- 新版 [`00489574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489534.md#insn-00489574) · [`00489590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489534.md#insn-00489590) · [`004895b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489534.md#insn-004895b0)

~~~diff
- 00487344 ["COPY", "register:0:8", ["register:4048:8"]]
- 00487344 ["INT_ADD", "register:40f0:8", ["const:487344:8", "const:4:8"]]
- 00487344 ["CALLIND", null, ["register:0:8"]]
+ 00489574 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00489574 ["INT_ADD", "register:40f0:8", ["const:489574:8", "const:4:8"]]
+ 00489574 ["CALLIND", null, ["register:0:8"]]
- 00487344 bytes 20013fd6
+ 00489574 bytes 20013fd6
- 00487360 ["COPY", "register:0:8", ["register:4040:8"]]
- 00487360 ["INT_ADD", "register:40f0:8", ["const:487360:8", "const:4:8"]]
- 00487360 ["CALLIND", null, ["register:0:8"]]
+ 00489590 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00489590 ["INT_ADD", "register:40f0:8", ["const:489590:8", "const:4:8"]]
+ 00489590 ["CALLIND", null, ["register:0:8"]]
- 00487360 bytes 00013fd6
+ 00489590 bytes 00013fd6
- 00487380 ["COPY", "register:0:8", ["register:4048:8"]]
- 00487380 ["INT_ADD", "register:40f0:8", ["const:487380:8", "const:4:8"]]
- 00487380 ["CALLIND", null, ["register:0:8"]]
+ 004895b0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004895b0 ["INT_ADD", "register:40f0:8", ["const:4895b0:8", "const:4:8"]]
+ 004895b0 ["CALLIND", null, ["register:0:8"]]
- 00487380 bytes 20013fd6
+ 004895b0 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e1d7f6597bb5c9ba6b3b6a578500d81"></a>

### [`00487710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487710.md) → [`00489940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489940.md) FUN_00489940

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00487748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487710.md#insn-00487748) · [`00487764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487710.md#insn-00487764) · [`00487778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487710.md#insn-00487778)
- 新版 [`00489978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489940.md#insn-00489978) · [`00489994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489940.md#insn-00489994) · [`004899a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489940.md#insn-004899a8)

~~~diff
- 00487748 ["COPY", "register:0:8", ["register:4040:8"]]
- 00487748 ["INT_ADD", "register:40f0:8", ["const:487748:8", "const:4:8"]]
- 00487748 ["CALLIND", null, ["register:0:8"]]
+ 00489978 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00489978 ["INT_ADD", "register:40f0:8", ["const:489978:8", "const:4:8"]]
+ 00489978 ["CALLIND", null, ["register:0:8"]]
- 00487748 bytes 00013fd6
+ 00489978 bytes 00013fd6
- 00487764 ["COPY", "register:0:8", ["register:4048:8"]]
- 00487764 ["INT_ADD", "register:40f0:8", ["const:487764:8", "const:4:8"]]
- 00487764 ["CALLIND", null, ["register:0:8"]]
+ 00489994 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00489994 ["INT_ADD", "register:40f0:8", ["const:489994:8", "const:4:8"]]
+ 00489994 ["CALLIND", null, ["register:0:8"]]
- 00487764 bytes 20013fd6
+ 00489994 bytes 20013fd6
- 00487778 ["COPY", "register:0:8", ["register:4040:8"]]
- 00487778 ["INT_ADD", "register:40f0:8", ["const:487778:8", "const:4:8"]]
- 00487778 ["CALLIND", null, ["register:0:8"]]
+ 004899a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004899a8 ["INT_ADD", "register:40f0:8", ["const:4899a8:8", "const:4:8"]]
+ 004899a8 ["CALLIND", null, ["register:0:8"]]
- 00487778 bytes 00013fd6
+ 004899a8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a5e18ddd9785d5662fd41ff6b87bfa4"></a>

### [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) → [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) FUN_00489edc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 132件 [`00444f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00444/00444f48.md) [`00445190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00445/00445190.md) [`0046ece0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ece0.md) [`0046f424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f424.md) [`004712a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/004712a4.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c598c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598c0.md)
- 新版 呼出元 132件 [`00447178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00447/00447178.md) [`004473c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00447/004473c0.md) [`00470f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470f10.md) [`00471654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/00471654.md) [`004734d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/004734d4.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d1e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d1e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00487cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md#insn-00487cd0) · [`00487ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md#insn-00487ce4) · [`00487d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md#insn-00487d08)
- 新版 [`00489f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md#insn-00489f00) · [`00489f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md#insn-00489f14) · [`00489f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md#insn-00489f38)

~~~diff
- 00487cd0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00487cd0 ["INT_ADD", "register:40f0:8", ["const:487cd0:8", "const:4:8"]]
- 00487cd0 ["CALLIND", null, ["register:0:8"]]
+ 00489f00 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00489f00 ["INT_ADD", "register:40f0:8", ["const:489f00:8", "const:4:8"]]
+ 00489f00 ["CALLIND", null, ["register:0:8"]]
- 00487cd0 bytes 00013fd6
+ 00489f00 bytes 00013fd6
- 00487ce4 ["INT_ADD", "register:40f0:8", ["const:487ce4:8", "const:4:8"]]
- 00487ce4 ["CALL", null, ["callee:00c5d1e0:8"]]
+ 00489f14 ["INT_ADD", "register:40f0:8", ["const:489f14:8", "const:4:8"]]
+ 00489f14 ["CALL", null, ["callee:00c5d1e0:8"]]
- 00487ce4 bytes f7461f94
+ 00489f14 bytes b34c1f94
- 00487d08 ["INT_ADD", "register:40f0:8", ["const:487d08:8", "const:4:8"]]
- 00487d08 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00489f38 ["INT_ADD", "register:40f0:8", ["const:489f38:8", "const:4:8"]]
+ 00489f38 ["CALL", null, ["callee:00c5cb30:8"]]
- 00487d08 bytes 42451f94
+ 00489f38 bytes fe4a1f94
~~~


<a id="compare-759528cc8291c63e14806d9bfc64ffec"></a>

### [`00487d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487d0c.md) → [`00489f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489f3c.md) FUN_00489f3c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`006e01dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e01dc.md) [`006e2e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e2/006e2e04.md) [`00813fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00813/00813fc8.md) [`00b14610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b14/00b14610.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c598e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598e0.md)
- 新版 呼出元 4件 [`006e22c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e2/006e22c0.md) [`006e4ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e4/006e4ee8.md) [`00816690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00816/00816690.md) [`00b17f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b17/00b17f2c.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d200.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00487d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487d0c.md#insn-00487d30) · [`00487d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487d0c.md#insn-00487d40) · [`00487d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487d0c.md#insn-00487d6c)
- 新版 [`00489f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489f3c.md#insn-00489f60) · [`00489f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489f3c.md#insn-00489f70) · [`00489f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489f3c.md#insn-00489f9c)

~~~diff
- 00487d30 ["COPY", "register:0:8", ["register:4040:8"]]
- 00487d30 ["INT_ADD", "register:40f0:8", ["const:487d30:8", "const:4:8"]]
- 00487d30 ["CALLIND", null, ["register:0:8"]]
+ 00489f60 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00489f60 ["INT_ADD", "register:40f0:8", ["const:489f60:8", "const:4:8"]]
+ 00489f60 ["CALLIND", null, ["register:0:8"]]
- 00487d30 bytes 00013fd6
+ 00489f60 bytes 00013fd6
- 00487d40 ["INT_ADD", "register:40f0:8", ["const:487d40:8", "const:4:8"]]
- 00487d40 ["CALL", null, ["callee:00c5d200:8"]]
+ 00489f70 ["INT_ADD", "register:40f0:8", ["const:489f70:8", "const:4:8"]]
+ 00489f70 ["CALL", null, ["callee:00c5d200:8"]]
- 00487d40 bytes e8461f94
+ 00489f70 bytes a44c1f94
- 00487d6c ["INT_ADD", "register:40f0:8", ["const:487d6c:8", "const:4:8"]]
- 00487d6c ["CALL", null, ["callee:00c5cb30:8"]]
+ 00489f9c ["INT_ADD", "register:40f0:8", ["const:489f9c:8", "const:4:8"]]
+ 00489f9c ["CALL", null, ["callee:00c5cb30:8"]]
- 00487d6c bytes 29451f94
+ 00489f9c bytes e54a1f94
~~~


<a id="compare-cc901672c1f353c130e58982036b59a3"></a>

### [`00487d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487d70.md) → [`00489fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489fa0.md) FUN_00489fa0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00726bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726bd4.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c598f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598f0.md)
- 新版 呼出元 1件 [`00728ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728ce4.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00487d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487d70.md#insn-00487d94) · [`00487da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487d70.md#insn-00487da4) · [`00487dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487d70.md#insn-00487dd0)
- 新版 [`00489fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489fa0.md#insn-00489fc4) · [`00489fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489fa0.md#insn-00489fd4) · [`0048a000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489fa0.md#insn-0048a000)

~~~diff
- 00487d94 ["COPY", "register:0:8", ["register:4040:8"]]
- 00487d94 ["INT_ADD", "register:40f0:8", ["const:487d94:8", "const:4:8"]]
- 00487d94 ["CALLIND", null, ["register:0:8"]]
+ 00489fc4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00489fc4 ["INT_ADD", "register:40f0:8", ["const:489fc4:8", "const:4:8"]]
+ 00489fc4 ["CALLIND", null, ["register:0:8"]]
- 00487d94 bytes 00013fd6
+ 00489fc4 bytes 00013fd6
- 00487da4 ["INT_ADD", "register:40f0:8", ["const:487da4:8", "const:4:8"]]
- 00487da4 ["CALL", null, ["callee:00c5d210:8"]]
+ 00489fd4 ["INT_ADD", "register:40f0:8", ["const:489fd4:8", "const:4:8"]]
+ 00489fd4 ["CALL", null, ["callee:00c5d210:8"]]
- 00487da4 bytes d3461f94
+ 00489fd4 bytes 8f4c1f94
- 00487dd0 ["INT_ADD", "register:40f0:8", ["const:487dd0:8", "const:4:8"]]
- 00487dd0 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0048a000 ["INT_ADD", "register:40f0:8", ["const:48a000:8", "const:4:8"]]
+ 0048a000 ["CALL", null, ["callee:00c5cb30:8"]]
- 00487dd0 bytes 10451f94
+ 0048a000 bytes cc4a1f94
~~~


<a id="compare-02889dfb510bb39e825cdb6eff0131a8"></a>

### [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md) → [`0048a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md) FUN_0048a004

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 63件 [`00444f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00444/00444f48.md) [`0046d490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d490.md) [`004712a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/004712a4.md) [`005b9f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9f54.md) [`005c6700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c6/005c6700.md) · 呼出先 2件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 63件 [`00447178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00447/00447178.md) [`0046f6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f6c0.md) [`004734d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/004734d4.md) [`005bc180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc180.md) [`005c892c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c8/005c892c.md) · 呼出先 2件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00487df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md#insn-00487df0) · [`00487e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md#insn-00487e54) · [`00487eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md#insn-00487eec)
- 新版 [`0048a020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md#insn-0048a020) · [`0048a084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md#insn-0048a084) · [`0048a11c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md#insn-0048a11c)

~~~diff
- 00487df0 ["COPY", "register:0:8", ["register:4048:8"]]
- 00487df0 ["INT_ADD", "register:40f0:8", ["const:487df0:8", "const:4:8"]]
- 00487df0 ["CALLIND", null, ["register:0:8"]]
+ 0048a020 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0048a020 ["INT_ADD", "register:40f0:8", ["const:48a020:8", "const:4:8"]]
+ 0048a020 ["CALLIND", null, ["register:0:8"]]
- 00487df0 bytes 20013fd6
+ 0048a020 bytes 20013fd6
- 00487e54 ["INT_ADD", "register:40f0:8", ["const:487e54:8", "const:4:8"]]
- 00487e54 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0048a084 ["INT_ADD", "register:40f0:8", ["const:48a084:8", "const:4:8"]]
+ 0048a084 ["CALL", null, ["callee:00c5cae0:8"]]
- 00487e54 bytes db441f94
+ 0048a084 bytes 974a1f94
- 00487eec ["INT_ADD", "register:40f0:8", ["const:487eec:8", "const:4:8"]]
- 00487eec ["CALL", null, ["callee:0043dd04:8"]]
+ 0048a11c ["INT_ADD", "register:40f0:8", ["const:48a11c:8", "const:4:8"]]
+ 0048a11c ["CALL", null, ["callee:0043dd04:8"]]
- 00487eec bytes facefe97
+ 0048a11c bytes facefe97
~~~


<a id="compare-768161383c1fd7eda00b7ab12580f48e"></a>

### [`00487ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487ef0.md) → [`0048a120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a120.md) FUN_0048a120

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 29件 [`005bb784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb784.md) [`005bc314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bc314.md) [`005bc638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bc638.md) [`005bc918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bc918.md) [`005e5c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e5/005e5c1c.md) · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59280.md)
- 新版 呼出元 29件 [`005bd9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bd/005bd9b0.md) [`005be540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005be/005be540.md) [`005be864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005be/005be864.md) [`005beb44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005be/005beb44.md) [`005e7e34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e7/005e7e34.md) · 呼出先 7件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cba0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00487f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487ef0.md#insn-00487f24) · [`00487f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487ef0.md#insn-00487f40) · [`00487fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487ef0.md#insn-00487fb8)
- 新版 [`0048a154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a120.md#insn-0048a154) · [`0048a170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a120.md#insn-0048a170) · [`0048a1e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a120.md#insn-0048a1e8)

~~~diff
- 00487f24 ["COPY", "register:0:8", ["register:4040:8"]]
- 00487f24 ["INT_ADD", "register:40f0:8", ["const:487f24:8", "const:4:8"]]
- 00487f24 ["CALLIND", null, ["register:0:8"]]
+ 0048a154 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048a154 ["INT_ADD", "register:40f0:8", ["const:48a154:8", "const:4:8"]]
+ 0048a154 ["CALLIND", null, ["register:0:8"]]
- 00487f24 bytes 00013fd6
+ 0048a154 bytes 00013fd6
- 00487f40 ["COPY", "register:0:8", ["register:4040:8"]]
- 00487f40 ["INT_ADD", "register:40f0:8", ["const:487f40:8", "const:4:8"]]
- 00487f40 ["CALLIND", null, ["register:0:8"]]
+ 0048a170 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048a170 ["INT_ADD", "register:40f0:8", ["const:48a170:8", "const:4:8"]]
+ 0048a170 ["CALLIND", null, ["register:0:8"]]
- 00487f40 bytes 00013fd6
+ 0048a170 bytes 00013fd6
- 00487fb8 ["INT_ADD", "register:40f0:8", ["const:487fb8:8", "const:4:8"]]
- 00487fb8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0048a1e8 ["INT_ADD", "register:40f0:8", ["const:48a1e8:8", "const:4:8"]]
+ 0048a1e8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00487fb8 bytes 82441f94
+ 0048a1e8 bytes 3e4a1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-81fac0ce02bdadd57aa57c70813033fb"></a>

### [`004882d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004882d8.md) → [`0048a508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a508.md) FUN_0048a508

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004883c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004883c4.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c59900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59900.md)
- 新版 呼出元 1件 [`0048a5f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a5f4.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5d220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d220.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00488300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004882d8.md#insn-00488300) · [`00488324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004882d8.md#insn-00488324) · [`0048837c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004882d8.md#insn-0048837c)
- 新版 [`0048a530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a508.md#insn-0048a530) · [`0048a554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a508.md#insn-0048a554) · [`0048a5ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a508.md#insn-0048a5ac)

~~~diff
- 00488300 ["INT_ADD", "register:40f0:8", ["const:488300:8", "const:4:8"]]
- 00488300 ["CALL", null, ["callee:00c5d220:8"]]
+ 0048a530 ["INT_ADD", "register:40f0:8", ["const:48a530:8", "const:4:8"]]
+ 0048a530 ["CALL", null, ["callee:00c5d220:8"]]
- 00488300 bytes 80451f94
+ 0048a530 bytes 3c4b1f94
- 00488324 ["INT_ADD", "register:40f0:8", ["const:488324:8", "const:4:8"]]
- 00488324 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0048a554 ["INT_ADD", "register:40f0:8", ["const:48a554:8", "const:4:8"]]
+ 0048a554 ["CALL", null, ["callee:00c5cb00:8"]]
- 00488324 bytes af431f94
+ 0048a554 bytes 6b491f94
- 0048837c ["INT_ADD", "register:40f0:8", ["const:48837c:8", "const:4:8"]]
- 0048837c ["CALL", null, ["callee:00c5cef0:8"]]
+ 0048a5ac ["INT_ADD", "register:40f0:8", ["const:48a5ac:8", "const:4:8"]]
+ 0048a5ac ["CALL", null, ["callee:00c5cef0:8"]]
- 0048837c bytes 95441f94
+ 0048a5ac bytes 514a1f94
~~~


<a id="compare-0bdb670e3b12a4ecf13083107ae9e2cf"></a>

### [`004883c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004883c4.md) → [`0048a5f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a5f4.md) FUN_0048a5f4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`0043daec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043daec.md) [`004712a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/004712a4.md) [`00488b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488b00.md) [`00a394b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a394b8.md) [`00b12400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b12/00b12400.md) · 呼出先 4件 [`004882d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004882d8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md)
- 新版 呼出元 5件 [`0043fd1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043f/0043fd1c.md) [`004734d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/004734d4.md) [`0048ad30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048ad30.md) [`00a3c660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3c/00a3c660.md) [`00b15d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b15/00b15d1c.md) · 呼出先 4件 [`0048a508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a508.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00488400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004883c4.md#insn-00488400) · [`0048840c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004883c4.md#insn-0048840c) · [`0048841c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004883c4.md#insn-0048841c)
- 新版 [`0048a630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a5f4.md#insn-0048a630) · [`0048a63c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a5f4.md#insn-0048a63c) · [`0048a64c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a5f4.md#insn-0048a64c)

~~~diff
- 00488400 ["COPY", "register:0:8", ["register:4048:8"]]
- 00488400 ["INT_ADD", "register:40f0:8", ["const:488400:8", "const:4:8"]]
- 00488400 ["CALLIND", null, ["register:0:8"]]
+ 0048a630 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0048a630 ["INT_ADD", "register:40f0:8", ["const:48a630:8", "const:4:8"]]
+ 0048a630 ["CALLIND", null, ["register:0:8"]]
- 00488400 bytes 20013fd6
+ 0048a630 bytes 20013fd6
- 0048840c ["INT_ADD", "register:40f0:8", ["const:48840c:8", "const:4:8"]]
- 0048840c ["CALL", null, ["callee:0048a508:8"]]
+ 0048a63c ["INT_ADD", "register:40f0:8", ["const:48a63c:8", "const:4:8"]]
+ 0048a63c ["CALL", null, ["callee:0048a508:8"]]
- 0048840c bytes b3ffff97
+ 0048a63c bytes b3ffff97
- 0048841c ["INT_ADD", "register:40f0:8", ["const:48841c:8", "const:4:8"]]
- 0048841c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0048a64c ["INT_ADD", "register:40f0:8", ["const:48a64c:8", "const:4:8"]]
+ 0048a64c ["CALL", null, ["callee:00c5cb00:8"]]
- 0048841c bytes 71431f94
+ 0048a64c bytes 2d491f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dee84a43ef2f38a0ab078e50c79eb93d"></a>

### [`004884e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004884e8.md) → [`0048a718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a718.md) FUN_0048a718

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 14件 [`0043daec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043daec.md) [`0046ece0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ece0.md) [`0046f424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f424.md) [`0047b280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b280.md) [`00489534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489534.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md)
- 新版 呼出元 14件 [`0043fd1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043f/0043fd1c.md) [`00470f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470f10.md) [`00471654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/00471654.md) [`0047d4b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d4b0.md) [`0048b764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b764.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00488530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004884e8.md#insn-00488530) · [`0048857c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004884e8.md#insn-0048857c) · [`004885d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004884e8.md#insn-004885d8)
- 新版 [`0048a760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a718.md#insn-0048a760) · [`0048a7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a718.md#insn-0048a7ac) · [`0048a808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a718.md#insn-0048a808)

~~~diff
- 00488530 ["INT_ADD", "register:40f0:8", ["const:488530:8", "const:4:8"]]
- 00488530 ["CALL", null, ["callee:00c5cc20:8"]]
+ 0048a760 ["INT_ADD", "register:40f0:8", ["const:48a760:8", "const:4:8"]]
+ 0048a760 ["CALL", null, ["callee:00c5cc20:8"]]
- 00488530 bytes 74431f94
+ 0048a760 bytes 30491f94
- 0048857c ["INT_ADD", "register:40f0:8", ["const:48857c:8", "const:4:8"]]
- 0048857c ["CALL", null, ["callee:00c5cc20:8"]]
+ 0048a7ac ["INT_ADD", "register:40f0:8", ["const:48a7ac:8", "const:4:8"]]
+ 0048a7ac ["CALL", null, ["callee:00c5cc20:8"]]
- 0048857c bytes 61431f94
+ 0048a7ac bytes 1d491f94
- 004885d8 ["INT_ADD", "register:40f0:8", ["const:4885d8:8", "const:4:8"]]
- 004885d8 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0048a808 ["INT_ADD", "register:40f0:8", ["const:48a808:8", "const:4:8"]]
+ 0048a808 ["CALL", null, ["callee:00c5cb30:8"]]
- 004885d8 bytes 0e431f94
+ 0048a808 bytes ca481f94
~~~


<a id="compare-2c01ee29ca3909bc3a68ac14216892e1"></a>

### [`004885dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004885dc.md) → [`0048a80c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a80c.md) FUN_0048a80c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 15件 [`005c6700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c6/005c6700.md) [`0063e110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063e/0063e110.md) [`00677e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00677/00677e40.md) [`0080c920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c920.md) [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) · 呼出先 2件 [`0048865c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/0048865c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 15件 [`005c892c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c8/005c892c.md) [`0064016c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00640/0064016c.md) [`00679e84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00679/00679e84.md) [`0080efa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080efa8.md) [`0081e028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081e/0081e028.md) · 呼出先 2件 [`0048a88c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a88c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00488614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004885dc.md#insn-00488614) · [`0048862c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004885dc.md#insn-0048862c) · [`00488658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004885dc.md#insn-00488658)
- 新版 [`0048a844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a80c.md#insn-0048a844) · [`0048a85c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a80c.md#insn-0048a85c) · [`0048a888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a80c.md#insn-0048a888)

~~~diff
- 00488614 ["COPY", "register:0:8", ["register:4040:8"]]
- 00488614 ["INT_ADD", "register:40f0:8", ["const:488614:8", "const:4:8"]]
- 00488614 ["CALLIND", null, ["register:0:8"]]
+ 0048a844 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048a844 ["INT_ADD", "register:40f0:8", ["const:48a844:8", "const:4:8"]]
+ 0048a844 ["CALLIND", null, ["register:0:8"]]
- 00488614 bytes 00013fd6
+ 0048a844 bytes 00013fd6
- 0048862c ["INT_ADD", "register:40f0:8", ["const:48862c:8", "const:4:8"]]
- 0048862c ["CALL", null, ["callee:0048a88c:8"]]
+ 0048a85c ["INT_ADD", "register:40f0:8", ["const:48a85c:8", "const:4:8"]]
+ 0048a85c ["CALL", null, ["callee:0048a88c:8"]]
- 0048862c bytes 0c000094
+ 0048a85c bytes 0c000094
- 00488658 ["INT_ADD", "register:40f0:8", ["const:488658:8", "const:4:8"]]
- 00488658 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0048a888 ["INT_ADD", "register:40f0:8", ["const:48a888:8", "const:4:8"]]
+ 0048a888 ["CALL", null, ["callee:00c5cb30:8"]]
- 00488658 bytes ee421f94
+ 0048a888 bytes aa481f94
~~~


<a id="compare-1b0f67106fa3745bb0344b7db3d9fe3b"></a>

### [`0048865c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/0048865c.md) → [`0048a88c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a88c.md) FUN_0048a88c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004885dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004885dc.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00489134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489134.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md)
- 新版 呼出元 1件 [`0048a80c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a80c.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0048b364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b364.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004886ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/0048865c.md#insn-004886ac) · [`00488718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/0048865c.md#insn-00488718) · [`00488744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/0048865c.md#insn-00488744)
- 新版 [`0048a8dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a88c.md#insn-0048a8dc) · [`0048a948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a88c.md#insn-0048a948) · [`0048a974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a88c.md#insn-0048a974)

~~~diff
- 004886ac ["INT_ADD", "register:40f0:8", ["const:4886ac:8", "const:4:8"]]
- 004886ac ["CALL", null, ["callee:00c5cc20:8"]]
+ 0048a8dc ["INT_ADD", "register:40f0:8", ["const:48a8dc:8", "const:4:8"]]
+ 0048a8dc ["CALL", null, ["callee:00c5cc20:8"]]
- 004886ac bytes 15431f94
+ 0048a8dc bytes d1481f94
- 00488718 ["INT_ADD", "register:40f0:8", ["const:488718:8", "const:4:8"]]
- 00488718 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0048a948 ["INT_ADD", "register:40f0:8", ["const:48a948:8", "const:4:8"]]
+ 0048a948 ["CALL", null, ["callee:00c5cae0:8"]]
- 00488718 bytes aa421f94
+ 0048a948 bytes 66481f94
- 00488744 ["INT_ADD", "register:40f0:8", ["const:488744:8", "const:4:8"]]
- 00488744 ["CALL", null, ["callee:00c5cc50:8"]]
+ 0048a974 ["INT_ADD", "register:40f0:8", ["const:48a974:8", "const:4:8"]]
+ 0048a974 ["CALL", null, ["callee:00c5cc50:8"]]
- 00488744 bytes fb421f94
+ 0048a974 bytes b7481f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f07638b5596cd30abaa6f1e864d045d"></a>

### [`004887a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004887a4.md) → [`0048a9d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a9d4.md) FUN_0048a9d4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 28件 [`005e98f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e9/005e98f4.md) [`006631f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00663/006631f4.md) [`006691f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00669/006691f0.md) [`00685ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00685/00685ee4.md) [`006a41dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a41dc.md) · 呼出先 2件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 28件 [`005ebb0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005eb/005ebb0c.md) [`00665240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00665/00665240.md) [`0066b23c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066b/0066b23c.md) [`00687f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00687/00687f1c.md) [`006a6214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a6/006a6214.md) · 呼出先 2件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00488824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004887a4.md#insn-00488824) · [`004888c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004887a4.md#insn-004888c4)
- 新版 [`0048aa54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a9d4.md#insn-0048aa54) · [`0048aaf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a9d4.md#insn-0048aaf4)

~~~diff
- 00488824 ["INT_ADD", "register:40f0:8", ["const:488824:8", "const:4:8"]]
- 00488824 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0048aa54 ["INT_ADD", "register:40f0:8", ["const:48aa54:8", "const:4:8"]]
+ 0048aa54 ["CALL", null, ["callee:00c5cae0:8"]]
- 00488824 bytes 67421f94
+ 0048aa54 bytes 23481f94
- 004888c4 ["INT_ADD", "register:40f0:8", ["const:4888c4:8", "const:4:8"]]
- 004888c4 ["CALL", null, ["callee:0043dd04:8"]]
+ 0048aaf4 ["INT_ADD", "register:40f0:8", ["const:48aaf4:8", "const:4:8"]]
+ 0048aaf4 ["CALL", null, ["callee:0043dd04:8"]]
- 004888c4 bytes 84ccfe97
+ 0048aaf4 bytes 84ccfe97
~~~


<a id="compare-30076d76a6d261114a2625b42fe83d8a"></a>

### [`00488914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488914.md) → [`0048ab44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048ab44.md) FUN_0048ab44

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048893c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488914.md#insn-0048893c) · [`0048895c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488914.md#insn-0048895c) · [`0048896c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488914.md#insn-0048896c)
- 新版 [`0048ab6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048ab44.md#insn-0048ab6c) · [`0048ab8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048ab44.md#insn-0048ab8c) · [`0048ab9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048ab44.md#insn-0048ab9c)

~~~diff
- 0048893c ["COPY", "register:0:8", ["register:4040:8"]]
- 0048893c ["INT_ADD", "register:40f0:8", ["const:48893c:8", "const:4:8"]]
- 0048893c ["CALLIND", null, ["register:0:8"]]
+ 0048ab6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048ab6c ["INT_ADD", "register:40f0:8", ["const:48ab6c:8", "const:4:8"]]
+ 0048ab6c ["CALLIND", null, ["register:0:8"]]
- 0048893c bytes 00013fd6
+ 0048ab6c bytes 00013fd6
- 0048895c ["COPY", "register:0:8", ["register:4040:8"]]
- 0048895c ["INT_ADD", "register:40f0:8", ["const:48895c:8", "const:4:8"]]
- 0048895c ["CALLIND", null, ["register:0:8"]]
+ 0048ab8c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048ab8c ["INT_ADD", "register:40f0:8", ["const:48ab8c:8", "const:4:8"]]
+ 0048ab8c ["CALLIND", null, ["register:0:8"]]
- 0048895c bytes 00013fd6
+ 0048ab8c bytes 00013fd6
- 0048896c ["INT_ADD", "register:40f0:8", ["const:48896c:8", "const:4:8"]]
- 0048896c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0048ab9c ["INT_ADD", "register:40f0:8", ["const:48ab9c:8", "const:4:8"]]
+ 0048ab9c ["CALL", null, ["callee:00c5cb00:8"]]
- 0048896c bytes 1d421f94
+ 0048ab9c bytes d9471f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09d4306522204c3b58e2de4aedda10c5"></a>

### [`004889c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004889c8.md) → [`0048abf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048abf8.md) FUN_0048abf8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 144件 [`0043daec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043daec.md) [`00444f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00444/00444f48.md) [`00445190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00445/00445190.md) [`0046d490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d490.md) [`0046ece0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ece0.md) · 呼出先 1件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md)
- 新版 呼出元 144件 [`0043fd1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043f/0043fd1c.md) [`00447178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00447/00447178.md) [`004473c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00447/004473c0.md) [`0046f6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f6c0.md) [`00470f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470f10.md) · 呼出先 1件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004889e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004889c8.md#insn-004889e8)
- 新版 [`0048ac18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048abf8.md#insn-0048ac18)

~~~diff
- 004889e8 ["INT_ADD", "register:40f0:8", ["const:4889e8:8", "const:4:8"]]
- 004889e8 ["CALL", null, ["callee:00c5cef0:8"]]
+ 0048ac18 ["INT_ADD", "register:40f0:8", ["const:48ac18:8", "const:4:8"]]
+ 0048ac18 ["CALL", null, ["callee:00c5cef0:8"]]
- 004889e8 bytes fa421f94
+ 0048ac18 bytes b6481f94
~~~


<a id="compare-edd893f6220f1a1b99fb2ca38e54ddec"></a>

### [`00488a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488a34.md) → [`0048ac64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048ac64.md) FUN_0048ac64

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`005510a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005510a8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c594e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594e0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`005532d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005532d8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5ce00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce00.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00488a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488a34.md#insn-00488a74) · [`00488a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488a34.md#insn-00488a80) · [`00488a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488a34.md#insn-00488a90)
- 新版 [`0048aca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048ac64.md#insn-0048aca4) · [`0048acb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048ac64.md#insn-0048acb0) · [`0048acc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048ac64.md#insn-0048acc0)

~~~diff
- 00488a74 ["INT_ADD", "register:40f0:8", ["const:488a74:8", "const:4:8"]]
- 00488a74 ["CALL", null, ["callee:00c5ce00:8"]]
+ 0048aca4 ["INT_ADD", "register:40f0:8", ["const:48aca4:8", "const:4:8"]]
+ 0048aca4 ["CALL", null, ["callee:00c5ce00:8"]]
- 00488a74 bytes 9b421f94
+ 0048aca4 bytes 57481f94
- 00488a80 ["INT_ADD", "register:40f0:8", ["const:488a80:8", "const:4:8"]]
- 00488a80 ["CALL", null, ["callee:005532d8:8"]]
+ 0048acb0 ["INT_ADD", "register:40f0:8", ["const:48acb0:8", "const:4:8"]]
+ 0048acb0 ["CALL", null, ["callee:005532d8:8"]]
- 00488a80 bytes 8a210394
+ 0048acb0 bytes 8a210394
- 00488a90 ["INT_ADD", "register:40f0:8", ["const:488a90:8", "const:4:8"]]
- 00488a90 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0048acc0 ["INT_ADD", "register:40f0:8", ["const:48acc0:8", "const:4:8"]]
+ 0048acc0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00488a90 bytes d4411f94
+ 0048acc0 bytes 90471f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c8034d02bd0a26296171d4e1f138fe95"></a>

### [`00489110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489110.md) → [`0048b340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b340.md) FUN_0048b340

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00489038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489038.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0048b268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b268.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00489120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489110.md#insn-00489120)
- 新版 [`0048b350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b340.md#insn-0048b350)

~~~diff
- 00489120 ["INT_ADD", "register:40f0:8", ["const:489120:8", "const:4:8"]]
- 00489120 ["CALL", null, ["callee:0048b268:8"]]
+ 0048b350 ["INT_ADD", "register:40f0:8", ["const:48b350:8", "const:4:8"]]
+ 0048b350 ["CALL", null, ["callee:0048b268:8"]]
- 00489120 bytes c6ffff97
+ 0048b350 bytes c6ffff97
~~~


<a id="compare-9255579fb287470f02eb9cb4815ded46"></a>

### [`00489504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489504.md) → [`0048b734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b734.md) FUN_0048b734

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0047e97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047e97c.md) [`0062a1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a1c0.md) [`0098ef70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098e/0098ef70.md) · 呼出先 2件 [`00489534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489534.md) [`00489818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489818.md)
- 新版 呼出元 3件 [`00480bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480bac.md) [`0062c208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0062c/0062c208.md) [`0099210c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00992/0099210c.md) · 呼出先 2件 [`0048b764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b764.md) [`0048ba48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048ba48.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00489514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489504.md#insn-00489514) · [`00489520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489504.md#insn-00489520)
- 新版 [`0048b744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b734.md#insn-0048b744) · [`0048b750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b734.md#insn-0048b750)

~~~diff
- 00489514 ["INT_ADD", "register:40f0:8", ["const:489514:8", "const:4:8"]]
- 00489514 ["CALL", null, ["callee:0048b764:8"]]
+ 0048b744 ["INT_ADD", "register:40f0:8", ["const:48b744:8", "const:4:8"]]
+ 0048b744 ["CALL", null, ["callee:0048b764:8"]]
- 00489514 bytes 08000094
+ 0048b744 bytes 08000094
- 00489520 ["INT_ADD", "register:40f0:8", ["const:489520:8", "const:4:8"]]
- 00489520 ["CALL", null, ["callee:0048ba48:8"]]
+ 0048b750 ["INT_ADD", "register:40f0:8", ["const:48b750:8", "const:4:8"]]
+ 0048b750 ["CALL", null, ["callee:0048ba48:8"]]
- 00489520 bytes be000094
+ 0048b750 bytes be000094
~~~


<a id="compare-991ed6d3403c51d9054a558da815ae6f"></a>

### [`00489818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489818.md) → [`0048ba48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048ba48.md) FUN_0048ba48

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`00489504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489504.md) [`0048ab78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048ab78.md) [`0048af90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048af90.md) [`00498540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498540.md) [`0049b094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b094.md) · 呼出先 6件 [`0055c6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c6d0.md) [`0055e984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e984.md) [`0055e98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e98c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 6件 [`0048b734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b734.md) [`0048cda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cda8.md) [`0048d1c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d1c0.md) [`0049a770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a770.md) [`0049d2c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d2c4.md) · 呼出先 6件 [`0055e900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e900.md) [`00560bb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560bb4.md) [`00560bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560bbc.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00489848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489818.md#insn-00489848) · [`00489868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489818.md#insn-00489868) · [`0048987c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489818.md#insn-0048987c)
- 新版 [`0048ba78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048ba48.md#insn-0048ba78) · [`0048ba98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048ba48.md#insn-0048ba98) · [`0048baac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048ba48.md#insn-0048baac)

~~~diff
- 00489848 ["INT_ADD", "register:40f0:8", ["const:489848:8", "const:4:8"]]
- 00489848 ["CALL", null, ["callee:0055e900:8"]]
+ 0048ba78 ["INT_ADD", "register:40f0:8", ["const:48ba78:8", "const:4:8"]]
+ 0048ba78 ["CALL", null, ["callee:0055e900:8"]]
- 00489848 bytes a24b0394
+ 0048ba78 bytes a24b0394
- 00489868 ["INT_ADD", "register:40f0:8", ["const:489868:8", "const:4:8"]]
- 00489868 ["CALL", null, ["callee:00c58950:8"]]
+ 0048ba98 ["INT_ADD", "register:40f0:8", ["const:48ba98:8", "const:4:8"]]
+ 0048ba98 ["CALL", null, ["callee:00c58950:8"]]
- 00489868 bytes ee2d1f94
+ 0048ba98 bytes ae331f94
- 0048987c ["COPY", "register:0:8", ["register:4040:8"]]
- 0048987c ["INT_ADD", "register:40f0:8", ["const:48987c:8", "const:4:8"]]
- 0048987c ["CALLIND", null, ["register:0:8"]]
+ 0048baac ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048baac ["INT_ADD", "register:40f0:8", ["const:48baac:8", "const:4:8"]]
+ 0048baac ["CALLIND", null, ["register:0:8"]]
- 0048987c bytes 00013fd6
+ 0048baac bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82b7fa6de06e91951b3a8bd610e7eaaf"></a>

### [`00489934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489934.md) → [`0048bb64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048bb64.md) FUN_0048bb64

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00489534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489534.md) [`0048a20c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a20c.md) [`00498540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498540.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 3件 [`0048b764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b764.md) [`0048c43c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c43c.md) [`0049a770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a770.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00489960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489934.md#insn-00489960) · [`00489974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489934.md#insn-00489974) · [`0048997c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489934.md#insn-0048997c)
- 新版 [`0048bb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048bb64.md#insn-0048bb90) · [`0048bba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048bb64.md#insn-0048bba4) · [`0048bbac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048bb64.md#insn-0048bbac)

~~~diff
- 00489960 ["INT_ADD", "register:40f0:8", ["const:489960:8", "const:4:8"]]
- 00489960 ["CALL", null, ["callee:00c58950:8"]]
+ 0048bb90 ["INT_ADD", "register:40f0:8", ["const:48bb90:8", "const:4:8"]]
+ 0048bb90 ["CALL", null, ["callee:00c58950:8"]]
- 00489960 bytes b02d1f94
+ 0048bb90 bytes 70331f94
- 00489974 ["COPY", "register:0:8", ["register:4040:8"]]
- 00489974 ["INT_ADD", "register:40f0:8", ["const:489974:8", "const:4:8"]]
- 00489974 ["CALLIND", null, ["register:0:8"]]
+ 0048bba4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048bba4 ["INT_ADD", "register:40f0:8", ["const:48bba4:8", "const:4:8"]]
+ 0048bba4 ["CALLIND", null, ["register:0:8"]]
- 00489974 bytes 00013fd6
+ 0048bba4 bytes 00013fd6
- 0048997c ["INT_ADD", "register:40f0:8", ["const:48997c:8", "const:4:8"]]
- 0048997c ["CALL", null, ["callee:00c5cad0:8"]]
+ 0048bbac ["INT_ADD", "register:40f0:8", ["const:48bbac:8", "const:4:8"]]
+ 0048bbac ["CALL", null, ["callee:00c5cad0:8"]]
- 0048997c bytes 0d3e1f94
+ 0048bbac bytes c9431f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-132cd67dc2b95e8136f63c6ee3a47262"></a>

### [`0048a1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a1bc.md) → [`0048c3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c3ec.md) FUN_0048c3ec

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048a1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a1bc.md#insn-0048a1d8) · [`0048a1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a1bc.md#insn-0048a1f8)
- 新版 [`0048c408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c3ec.md#insn-0048c408) · [`0048c428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c3ec.md#insn-0048c428)

~~~diff
- 0048a1d8 ["INT_ADD", "register:40f0:8", ["const:48a1d8:8", "const:4:8"]]
- 0048a1d8 ["CALL", null, ["callee:00c58950:8"]]
+ 0048c408 ["INT_ADD", "register:40f0:8", ["const:48c408:8", "const:4:8"]]
+ 0048c408 ["CALL", null, ["callee:00c58950:8"]]
- 0048a1d8 bytes 922b1f94
+ 0048c408 bytes 52311f94
- 0048a1f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0048a1f8 ["INT_ADD", "register:40f0:8", ["const:48a1f8:8", "const:4:8"]]
- 0048a1f8 ["CALLIND", null, ["register:0:8"]]
+ 0048c428 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048c428 ["INT_ADD", "register:40f0:8", ["const:48c428:8", "const:4:8"]]
+ 0048c428 ["CALLIND", null, ["register:0:8"]]
- 0048a1f8 bytes 00013fd6
+ 0048c428 bytes 00013fd6
~~~


<a id="compare-762d291ca685ccd7ab13ccc3c4369513"></a>

### [`0048a20c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a20c.md) → [`0048c43c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c43c.md) FUN_0048c43c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a9a78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a78c.md) · 呼出先 7件 [`00489934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489934.md) [`0055e97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e97c.md) [`0055e984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e984.md) [`0055e98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e98c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 1件 [`00a9dad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9d/00a9dad8.md) · 呼出先 7件 [`0048bb64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048bb64.md) [`00560bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560bac.md) [`00560bb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560bb4.md) [`00560bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560bbc.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048a228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a20c.md#insn-0048a228) · [`0048a23c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a20c.md#insn-0048a23c) · [`0048a254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a20c.md#insn-0048a254)
- 新版 [`0048c458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c43c.md#insn-0048c458) · [`0048c46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c43c.md#insn-0048c46c) · [`0048c484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c43c.md#insn-0048c484)

~~~diff
- 0048a228 ["INT_ADD", "register:40f0:8", ["const:48a228:8", "const:4:8"]]
- 0048a228 ["CALL", null, ["callee:0048bb64:8"]]
+ 0048c458 ["INT_ADD", "register:40f0:8", ["const:48c458:8", "const:4:8"]]
+ 0048c458 ["CALL", null, ["callee:0048bb64:8"]]
- 0048a228 bytes c3fdff97
+ 0048c458 bytes c3fdff97
- 0048a23c ["INT_ADD", "register:40f0:8", ["const:48a23c:8", "const:4:8"]]
- 0048a23c ["CALL", null, ["callee:00c58920:8"]]
+ 0048c46c ["INT_ADD", "register:40f0:8", ["const:48c46c:8", "const:4:8"]]
+ 0048c46c ["CALL", null, ["callee:00c58920:8"]]
- 0048a23c bytes 6d2b1f94
+ 0048c46c bytes 2d311f94
- 0048a254 ["INT_ADD", "register:40f0:8", ["const:48a254:8", "const:4:8"]]
- 0048a254 ["CALL", null, ["callee:00c58950:8"]]
+ 0048c484 ["INT_ADD", "register:40f0:8", ["const:48c484:8", "const:4:8"]]
+ 0048c484 ["CALL", null, ["callee:00c58950:8"]]
- 0048a254 bytes 732b1f94
+ 0048c484 bytes 33311f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6862dc17869d7121e2b9ddef05594145"></a>

### [`0048aa00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aa00.md) → [`0048cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cc30.md) FUN_0048cc30

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0048a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2e0.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0048c510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c510.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048aa2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aa00.md#insn-0048aa2c) · [`0048aa40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aa00.md#insn-0048aa40) · [`0048aa48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aa00.md#insn-0048aa48)
- 新版 [`0048cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cc30.md#insn-0048cc5c) · [`0048cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cc30.md#insn-0048cc70) · [`0048cc78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cc30.md#insn-0048cc78)

~~~diff
- 0048aa2c ["INT_ADD", "register:40f0:8", ["const:48aa2c:8", "const:4:8"]]
- 0048aa2c ["CALL", null, ["callee:00c58950:8"]]
+ 0048cc5c ["INT_ADD", "register:40f0:8", ["const:48cc5c:8", "const:4:8"]]
+ 0048cc5c ["CALL", null, ["callee:00c58950:8"]]
- 0048aa2c bytes 7d291f94
+ 0048cc5c bytes 3d2f1f94
- 0048aa40 ["COPY", "register:0:8", ["register:4040:8"]]
- 0048aa40 ["INT_ADD", "register:40f0:8", ["const:48aa40:8", "const:4:8"]]
- 0048aa40 ["CALLIND", null, ["register:0:8"]]
+ 0048cc70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048cc70 ["INT_ADD", "register:40f0:8", ["const:48cc70:8", "const:4:8"]]
+ 0048cc70 ["CALLIND", null, ["register:0:8"]]
- 0048aa40 bytes 00013fd6
+ 0048cc70 bytes 00013fd6
- 0048aa48 ["INT_ADD", "register:40f0:8", ["const:48aa48:8", "const:4:8"]]
- 0048aa48 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0048cc78 ["INT_ADD", "register:40f0:8", ["const:48cc78:8", "const:4:8"]]
+ 0048cc78 ["CALL", null, ["callee:00c5cad0:8"]]
- 0048aa48 bytes da391f94
+ 0048cc78 bytes 963f1f94
~~~


<a id="compare-48bf3aa5e792738f118938ce6c9e054e"></a>

### [`0048aa5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aa5c.md) → [`0048cc8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cc8c.md) FUN_0048cc8c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0048a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2e0.md) [`00591088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591088.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`0048c510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c510.md) [`005932b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/005932b8.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048aa78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aa5c.md#insn-0048aa78) · [`0048aa98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aa5c.md#insn-0048aa98)
- 新版 [`0048cca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cc8c.md#insn-0048cca8) · [`0048ccc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cc8c.md#insn-0048ccc8)

~~~diff
- 0048aa78 ["INT_ADD", "register:40f0:8", ["const:48aa78:8", "const:4:8"]]
- 0048aa78 ["CALL", null, ["callee:00c58950:8"]]
+ 0048cca8 ["INT_ADD", "register:40f0:8", ["const:48cca8:8", "const:4:8"]]
+ 0048cca8 ["CALL", null, ["callee:00c58950:8"]]
- 0048aa78 bytes 6a291f94
+ 0048cca8 bytes 2a2f1f94
- 0048aa98 ["COPY", "register:0:8", ["register:4040:8"]]
- 0048aa98 ["INT_ADD", "register:40f0:8", ["const:48aa98:8", "const:4:8"]]
- 0048aa98 ["CALLIND", null, ["register:0:8"]]
+ 0048ccc8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048ccc8 ["INT_ADD", "register:40f0:8", ["const:48ccc8:8", "const:4:8"]]
+ 0048ccc8 ["CALLIND", null, ["register:0:8"]]
- 0048aa98 bytes 00013fd6
+ 0048ccc8 bytes 00013fd6
~~~


<a id="compare-3de2b39d1975f95cd984bc1854e295c7"></a>

### [`0048ab78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048ab78.md) → [`0048cda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cda8.md) FUN_0048cda8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0047ec4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047ec4c.md) [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) · 呼出先 2件 [`00489818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489818.md) [`0048aba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aba4.md)
- 新版 呼出元 2件 [`00480e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480e7c.md) [`007c19e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c19e0.md) · 呼出先 2件 [`0048ba48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048ba48.md) [`0048cdd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cdd4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048ab88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048ab78.md#insn-0048ab88) · [`0048ab90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048ab78.md#insn-0048ab90)
- 新版 [`0048cdb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cda8.md#insn-0048cdb8) · [`0048cdc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cda8.md#insn-0048cdc0)

~~~diff
- 0048ab88 ["INT_ADD", "register:40f0:8", ["const:48ab88:8", "const:4:8"]]
- 0048ab88 ["CALL", null, ["callee:0048cdd4:8"]]
+ 0048cdb8 ["INT_ADD", "register:40f0:8", ["const:48cdb8:8", "const:4:8"]]
+ 0048cdb8 ["CALL", null, ["callee:0048cdd4:8"]]
- 0048ab88 bytes 07000094
+ 0048cdb8 bytes 07000094
- 0048ab90 ["INT_ADD", "register:40f0:8", ["const:48ab90:8", "const:4:8"]]
- 0048ab90 ["CALL", null, ["callee:0048ba48:8"]]
+ 0048cdc0 ["INT_ADD", "register:40f0:8", ["const:48cdc0:8", "const:4:8"]]
+ 0048cdc0 ["CALL", null, ["callee:0048ba48:8"]]
- 0048ab90 bytes 22fbff97
+ 0048cdc0 bytes 22fbff97
~~~


<a id="compare-67ffa2e2738250628ee8cc538c36d89f"></a>

### [`0048adc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048adc0.md) → [`0048cff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cff0.md) FUN_0048cff0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0048af90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048af90.md) [`0086c540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c540.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`0048d1c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d1c0.md) [`0086ed30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086ed30.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048ae08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048adc0.md#insn-0048ae08) · [`0048ae28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048adc0.md#insn-0048ae28) · [`0048ae3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048adc0.md#insn-0048ae3c)
- 新版 [`0048d038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cff0.md#insn-0048d038) · [`0048d058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cff0.md#insn-0048d058) · [`0048d06c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cff0.md#insn-0048d06c)

~~~diff
- 0048ae08 ["COPY", "register:0:8", ["register:4048:8"]]
- 0048ae08 ["INT_ADD", "register:40f0:8", ["const:48ae08:8", "const:4:8"]]
- 0048ae08 ["CALLIND", null, ["register:0:8"]]
+ 0048d038 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0048d038 ["INT_ADD", "register:40f0:8", ["const:48d038:8", "const:4:8"]]
+ 0048d038 ["CALLIND", null, ["register:0:8"]]
- 0048ae08 bytes 20013fd6
+ 0048d038 bytes 20013fd6
- 0048ae28 ["INT_ADD", "register:40f0:8", ["const:48ae28:8", "const:4:8"]]
- 0048ae28 ["CALL", null, ["callee:00c58950:8"]]
+ 0048d058 ["INT_ADD", "register:40f0:8", ["const:48d058:8", "const:4:8"]]
+ 0048d058 ["CALL", null, ["callee:00c58950:8"]]
- 0048ae28 bytes 7e281f94
+ 0048d058 bytes 3e2e1f94
- 0048ae3c ["COPY", "register:0:8", ["register:4040:8"]]
- 0048ae3c ["INT_ADD", "register:40f0:8", ["const:48ae3c:8", "const:4:8"]]
- 0048ae3c ["CALLIND", null, ["register:0:8"]]
+ 0048d06c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048d06c ["INT_ADD", "register:40f0:8", ["const:48d06c:8", "const:4:8"]]
+ 0048d06c ["CALLIND", null, ["register:0:8"]]
- 0048ae3c bytes 00013fd6
+ 0048d06c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-151aaa2ec1ca6099b400a6bfb6818e94"></a>

### [`0048b000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b000.md) → [`0048d230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d230.md) FUN_0048d230

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00469078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469078.md) · 呼出先 6件 [`0046c528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c528.md) [`0046c5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c5a0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0046b2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b2a8.md) · 呼出先 6件 [`0046e758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046e758.md) [`0046e7d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046e7d0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048b1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b000.md#insn-0048b1a4) · [`0048b1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b000.md#insn-0048b1b0) · [`0048b1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b000.md#insn-0048b1c4)
- 新版 [`0048d3d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d230.md#insn-0048d3d4) · [`0048d3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d230.md#insn-0048d3e0) · [`0048d3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d230.md#insn-0048d3f4)

~~~diff
- 0048b1a4 ["INT_ADD", "register:40f0:8", ["const:48b1a4:8", "const:4:8"]]
- 0048b1a4 ["CALL", null, ["callee:00c58920:8"]]
+ 0048d3d4 ["INT_ADD", "register:40f0:8", ["const:48d3d4:8", "const:4:8"]]
+ 0048d3d4 ["CALL", null, ["callee:00c58920:8"]]
- 0048b1a4 bytes 93271f94
+ 0048d3d4 bytes 532d1f94
- 0048b1b0 ["INT_ADD", "register:40f0:8", ["const:48b1b0:8", "const:4:8"]]
- 0048b1b0 ["CALL", null, ["callee:0046e758:8"]]
+ 0048d3e0 ["INT_ADD", "register:40f0:8", ["const:48d3e0:8", "const:4:8"]]
+ 0048d3e0 ["CALL", null, ["callee:0046e758:8"]]
- 0048b1b0 bytes de84ff97
+ 0048d3e0 bytes de84ff97
- 0048b1c4 ["INT_ADD", "register:40f0:8", ["const:48b1c4:8", "const:4:8"]]
- 0048b1c4 ["CALL", null, ["callee:00c58950:8"]]
+ 0048d3f4 ["INT_ADD", "register:40f0:8", ["const:48d3f4:8", "const:4:8"]]
+ 0048d3f4 ["CALL", null, ["callee:00c58950:8"]]
- 0048b1c4 bytes 97271f94
+ 0048d3f4 bytes 572d1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-37a50f6558e32434da59ec753cd45649"></a>

### [`0048b248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b248.md) → [`0048d478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d478.md) FUN_0048d478

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00469190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469190.md) · 呼出先 6件 [`0046c528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c528.md) [`0046c5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c5a0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0046b3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b3c0.md) · 呼出先 6件 [`0046e758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046e758.md) [`0046e7d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046e7d0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048b3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b248.md#insn-0048b3a8) · [`0048b3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b248.md#insn-0048b3b4) · [`0048b3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b248.md#insn-0048b3c8)
- 新版 [`0048d5d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d478.md#insn-0048d5d8) · [`0048d5e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d478.md#insn-0048d5e4) · [`0048d5f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d478.md#insn-0048d5f8)

~~~diff
- 0048b3a8 ["INT_ADD", "register:40f0:8", ["const:48b3a8:8", "const:4:8"]]
- 0048b3a8 ["CALL", null, ["callee:00c58920:8"]]
+ 0048d5d8 ["INT_ADD", "register:40f0:8", ["const:48d5d8:8", "const:4:8"]]
+ 0048d5d8 ["CALL", null, ["callee:00c58920:8"]]
- 0048b3a8 bytes 12271f94
+ 0048d5d8 bytes d22c1f94
- 0048b3b4 ["INT_ADD", "register:40f0:8", ["const:48b3b4:8", "const:4:8"]]
- 0048b3b4 ["CALL", null, ["callee:0046e758:8"]]
+ 0048d5e4 ["INT_ADD", "register:40f0:8", ["const:48d5e4:8", "const:4:8"]]
+ 0048d5e4 ["CALL", null, ["callee:0046e758:8"]]
- 0048b3b4 bytes 5d84ff97
+ 0048d5e4 bytes 5d84ff97
- 0048b3c8 ["INT_ADD", "register:40f0:8", ["const:48b3c8:8", "const:4:8"]]
- 0048b3c8 ["CALL", null, ["callee:00c58950:8"]]
+ 0048d5f8 ["INT_ADD", "register:40f0:8", ["const:48d5f8:8", "const:4:8"]]
+ 0048d5f8 ["CALL", null, ["callee:00c58950:8"]]
- 0048b3c8 bytes 16271f94
+ 0048d5f8 bytes d62c1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-900c576b0f415e6d0d4859daa6b0b4a7"></a>

### [`0048b44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b44c.md) → [`0048d67c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d67c.md) FUN_0048d67c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0046ad6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046a/0046ad6c.md) [`0046b010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046b/0046b010.md) · 呼出先 6件 [`0046c528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c528.md) [`0046c5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c5a0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`0046cf9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046cf9c.md) [`0046d240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046d/0046d240.md) · 呼出先 6件 [`0046e758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046e758.md) [`0046e7d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046e7d0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048b51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b44c.md#insn-0048b51c) · [`0048b528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b44c.md#insn-0048b528) · [`0048b53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b44c.md#insn-0048b53c)
- 新版 [`0048d74c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d67c.md#insn-0048d74c) · [`0048d758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d67c.md#insn-0048d758) · [`0048d76c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d67c.md#insn-0048d76c)

~~~diff
- 0048b51c ["INT_ADD", "register:40f0:8", ["const:48b51c:8", "const:4:8"]]
- 0048b51c ["CALL", null, ["callee:00c58920:8"]]
+ 0048d74c ["INT_ADD", "register:40f0:8", ["const:48d74c:8", "const:4:8"]]
+ 0048d74c ["CALL", null, ["callee:00c58920:8"]]
- 0048b51c bytes b5261f94
+ 0048d74c bytes 752c1f94
- 0048b528 ["INT_ADD", "register:40f0:8", ["const:48b528:8", "const:4:8"]]
- 0048b528 ["CALL", null, ["callee:0046e758:8"]]
+ 0048d758 ["INT_ADD", "register:40f0:8", ["const:48d758:8", "const:4:8"]]
+ 0048d758 ["CALL", null, ["callee:0046e758:8"]]
- 0048b528 bytes 0084ff97
+ 0048d758 bytes 0084ff97
- 0048b53c ["INT_ADD", "register:40f0:8", ["const:48b53c:8", "const:4:8"]]
- 0048b53c ["CALL", null, ["callee:00c58950:8"]]
+ 0048d76c ["INT_ADD", "register:40f0:8", ["const:48d76c:8", "const:4:8"]]
+ 0048d76c ["CALL", null, ["callee:00c58950:8"]]
- 0048b53c bytes b9261f94
+ 0048d76c bytes 792c1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a69fc104a3db5a1561bb66ce3843550d"></a>

### [`0048b5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b5c0.md) → [`0048d7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d7f0.md) FUN_0048d7f0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0046aeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046a/0046aeb8.md) · 呼出先 6件 [`0046c528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c528.md) [`0046c5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c5a0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0046d0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046d/0046d0e8.md) · 呼出先 6件 [`0046e758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046e758.md) [`0046e7d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046e7d0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048b65c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b5c0.md#insn-0048b65c) · [`0048b668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b5c0.md#insn-0048b668) · [`0048b67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b5c0.md#insn-0048b67c)
- 新版 [`0048d88c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d7f0.md#insn-0048d88c) · [`0048d898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d7f0.md#insn-0048d898) · [`0048d8ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d7f0.md#insn-0048d8ac)

~~~diff
- 0048b65c ["INT_ADD", "register:40f0:8", ["const:48b65c:8", "const:4:8"]]
- 0048b65c ["CALL", null, ["callee:00c58920:8"]]
+ 0048d88c ["INT_ADD", "register:40f0:8", ["const:48d88c:8", "const:4:8"]]
+ 0048d88c ["CALL", null, ["callee:00c58920:8"]]
- 0048b65c bytes 65261f94
+ 0048d88c bytes 252c1f94
- 0048b668 ["INT_ADD", "register:40f0:8", ["const:48b668:8", "const:4:8"]]
- 0048b668 ["CALL", null, ["callee:0046e758:8"]]
+ 0048d898 ["INT_ADD", "register:40f0:8", ["const:48d898:8", "const:4:8"]]
+ 0048d898 ["CALL", null, ["callee:0046e758:8"]]
- 0048b668 bytes b083ff97
+ 0048d898 bytes b083ff97
- 0048b67c ["INT_ADD", "register:40f0:8", ["const:48b67c:8", "const:4:8"]]
- 0048b67c ["CALL", null, ["callee:00c58950:8"]]
+ 0048d8ac ["INT_ADD", "register:40f0:8", ["const:48d8ac:8", "const:4:8"]]
+ 0048d8ac ["CALL", null, ["callee:00c58950:8"]]
- 0048b67c bytes 69261f94
+ 0048d8ac bytes 292c1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68040b2853b89faef89897cd971df779"></a>

### [`0048b740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b740.md) → [`0048d970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d970.md) FUN_0048d970

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00489534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489534.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0046de5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046de5c.md) [`0048b8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8b4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0048b764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b764.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0047008c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/0047008c.md) [`0048dae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048dae4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048b7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b740.md#insn-0048b7b8) · [`0048b7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b740.md#insn-0048b7d8) · [`0048b810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b740.md#insn-0048b810)
- 新版 [`0048d9e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d970.md#insn-0048d9e8) · [`0048da08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d970.md#insn-0048da08) · [`0048da40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d970.md#insn-0048da40)

~~~diff
- 0048b7b8 ["INT_ADD", "register:40f0:8", ["const:48b7b8:8", "const:4:8"]]
- 0048b7b8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0048d9e8 ["INT_ADD", "register:40f0:8", ["const:48d9e8:8", "const:4:8"]]
+ 0048d9e8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0048b7b8 bytes 82361f94
+ 0048d9e8 bytes 3e3c1f94
- 0048b7d8 ["INT_ADD", "register:40f0:8", ["const:48b7d8:8", "const:4:8"]]
- 0048b7d8 ["CALL", null, ["callee:0047008c:8"]]
+ 0048da08 ["INT_ADD", "register:40f0:8", ["const:48da08:8", "const:4:8"]]
+ 0048da08 ["CALL", null, ["callee:0047008c:8"]]
- 0048b7d8 bytes a189ff97
+ 0048da08 bytes a189ff97
- 0048b810 ["INT_ADD", "register:40f0:8", ["const:48b810:8", "const:4:8"]]
- 0048b810 ["CALL", null, ["callee:0047008c:8"]]
+ 0048da40 ["INT_ADD", "register:40f0:8", ["const:48da40:8", "const:4:8"]]
+ 0048da40 ["CALL", null, ["callee:0047008c:8"]]
- 0048b810 bytes 9389ff97
+ 0048da40 bytes 9389ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b99bf2532fa58c804c0ffe8f9faf7e8"></a>

### [`0048b8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8c8.md) → [`0048daf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048daf8.md) FUN_0048daf8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0048a2d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2d8.md) [`0048b8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8c8.md) · 呼出先 4件 [`0048b8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8c8.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0048c508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c508.md) [`0048daf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048daf8.md) · 呼出先 4件 [`0048daf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048daf8.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048b8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8c8.md#insn-0048b8e4) · [`0048b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8c8.md#insn-0048b8f0) · [`0048b904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8c8.md#insn-0048b904)
- 新版 [`0048db14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048daf8.md#insn-0048db14) · [`0048db20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048daf8.md#insn-0048db20) · [`0048db34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048daf8.md#insn-0048db34)

~~~diff
- 0048b8e4 ["INT_ADD", "register:40f0:8", ["const:48b8e4:8", "const:4:8"]]
- 0048b8e4 ["CALL", null, ["local:b0:8"]]
+ 0048db14 ["INT_ADD", "register:40f0:8", ["const:48db14:8", "const:4:8"]]
+ 0048db14 ["CALL", null, ["local:b0:8"]]
- 0048b8e4 bytes f9ffff97
+ 0048db14 bytes f9ffff97
- 0048b8f0 ["INT_ADD", "register:40f0:8", ["const:48b8f0:8", "const:4:8"]]
- 0048b8f0 ["CALL", null, ["local:b0:8"]]
+ 0048db20 ["INT_ADD", "register:40f0:8", ["const:48db20:8", "const:4:8"]]
+ 0048db20 ["CALL", null, ["local:b0:8"]]
- 0048b8f0 bytes f6ffff97
+ 0048db20 bytes f6ffff97
- 0048b904 ["INT_ADD", "register:40f0:8", ["const:48b904:8", "const:4:8"]]
- 0048b904 ["CALL", null, ["callee:00c58950:8"]]
+ 0048db34 ["INT_ADD", "register:40f0:8", ["const:48db34:8", "const:4:8"]]
+ 0048db34 ["CALL", null, ["callee:00c58950:8"]]
- 0048b904 bytes c7251f94
+ 0048db34 bytes 872b1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d35c966fca9c9628a587882d4867e93"></a>

### [`0048b954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b954.md) → [`0048db84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048db84.md) FUN_0048db84

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0048a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2e0.md) · 呼出先 2件 [`0048ba4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048ba4c.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`0048c510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c510.md) · 呼出先 2件 [`0048dc7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048dc7c.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048b97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b954.md#insn-0048b97c) · [`0048b9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b954.md#insn-0048b9d4) · [`0048ba1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b954.md#insn-0048ba1c)
- 新版 [`0048dbac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048db84.md#insn-0048dbac) · [`0048dc04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048db84.md#insn-0048dc04) · [`0048dc4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048db84.md#insn-0048dc4c)

~~~diff
- 0048b97c ["INT_ADD", "register:40f0:8", ["const:48b97c:8", "const:4:8"]]
- 0048b97c ["CALL", null, ["callee:0048dc7c:8"]]
+ 0048dbac ["INT_ADD", "register:40f0:8", ["const:48dbac:8", "const:4:8"]]
+ 0048dbac ["CALL", null, ["callee:0048dc7c:8"]]
- 0048b97c bytes 34000094
+ 0048dbac bytes 34000094
- 0048b9d4 ["INT_ADD", "register:40f0:8", ["const:48b9d4:8", "const:4:8"]]
- 0048b9d4 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0048dc04 ["INT_ADD", "register:40f0:8", ["const:48dc04:8", "const:4:8"]]
+ 0048dc04 ["CALL", null, ["callee:00c5cca0:8"]]
- 0048b9d4 bytes 6b361f94
+ 0048dc04 bytes 273c1f94
- 0048ba1c ["INT_ADD", "register:40f0:8", ["const:48ba1c:8", "const:4:8"]]
- 0048ba1c ["CALL", null, ["callee:00c5cca0:8"]]
+ 0048dc4c ["INT_ADD", "register:40f0:8", ["const:48dc4c:8", "const:4:8"]]
+ 0048dc4c ["CALL", null, ["callee:00c5cca0:8"]]
- 0048ba1c bytes 59361f94
+ 0048dc4c bytes 153c1f94
~~~


<a id="compare-c219956a238de1b3e47bff15e78a7596"></a>

### [`0048ba4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048ba4c.md) → [`0048dc7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048dc7c.md) FUN_0048dc7c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0048b954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b954.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`0048db84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048db84.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048ba4c.md#insn-0048bad4) · [`0048bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048ba4c.md#insn-0048bb00)
- 新版 [`0048dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048dc7c.md#insn-0048dd04) · [`0048dd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048dc7c.md#insn-0048dd30)

~~~diff
- 0048bad4 ["INT_ADD", "register:40f0:8", ["const:48bad4:8", "const:4:8"]]
- 0048bad4 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0048dd04 ["INT_ADD", "register:40f0:8", ["const:48dd04:8", "const:4:8"]]
+ 0048dd04 ["CALL", null, ["callee:00c5cca0:8"]]
- 0048bad4 bytes 2b361f94
+ 0048dd04 bytes e73b1f94
- 0048bb00 ["INT_ADD", "register:40f0:8", ["const:48bb00:8", "const:4:8"]]
- 0048bb00 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0048dd30 ["INT_ADD", "register:40f0:8", ["const:48dd30:8", "const:4:8"]]
+ 0048dd30 ["CALL", null, ["callee:00c5cca0:8"]]
- 0048bb00 bytes 20361f94
+ 0048dd30 bytes dc3b1f94
~~~


<a id="compare-05b3149a02f7af9e40d4701fe26ece22"></a>

### [`0048bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bb68.md) → [`0048dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048dd98.md) FUN_0048dd98

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0048a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2e0.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0048bc9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bc9c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0048c510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c510.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0048decc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048decc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048bb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bb68.md#insn-0048bb9c) · [`0048bbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bb68.md#insn-0048bbbc) · [`0048bbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bb68.md#insn-0048bbf8)
- 新版 [`0048ddcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048dd98.md#insn-0048ddcc) · [`0048ddec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048dd98.md#insn-0048ddec) · [`0048de28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048dd98.md#insn-0048de28)

~~~diff
- 0048bb9c ["INT_ADD", "register:40f0:8", ["const:48bb9c:8", "const:4:8"]]
- 0048bb9c ["CALL", null, ["callee:0048decc:8"]]
+ 0048ddcc ["INT_ADD", "register:40f0:8", ["const:48ddcc:8", "const:4:8"]]
+ 0048ddcc ["CALL", null, ["callee:0048decc:8"]]
- 0048bb9c bytes 40000094
+ 0048ddcc bytes 40000094
- 0048bbbc ["INT_ADD", "register:40f0:8", ["const:48bbbc:8", "const:4:8"]]
- 0048bbbc ["CALL", null, ["callee:00c5cae0:8"]]
+ 0048ddec ["INT_ADD", "register:40f0:8", ["const:48ddec:8", "const:4:8"]]
+ 0048ddec ["CALL", null, ["callee:00c5cae0:8"]]
- 0048bbbc bytes 81351f94
+ 0048ddec bytes 3d3b1f94
- 0048bbf8 ["INT_ADD", "register:40f0:8", ["const:48bbf8:8", "const:4:8"]]
- 0048bbf8 ["CALL", null, ["callee:0043e0c0:8"]]
+ 0048de28 ["INT_ADD", "register:40f0:8", ["const:48de28:8", "const:4:8"]]
+ 0048de28 ["CALL", null, ["callee:0043e0c0:8"]]
- 0048bbf8 bytes a6c0fe97
+ 0048de28 bytes a6c0fe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c77e9eff76e8da8f77f0f9b3e552d7f0"></a>

### [`0048bc9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bc9c.md) → [`0048decc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048decc.md) FUN_0048decc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0048bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bb68.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`0048dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048dd98.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048bd28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bc9c.md#insn-0048bd28) · [`0048bd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bc9c.md#insn-0048bd50) · [`0048bd8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bc9c.md#insn-0048bd8c)
- 新版 [`0048df58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048decc.md#insn-0048df58) · [`0048df80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048decc.md#insn-0048df80) · [`0048dfbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048decc.md#insn-0048dfbc)

~~~diff
- 0048bd28 ["INT_ADD", "register:40f0:8", ["const:48bd28:8", "const:4:8"]]
- 0048bd28 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0048df58 ["INT_ADD", "register:40f0:8", ["const:48df58:8", "const:4:8"]]
+ 0048df58 ["CALL", null, ["callee:00c5cca0:8"]]
- 0048bd28 bytes 96351f94
+ 0048df58 bytes 523b1f94
- 0048bd50 ["INT_ADD", "register:40f0:8", ["const:48bd50:8", "const:4:8"]]
- 0048bd50 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0048df80 ["INT_ADD", "register:40f0:8", ["const:48df80:8", "const:4:8"]]
+ 0048df80 ["CALL", null, ["callee:00c5cca0:8"]]
- 0048bd50 bytes 8c351f94
+ 0048df80 bytes 483b1f94
- 0048bd8c ["INT_ADD", "register:40f0:8", ["const:48bd8c:8", "const:4:8"]]
- 0048bd8c ["CALL", null, ["callee:00c5cca0:8"]]
+ 0048dfbc ["INT_ADD", "register:40f0:8", ["const:48dfbc:8", "const:4:8"]]
+ 0048dfbc ["CALL", null, ["callee:00c5cca0:8"]]
- 0048bd8c bytes 7d351f94
+ 0048dfbc bytes 393b1f94
~~~


<a id="compare-79be017d3fa17c76fa6f0970e4c6834e"></a>

### [`0048bde4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bde4.md) → [`0048e014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048e/0048e014.md) FUN_0048e014

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048be14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bde4.md#insn-0048be14) · [`0048be28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bde4.md#insn-0048be28) · [`0048be30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bde4.md#insn-0048be30)
- 新版 [`0048e044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048e/0048e014.md#insn-0048e044) · [`0048e058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048e/0048e014.md#insn-0048e058) · [`0048e060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048e/0048e014.md#insn-0048e060)

~~~diff
- 0048be14 ["INT_ADD", "register:40f0:8", ["const:48be14:8", "const:4:8"]]
- 0048be14 ["CALL", null, ["callee:00c58950:8"]]
+ 0048e044 ["INT_ADD", "register:40f0:8", ["const:48e044:8", "const:4:8"]]
+ 0048e044 ["CALL", null, ["callee:00c58950:8"]]
- 0048be14 bytes 83241f94
+ 0048e044 bytes 432a1f94
- 0048be28 ["COPY", "register:0:8", ["register:4040:8"]]
- 0048be28 ["INT_ADD", "register:40f0:8", ["const:48be28:8", "const:4:8"]]
- 0048be28 ["CALLIND", null, ["register:0:8"]]
+ 0048e058 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048e058 ["INT_ADD", "register:40f0:8", ["const:48e058:8", "const:4:8"]]
+ 0048e058 ["CALLIND", null, ["register:0:8"]]
- 0048be28 bytes 00013fd6
+ 0048e058 bytes 00013fd6
- 0048be30 ["INT_ADD", "register:40f0:8", ["const:48be30:8", "const:4:8"]]
- 0048be30 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0048e060 ["INT_ADD", "register:40f0:8", ["const:48e060:8", "const:4:8"]]
+ 0048e060 ["CALL", null, ["callee:00c5cad0:8"]]
- 0048be30 bytes e0341f94
+ 0048e060 bytes 9c3a1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1227ff1b3eaab8938ef9cf36a398f8fc"></a>

### [`0048d0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d0e4.md) → [`0048f314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f314.md) FUN_0048f314

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048e028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e028.md) [`0048e0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e0b0.md) [`0048e860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e860.md) [`0048ec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ec70.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 6件 [`0048f298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f298.md) [`00490258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490258.md) [`004902e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/004902e0.md) [`00490a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490a90.md) [`00490ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490ea0.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048d104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d0e4.md#insn-0048d104) · [`0048d118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d0e4.md#insn-0048d118) · [`0048d120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d0e4.md#insn-0048d120)
- 新版 [`0048f334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f314.md#insn-0048f334) · [`0048f348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f314.md#insn-0048f348) · [`0048f350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f314.md#insn-0048f350)

~~~diff
- 0048d104 ["INT_ADD", "register:40f0:8", ["const:48d104:8", "const:4:8"]]
- 0048d104 ["CALL", null, ["callee:00c58950:8"]]
+ 0048f334 ["INT_ADD", "register:40f0:8", ["const:48f334:8", "const:4:8"]]
+ 0048f334 ["CALL", null, ["callee:00c58950:8"]]
- 0048d104 bytes c71f1f94
+ 0048f334 bytes 87251f94
- 0048d118 ["COPY", "register:0:8", ["register:4040:8"]]
- 0048d118 ["INT_ADD", "register:40f0:8", ["const:48d118:8", "const:4:8"]]
- 0048d118 ["CALLIND", null, ["register:0:8"]]
+ 0048f348 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048f348 ["INT_ADD", "register:40f0:8", ["const:48f348:8", "const:4:8"]]
+ 0048f348 ["CALLIND", null, ["register:0:8"]]
- 0048d118 bytes 00013fd6
+ 0048f348 bytes 00013fd6
- 0048d120 ["INT_ADD", "register:40f0:8", ["const:48d120:8", "const:4:8"]]
- 0048d120 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0048f350 ["INT_ADD", "register:40f0:8", ["const:48f350:8", "const:4:8"]]
+ 0048f350 ["CALL", null, ["callee:00c5cad0:8"]]
- 0048d120 bytes 24301f94
+ 0048f350 bytes e0351f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d18adb554acfde581c49f0c5be254903"></a>

### [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) → [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) FUN_0048f3f4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 369件 [`0047a4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a4f0.md) [`00489534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489534.md) [`005b1bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1bb8.md) [`005b1f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1f84.md) [`005b9f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9f54.md) · 呼出先 2件 [`0046d414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d414.md) [`0046d76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d76c.md)
- 新版 呼出元 370件 [`0047c720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c720.md) [`0048b764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b764.md) [`005b3de4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3de4.md) [`005b41b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b41b0.md) [`005bc180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc180.md) · 呼出先 2件 [`0046f644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f644.md) [`0046f99c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f99c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md#insn-0048d1d8)
- 新版 [`0048f408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md#insn-0048f408)

~~~diff
- 0048d1d8 ["INT_ADD", "register:40f0:8", ["const:48d1d8:8", "const:4:8"]]
- 0048d1d8 ["CALL", null, ["callee:0046f644:8"]]
+ 0048f408 ["INT_ADD", "register:40f0:8", ["const:48f408:8", "const:4:8"]]
+ 0048f408 ["CALL", null, ["callee:0046f644:8"]]
- 0048d1d8 bytes 8f80ff97
+ 0048f408 bytes 8f80ff97
~~~


<a id="compare-cf1b331e1e1333c9bb0a8b0ebe92af81"></a>

### [`0048d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md) → [`0048f424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f424.md) FUN_0048f424

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 109件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`0043d924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043d924.md) [`0043efd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043efd0.md) [`00445190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00445/00445190.md) [`005b9e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e98.md) · 呼出先 1件 [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md)
- 新版 呼出元 107件 [`0043e7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e7f8.md) [`0043fb54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043f/0043fb54.md) [`00441200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00441/00441200.md) [`004473c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00447/004473c0.md) [`005bc0c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc0c4.md) · 呼出先 1件 [`00c5d1d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d1d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048d1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md#insn-0048d1fc)
- 新版 [`0048f42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f424.md#insn-0048f42c)

~~~diff
- 0048d1fc ["INT_ADD", "register:40f0:8", ["const:48d1fc:8", "const:4:8"]]
- 0048d1fc ["CALL", null, ["callee:00c5d1d0:8"]]
+ 0048f42c ["INT_ADD", "register:40f0:8", ["const:48f42c:8", "const:4:8"]]
+ 0048f42c ["CALL", null, ["callee:00c5d1d0:8"]]
- 0048d1fc bytes ad311f94
+ 0048f42c bytes 69371f94
~~~


<a id="compare-9413570f568eca5981253ac563a8f43e"></a>

### [`0048d228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d228.md) → [`0048f458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f458.md) FUN_0048f458

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0074e798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074e/0074e798.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 4件 [`00478684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478684.md) [`00478a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478a00.md) [`00478f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478f84.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`007508ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00750/007508ac.md) [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) · 呼出先 4件 [`0047a8b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047a/0047a8b4.md) [`0047ac30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047a/0047ac30.md) [`0047b1b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b1b4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048d250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d228.md#insn-0048d250) · [`0048d274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d228.md#insn-0048d274) · [`0048d280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d228.md#insn-0048d280)
- 新版 [`0048f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f458.md#insn-0048f480) · [`0048f4a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f458.md#insn-0048f4a4) · [`0048f4b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f458.md#insn-0048f4b0)

~~~diff
- 0048d250 ["INT_ADD", "register:40f0:8", ["const:48d250:8", "const:4:8"]]
- 0048d250 ["CALL", null, ["callee:0047ac30:8"]]
+ 0048f480 ["INT_ADD", "register:40f0:8", ["const:48f480:8", "const:4:8"]]
+ 0048f480 ["CALL", null, ["callee:0047ac30:8"]]
- 0048d250 bytes ecadff97
+ 0048f480 bytes ecadff97
- 0048d274 ["INT_ADD", "register:40f0:8", ["const:48d274:8", "const:4:8"]]
- 0048d274 ["CALL", null, ["callee:0047a8b4:8"]]
+ 0048f4a4 ["INT_ADD", "register:40f0:8", ["const:48f4a4:8", "const:4:8"]]
+ 0048f4a4 ["CALL", null, ["callee:0047a8b4:8"]]
- 0048d274 bytes 04adff97
+ 0048f4a4 bytes 04adff97
- 0048d280 ["INT_ADD", "register:40f0:8", ["const:48d280:8", "const:4:8"]]
- 0048d280 ["CALL", null, ["callee:0047b1b4:8"]]
+ 0048f4b0 ["INT_ADD", "register:40f0:8", ["const:48f4b0:8", "const:4:8"]]
+ 0048f4b0 ["CALL", null, ["callee:0047b1b4:8"]]
- 0048d280 bytes 41afff97
+ 0048f4b0 bytes 41afff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-208e05e44ebbcc6ef05238df17da0d30"></a>

### [`0048d62c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d62c.md) → [`0048f85c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f85c.md) FUN_0048f85c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00484b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484b30.md) · 呼出先 5件 [`0055ebe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ebe4.md) [`005607c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607c8.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00486d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486d60.md) · 呼出先 5件 [`00560e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560e14.md) [`005629f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/005629f8.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048d654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d62c.md#insn-0048d654) · [`0048d664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d62c.md#insn-0048d664) · [`0048d678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d62c.md#insn-0048d678)
- 新版 [`0048f884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f85c.md#insn-0048f884) · [`0048f894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f85c.md#insn-0048f894) · [`0048f8a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f85c.md#insn-0048f8a8)

~~~diff
- 0048d654 ["INT_ADD", "register:40f0:8", ["const:48d654:8", "const:4:8"]]
- 0048d654 ["CALL", null, ["callee:00560e14:8"]]
+ 0048f884 ["INT_ADD", "register:40f0:8", ["const:48f884:8", "const:4:8"]]
+ 0048f884 ["CALL", null, ["callee:00560e14:8"]]
- 0048d654 bytes 64450394
+ 0048f884 bytes 64450394
- 0048d664 ["INT_ADD", "register:40f0:8", ["const:48d664:8", "const:4:8"]]
- 0048d664 ["CALL", null, ["callee:005629f8:8"]]
+ 0048f894 ["INT_ADD", "register:40f0:8", ["const:48f894:8", "const:4:8"]]
+ 0048f894 ["CALL", null, ["callee:005629f8:8"]]
- 0048d664 bytes 594c0394
+ 0048f894 bytes 594c0394
- 0048d678 ["INT_ADD", "register:40f0:8", ["const:48d678:8", "const:4:8"]]
- 0048d678 ["CALL", null, ["callee:00c58950:8"]]
+ 0048f8a8 ["INT_ADD", "register:40f0:8", ["const:48f8a8:8", "const:4:8"]]
+ 0048f8a8 ["CALL", null, ["callee:00c58950:8"]]
- 0048d678 bytes 6a1e1f94
+ 0048f8a8 bytes 2a241f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ffa37cf1d6d22afe4b43092159f1823"></a>

### [`0048d6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d6e0.md) → [`0048f910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f910.md) FUN_0048f910

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 15件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`0043efd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043efd0.md) [`0043fc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043f/0043fc8c.md) [`004712a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/004712a4.md) [`00488b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488b00.md) · 呼出先 5件 [`0055eac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055eac0.md) [`005607c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607c8.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 15件 [`0043e7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e7f8.md) [`00441200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00441/00441200.md) [`00441ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00441/00441ebc.md) [`004734d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/004734d4.md) [`0048ad30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048ad30.md) · 呼出先 5件 [`00560cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560cf0.md) [`005629f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/005629f8.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048d708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d6e0.md#insn-0048d708) · [`0048d718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d6e0.md#insn-0048d718) · [`0048d72c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d6e0.md#insn-0048d72c)
- 新版 [`0048f938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f910.md#insn-0048f938) · [`0048f948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f910.md#insn-0048f948) · [`0048f95c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f910.md#insn-0048f95c)

~~~diff
- 0048d708 ["INT_ADD", "register:40f0:8", ["const:48d708:8", "const:4:8"]]
- 0048d708 ["CALL", null, ["callee:00560cf0:8"]]
+ 0048f938 ["INT_ADD", "register:40f0:8", ["const:48f938:8", "const:4:8"]]
+ 0048f938 ["CALL", null, ["callee:00560cf0:8"]]
- 0048d708 bytes ee440394
+ 0048f938 bytes ee440394
- 0048d718 ["INT_ADD", "register:40f0:8", ["const:48d718:8", "const:4:8"]]
- 0048d718 ["CALL", null, ["callee:005629f8:8"]]
+ 0048f948 ["INT_ADD", "register:40f0:8", ["const:48f948:8", "const:4:8"]]
+ 0048f948 ["CALL", null, ["callee:005629f8:8"]]
- 0048d718 bytes 2c4c0394
+ 0048f948 bytes 2c4c0394
- 0048d72c ["INT_ADD", "register:40f0:8", ["const:48d72c:8", "const:4:8"]]
- 0048d72c ["CALL", null, ["callee:00c58950:8"]]
+ 0048f95c ["INT_ADD", "register:40f0:8", ["const:48f95c:8", "const:4:8"]]
+ 0048f95c ["CALL", null, ["callee:00c58950:8"]]
- 0048d72c bytes 3d1e1f94
+ 0048f95c bytes fd231f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5fc35109c1ffe3d5d016d13a18f79986"></a>

### [`0048d794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d794.md) → [`0048f9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f9c4.md) FUN_0048f9c4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`00982be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982be0.md) · 呼出先 5件 [`0055f078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f078.md) [`00597978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597978.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`0043e7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e7f8.md) [`00985dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00985/00985dbc.md) · 呼出先 5件 [`005612a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/005612a8.md) [`00599ba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599ba8.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048d7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d794.md#insn-0048d7c0) · [`0048d7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d794.md#insn-0048d7dc) · [`0048d7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d794.md#insn-0048d7fc)
- 新版 [`0048f9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f9c4.md#insn-0048f9f0) · [`0048fa0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f9c4.md#insn-0048fa0c) · [`0048fa2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f9c4.md#insn-0048fa2c)

~~~diff
- 0048d7c0 ["INT_ADD", "register:40f0:8", ["const:48d7c0:8", "const:4:8"]]
- 0048d7c0 ["CALL", null, ["callee:00599ba8:8"]]
+ 0048f9f0 ["INT_ADD", "register:40f0:8", ["const:48f9f0:8", "const:4:8"]]
+ 0048f9f0 ["CALL", null, ["callee:00599ba8:8"]]
- 0048d7c0 bytes 6e280494
+ 0048f9f0 bytes 6e280494
- 0048d7dc ["INT_ADD", "register:40f0:8", ["const:48d7dc:8", "const:4:8"]]
- 0048d7dc ["CALL", null, ["callee:005612a8:8"]]
+ 0048fa0c ["INT_ADD", "register:40f0:8", ["const:48fa0c:8", "const:4:8"]]
+ 0048fa0c ["CALL", null, ["callee:005612a8:8"]]
- 0048d7dc bytes 27460394
+ 0048fa0c bytes 27460394
- 0048d7fc ["INT_ADD", "register:40f0:8", ["const:48d7fc:8", "const:4:8"]]
- 0048d7fc ["CALL", null, ["callee:00c58950:8"]]
+ 0048fa2c ["INT_ADD", "register:40f0:8", ["const:48fa2c:8", "const:4:8"]]
+ 0048fa2c ["CALL", null, ["callee:00c58950:8"]]
- 0048d7fc bytes 091e1f94
+ 0048fa2c bytes c9231f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4fb7daab9f371a6e8bf669caeb87a0e3"></a>

### [`0048db8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048db8c.md) → [`0048fdbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048fdbc.md) FUN_0048fdbc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 7件 [`0043fc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043f/0043fc8c.md) [`004712a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/004712a4.md) [`00488b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488b00.md) [`00489a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489a0c.md) [`00637c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637c50.md) · 呼出先 5件 [`0055f408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f408.md) [`00597978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597978.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 7件 [`00441ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00441/00441ebc.md) [`004734d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/004734d4.md) [`0048ad30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048ad30.md) [`0048bc3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048bc3c.md) [`00639c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00639/00639c98.md) · 呼出先 5件 [`00561638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561638.md) [`00599ba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599ba8.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048dbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048db8c.md#insn-0048dbb8) · [`0048dbd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048db8c.md#insn-0048dbd4) · [`0048dbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048db8c.md#insn-0048dbe8)
- 新版 [`0048fde8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048fdbc.md#insn-0048fde8) · [`0048fe04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048fdbc.md#insn-0048fe04) · [`0048fe18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048fdbc.md#insn-0048fe18)

~~~diff
- 0048dbb8 ["INT_ADD", "register:40f0:8", ["const:48dbb8:8", "const:4:8"]]
- 0048dbb8 ["CALL", null, ["callee:00599ba8:8"]]
+ 0048fde8 ["INT_ADD", "register:40f0:8", ["const:48fde8:8", "const:4:8"]]
+ 0048fde8 ["CALL", null, ["callee:00599ba8:8"]]
- 0048dbb8 bytes 70270494
+ 0048fde8 bytes 70270494
- 0048dbd4 ["INT_ADD", "register:40f0:8", ["const:48dbd4:8", "const:4:8"]]
- 0048dbd4 ["CALL", null, ["callee:00561638:8"]]
+ 0048fe04 ["INT_ADD", "register:40f0:8", ["const:48fe04:8", "const:4:8"]]
+ 0048fe04 ["CALL", null, ["callee:00561638:8"]]
- 0048dbd4 bytes 0d460394
+ 0048fe04 bytes 0d460394
- 0048dbe8 ["INT_ADD", "register:40f0:8", ["const:48dbe8:8", "const:4:8"]]
- 0048dbe8 ["CALL", null, ["callee:00c58950:8"]]
+ 0048fe18 ["INT_ADD", "register:40f0:8", ["const:48fe18:8", "const:4:8"]]
+ 0048fe18 ["CALL", null, ["callee:00c58950:8"]]
- 0048dbe8 bytes 0e1d1f94
+ 0048fe18 bytes ce221f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97de9a88033af9b388074adf688b8d28"></a>

### [`0048dfd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048dfd8.md) → [`00490208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490208.md) FUN_00490208

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00495178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495178.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`004973a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/004973a8.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048dff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048dfd8.md#insn-0048dff4) · [`0048e014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048dfd8.md#insn-0048e014)
- 新版 [`00490224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490208.md#insn-00490224) · [`00490244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490208.md#insn-00490244)

~~~diff
- 0048dff4 ["INT_ADD", "register:40f0:8", ["const:48dff4:8", "const:4:8"]]
- 0048dff4 ["CALL", null, ["callee:00c58950:8"]]
+ 00490224 ["INT_ADD", "register:40f0:8", ["const:490224:8", "const:4:8"]]
+ 00490224 ["CALL", null, ["callee:00c58950:8"]]
- 0048dff4 bytes 0b1c1f94
+ 00490224 bytes cb211f94
- 0048e014 ["COPY", "register:0:8", ["register:4040:8"]]
- 0048e014 ["INT_ADD", "register:40f0:8", ["const:48e014:8", "const:4:8"]]
- 0048e014 ["CALLIND", null, ["register:0:8"]]
+ 00490244 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00490244 ["INT_ADD", "register:40f0:8", ["const:490244:8", "const:4:8"]]
+ 00490244 ["CALLIND", null, ["register:0:8"]]
- 0048e014 bytes 00013fd6
+ 00490244 bytes 00013fd6
~~~


<a id="compare-59623fb81750b294c99feaf373b599c8"></a>

### [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) → [`00490658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490658.md) FUN_00490658

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 23件 [`0048e0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e0b0.md) [`0048ec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ec70.md) [`0048f260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f260.md) [`004904e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/004904e4.md) [`00490a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490a0c.md) · 呼出先 2件 [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 23件 [`004902e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/004902e0.md) [`00490ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490ea0.md) [`00491490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491490.md) [`00492714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00492/00492714.md) [`00492c3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00492/00492c3c.md) · 呼出先 2件 [`00c5cc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc20.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048e4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md#insn-0048e4d4) · [`0048e4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md#insn-0048e4e8)
- 新版 [`00490704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490658.md#insn-00490704) · [`00490718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490658.md#insn-00490718)

~~~diff
- 0048e4d4 ["INT_ADD", "register:40f0:8", ["const:48e4d4:8", "const:4:8"]]
- 0048e4d4 ["CALL", null, ["callee:00c5cc20:8"]]
+ 00490704 ["INT_ADD", "register:40f0:8", ["const:490704:8", "const:4:8"]]
+ 00490704 ["CALL", null, ["callee:00c5cc20:8"]]
- 0048e4d4 bytes 8b2b1f94
+ 00490704 bytes 47311f94
- 0048e4e8 ["INT_ADD", "register:40f0:8", ["const:48e4e8:8", "const:4:8"]]
- 0048e4e8 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00490718 ["INT_ADD", "register:40f0:8", ["const:490718:8", "const:4:8"]]
+ 00490718 ["CALL", null, ["callee:00c5cca0:8"]]
- 0048e4e8 bytes a62b1f94
+ 00490718 bytes 62311f94
~~~


<a id="compare-4981897ba6a8eae5deae2e05ee3ab742"></a>

### [`0048eb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048eb50.md) → [`00490d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490d80.md) FUN_00490d80

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 43件 [`005b5c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5c14.md) [`005b5ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ee0.md) [`0061eaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061e/0061eaa8.md) [`00626e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00626/00626e34.md) [`007836b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/007836b4.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 44件 [`005b7e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7e40.md) [`005b810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b810c.md) [`00620af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00620/00620af4.md) [`00628e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00628/00628e78.md) [`0078590c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/0078590c.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048eb94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048eb50.md#insn-0048eb94) · [`0048ebac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048eb50.md#insn-0048ebac) · [`0048ebc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048eb50.md#insn-0048ebc0)
- 新版 [`00490dc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490d80.md#insn-00490dc4) · [`00490ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490d80.md#insn-00490ddc) · [`00490df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490d80.md#insn-00490df0)

~~~diff
- 0048eb94 ["COPY", "register:0:8", ["register:4040:8"]]
- 0048eb94 ["INT_ADD", "register:40f0:8", ["const:48eb94:8", "const:4:8"]]
- 0048eb94 ["CALLIND", null, ["register:0:8"]]
+ 00490dc4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00490dc4 ["INT_ADD", "register:40f0:8", ["const:490dc4:8", "const:4:8"]]
+ 00490dc4 ["CALLIND", null, ["register:0:8"]]
- 0048eb94 bytes 00013fd6
+ 00490dc4 bytes 00013fd6
- 0048ebac ["INT_ADD", "register:40f0:8", ["const:48ebac:8", "const:4:8"]]
- 0048ebac ["CALL", null, ["callee:00c58950:8"]]
+ 00490ddc ["INT_ADD", "register:40f0:8", ["const:490ddc:8", "const:4:8"]]
+ 00490ddc ["CALL", null, ["callee:00c58950:8"]]
- 0048ebac bytes 1d191f94
+ 00490ddc bytes dd1e1f94
- 0048ebc0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0048ebc0 ["INT_ADD", "register:40f0:8", ["const:48ebc0:8", "const:4:8"]]
- 0048ebc0 ["CALLIND", null, ["register:0:8"]]
+ 00490df0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00490df0 ["INT_ADD", "register:40f0:8", ["const:490df0:8", "const:4:8"]]
+ 00490df0 ["CALLIND", null, ["register:0:8"]]
- 0048ebc0 bytes 00013fd6
+ 00490df0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ef65e4e860e78ea49a4ecfab9575af58"></a>

### [`0048f780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f780.md) → [`004919b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/004919b0.md) FUN_004919b0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f780.md#insn-0048f79c) · [`0048f7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f780.md#insn-0048f7bc)
- 新版 [`004919cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/004919b0.md#insn-004919cc) · [`004919ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/004919b0.md#insn-004919ec)

~~~diff
- 0048f79c ["INT_ADD", "register:40f0:8", ["const:48f79c:8", "const:4:8"]]
- 0048f79c ["CALL", null, ["callee:00c58950:8"]]
+ 004919cc ["INT_ADD", "register:40f0:8", ["const:4919cc:8", "const:4:8"]]
+ 004919cc ["CALL", null, ["callee:00c58950:8"]]
- 0048f79c bytes 21161f94
+ 004919cc bytes e11b1f94
- 0048f7bc ["COPY", "register:0:8", ["register:4040:8"]]
- 0048f7bc ["INT_ADD", "register:40f0:8", ["const:48f7bc:8", "const:4:8"]]
- 0048f7bc ["CALLIND", null, ["register:0:8"]]
+ 004919ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 004919ec ["INT_ADD", "register:40f0:8", ["const:4919ec:8", "const:4:8"]]
+ 004919ec ["CALLIND", null, ["register:0:8"]]
- 0048f7bc bytes 00013fd6
+ 004919ec bytes 00013fd6
~~~


<a id="compare-2d66d16eac6b4b9d15e5f1850c8bc0ac"></a>

### [`00492b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492b34.md) → [`00494d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/00494d64.md) FUN_00494d64

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00492b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492b34.md#insn-00492b80) · [`00492b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492b34.md#insn-00492b94) · [`00492b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492b34.md#insn-00492b9c)
- 新版 [`00494db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/00494d64.md#insn-00494db0) · [`00494dc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/00494d64.md#insn-00494dc4) · [`00494dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/00494d64.md#insn-00494dcc)

~~~diff
- 00492b80 ["INT_ADD", "register:40f0:8", ["const:492b80:8", "const:4:8"]]
- 00492b80 ["CALL", null, ["callee:00c58950:8"]]
+ 00494db0 ["INT_ADD", "register:40f0:8", ["const:494db0:8", "const:4:8"]]
+ 00494db0 ["CALL", null, ["callee:00c58950:8"]]
- 00492b80 bytes 28091f94
+ 00494db0 bytes e80e1f94
- 00492b94 ["COPY", "register:0:8", ["register:4040:8"]]
- 00492b94 ["INT_ADD", "register:40f0:8", ["const:492b94:8", "const:4:8"]]
- 00492b94 ["CALLIND", null, ["register:0:8"]]
+ 00494dc4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00494dc4 ["INT_ADD", "register:40f0:8", ["const:494dc4:8", "const:4:8"]]
+ 00494dc4 ["CALLIND", null, ["register:0:8"]]
- 00492b94 bytes 00013fd6
+ 00494dc4 bytes 00013fd6
- 00492b9c ["INT_ADD", "register:40f0:8", ["const:492b9c:8", "const:4:8"]]
- 00492b9c ["CALL", null, ["callee:00c5cad0:8"]]
+ 00494dcc ["INT_ADD", "register:40f0:8", ["const:494dcc:8", "const:4:8"]]
+ 00494dcc ["CALL", null, ["callee:00c5cad0:8"]]
- 00492b9c bytes 85191f94
+ 00494dcc bytes 411f1f94
~~~


<a id="compare-20937296c70c460e52797f2dae8e3998"></a>

### [`00492bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492bcc.md) → [`00494dfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/00494dfc.md) FUN_00494dfc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00492be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492bcc.md#insn-00492be8) · [`00492c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492bcc.md#insn-00492c08)
- 新版 [`00494e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/00494dfc.md#insn-00494e18) · [`00494e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/00494dfc.md#insn-00494e38)

~~~diff
- 00492be8 ["INT_ADD", "register:40f0:8", ["const:492be8:8", "const:4:8"]]
- 00492be8 ["CALL", null, ["callee:00c58950:8"]]
+ 00494e18 ["INT_ADD", "register:40f0:8", ["const:494e18:8", "const:4:8"]]
+ 00494e18 ["CALL", null, ["callee:00c58950:8"]]
- 00492be8 bytes 0e091f94
+ 00494e18 bytes ce0e1f94
- 00492c08 ["COPY", "register:0:8", ["register:4040:8"]]
- 00492c08 ["INT_ADD", "register:40f0:8", ["const:492c08:8", "const:4:8"]]
- 00492c08 ["CALLIND", null, ["register:0:8"]]
+ 00494e38 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00494e38 ["INT_ADD", "register:40f0:8", ["const:494e38:8", "const:4:8"]]
+ 00494e38 ["CALLIND", null, ["register:0:8"]]
- 00492c08 bytes 00013fd6
+ 00494e38 bytes 00013fd6
~~~


<a id="compare-abbdb454f062289550d86b923c0d8362"></a>

### [`00493074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493074.md) → [`004952a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004952a4.md) FUN_004952a4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 27件 [`00852b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852b68.md) [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`0086647c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00866/0086647c.md) [`0087338c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00873/0087338c.md) [`008735bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00873/008735bc.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00493178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493178.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 27件 [`008552c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00855/008552c8.md) [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) [`00868c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00868/00868c6c.md) [`00875b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00875/00875b7c.md) [`00875dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00875/00875dac.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004953a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004953a8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004930dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493074.md#insn-004930dc) · [`004930ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493074.md#insn-004930ec) · [`004930fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493074.md#insn-004930fc)
- 新版 [`0049530c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004952a4.md#insn-0049530c) · [`0049531c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004952a4.md#insn-0049531c) · [`0049532c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004952a4.md#insn-0049532c)

~~~diff
- 004930dc ["INT_ADD", "register:40f0:8", ["const:4930dc:8", "const:4:8"]]
- 004930dc ["CALL", null, ["callee:0043e0c0:8"]]
+ 0049530c ["INT_ADD", "register:40f0:8", ["const:49530c:8", "const:4:8"]]
+ 0049530c ["CALL", null, ["callee:0043e0c0:8"]]
- 004930dc bytes 6da3fe97
+ 0049530c bytes 6da3fe97
- 004930ec ["INT_ADD", "register:40f0:8", ["const:4930ec:8", "const:4:8"]]
- 004930ec ["CALL", null, ["callee:004953a8:8"]]
+ 0049531c ["INT_ADD", "register:40f0:8", ["const:49531c:8", "const:4:8"]]
+ 0049531c ["CALL", null, ["callee:004953a8:8"]]
- 004930ec bytes 23000094
+ 0049531c bytes 23000094
- 004930fc ["INT_ADD", "register:40f0:8", ["const:4930fc:8", "const:4:8"]]
- 004930fc ["CALL", null, ["callee:00c5cb00:8"]]
+ 0049532c ["INT_ADD", "register:40f0:8", ["const:49532c:8", "const:4:8"]]
+ 0049532c ["CALL", null, ["callee:00c5cb00:8"]]
- 004930fc bytes 39181f94
+ 0049532c bytes f51d1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bcb80d90cc972eeaa5e4a18857a19939"></a>

### [`00493178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493178.md) → [`004953a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004953a8.md) FUN_004953a8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 96件 [`00493074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493074.md) [`005b9f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9f54.md) [`005c92fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c9/005c92fc.md) [`005da34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005da/005da34c.md) [`005e1fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e1/005e1fb8.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00442284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442284.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 96件 [`004952a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004952a4.md) [`005bc180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc180.md) [`005cb528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cb/005cb528.md) [`005dc578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005dc/005dc578.md) [`005e41d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e4/005e41d8.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004444b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/004444b4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004931c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493178.md#insn-004931c8) · [`004931dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493178.md#insn-004931dc) · [`00493208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493178.md#insn-00493208)
- 新版 [`004953f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004953a8.md#insn-004953f8) · [`0049540c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004953a8.md#insn-0049540c) · [`00495438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004953a8.md#insn-00495438)

~~~diff
- 004931c8 ["INT_ADD", "register:40f0:8", ["const:4931c8:8", "const:4:8"]]
- 004931c8 ["CALL", null, ["callee:0043e0c0:8"]]
+ 004953f8 ["INT_ADD", "register:40f0:8", ["const:4953f8:8", "const:4:8"]]
+ 004953f8 ["CALL", null, ["callee:0043e0c0:8"]]
- 004931c8 bytes 32a3fe97
+ 004953f8 bytes 32a3fe97
- 004931dc ["INT_ADD", "register:40f0:8", ["const:4931dc:8", "const:4:8"]]
- 004931dc ["CALL", null, ["callee:0043e0c0:8"]]
+ 0049540c ["INT_ADD", "register:40f0:8", ["const:49540c:8", "const:4:8"]]
+ 0049540c ["CALL", null, ["callee:0043e0c0:8"]]
- 004931dc bytes 2da3fe97
+ 0049540c bytes 2da3fe97
- 00493208 ["INT_ADD", "register:40f0:8", ["const:493208:8", "const:4:8"]]
- 00493208 ["CALL", null, ["callee:004444b4:8"]]
+ 00495438 ["INT_ADD", "register:40f0:8", ["const:495438:8", "const:4:8"]]
+ 00495438 ["CALL", null, ["callee:004444b4:8"]]
- 00493208 bytes 1fbcfe97
+ 00495438 bytes 1fbcfe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


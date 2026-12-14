# v16.0.4 → v16.1.0 · 要調査の変更候補 (14)

[一覧の目次](README.md)

<a id="compare-05d37455480ebd9e09d9c01ade728483"></a>

### [`005860c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/005860c0.md) → [`005882f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/005882f0.md) FUN_005882f0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00585a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585a3c.md) [`00586280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586280.md) · 呼出先 3件 [`0058857c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/0058857c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 2件 [`00587c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587c6c.md) [`005884b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/005884b0.md) · 呼出先 3件 [`0058a7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a7ac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058613c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/005860c0.md#insn-0058613c) · [`00586198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/005860c0.md#insn-00586198) · [`005861c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/005860c0.md#insn-005861c8)
- 新版 [`0058836c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/005882f0.md#insn-0058836c) · [`005883c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/005882f0.md#insn-005883c8) · [`005883f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/005882f0.md#insn-005883f8)

~~~diff
- 0058613c ["INT_ADD", "register:40f0:8", ["const:58613c:8", "const:4:8"]]
- 0058613c ["CALL", null, ["callee:00c5cca0:8"]]
+ 0058836c ["INT_ADD", "register:40f0:8", ["const:58836c:8", "const:4:8"]]
+ 0058836c ["CALL", null, ["callee:00c5cca0:8"]]
- 0058613c bytes 914c1b94
+ 0058836c bytes 4d521b94
- 00586198 ["INT_ADD", "register:40f0:8", ["const:586198:8", "const:4:8"]]
- 00586198 ["CALL", null, ["callee:00c5cca0:8"]]
+ 005883c8 ["INT_ADD", "register:40f0:8", ["const:5883c8:8", "const:4:8"]]
+ 005883c8 ["CALL", null, ["callee:00c5cca0:8"]]
- 00586198 bytes 7a4c1b94
+ 005883c8 bytes 36521b94
- 005861c8 ["INT_ADD", "register:40f0:8", ["const:5861c8:8", "const:4:8"]]
- 005861c8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005883f8 ["INT_ADD", "register:40f0:8", ["const:5883f8:8", "const:4:8"]]
+ 005883f8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005861c8 bytes 064c1b94
+ 005883f8 bytes c2511b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7479b30efeae230e29b873181c02b693"></a>

### [`00586230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586230.md) → [`00588460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588460.md) FUN_00588460

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058624c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586230.md#insn-0058624c) · [`0058626c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586230.md#insn-0058626c)
- 新版 [`0058847c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588460.md#insn-0058847c) · [`0058849c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588460.md#insn-0058849c)

~~~diff
- 0058624c ["INT_ADD", "register:40f0:8", ["const:58624c:8", "const:4:8"]]
- 0058624c ["CALL", null, ["callee:00c58950:8"]]
+ 0058847c ["INT_ADD", "register:40f0:8", ["const:58847c:8", "const:4:8"]]
+ 0058847c ["CALL", null, ["callee:00c58950:8"]]
- 0058624c bytes 753b1b94
+ 0058847c bytes 35411b94
- 0058626c ["COPY", "register:0:8", ["register:4040:8"]]
- 0058626c ["INT_ADD", "register:40f0:8", ["const:58626c:8", "const:4:8"]]
- 0058626c ["CALLIND", null, ["register:0:8"]]
+ 0058849c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058849c ["INT_ADD", "register:40f0:8", ["const:58849c:8", "const:4:8"]]
+ 0058849c ["CALLIND", null, ["register:0:8"]]
- 0058626c bytes 00013fd6
+ 0058849c bytes 00013fd6
~~~


<a id="compare-c73157a225584b699faa5854cda4afd4"></a>

### [`00586a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586a4c.md) → [`00588c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588c7c.md) FUN_00588c7c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0058694c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/0058694c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00588b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588b7c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00586a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586a4c.md#insn-00586a5c)
- 新版 [`00588c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588c7c.md#insn-00588c8c)

~~~diff
- 00586a5c ["INT_ADD", "register:40f0:8", ["const:586a5c:8", "const:4:8"]]
- 00586a5c ["CALL", null, ["callee:00588b7c:8"]]
+ 00588c8c ["INT_ADD", "register:40f0:8", ["const:588c8c:8", "const:4:8"]]
+ 00588c8c ["CALL", null, ["callee:00588b7c:8"]]
- 00586a5c bytes bcffff97
+ 00588c8c bytes bcffff97
~~~


<a id="compare-659ec4f29bb7e9cd8b396855e6e5cb7d"></a>

### [`00586b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586b80.md) → [`00588db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588db0.md) FUN_00588db0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) · 呼出先 0件 
- 新版 呼出元 1件 [`0058674c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/0058674c.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00586bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586b80.md#insn-00586bb8) · [`00586be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586b80.md#insn-00586be0) · [`00586c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586b80.md#insn-00586c00)
- 新版 [`00588de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588db0.md#insn-00588de8) · [`00588e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588db0.md#insn-00588e10) · [`00588e30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588db0.md#insn-00588e30)

~~~diff
- 00586bb8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00586bb8 ["INT_ADD", "register:40f0:8", ["const:586bb8:8", "const:4:8"]]
- 00586bb8 ["CALLIND", null, ["register:0:8"]]
+ 00588de8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00588de8 ["INT_ADD", "register:40f0:8", ["const:588de8:8", "const:4:8"]]
+ 00588de8 ["CALLIND", null, ["register:0:8"]]
- 00586bb8 bytes 20013fd6
+ 00588de8 bytes 20013fd6
- 00586be0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00586be0 ["INT_ADD", "register:40f0:8", ["const:586be0:8", "const:4:8"]]
- 00586be0 ["CALLIND", null, ["register:0:8"]]
+ 00588e10 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00588e10 ["INT_ADD", "register:40f0:8", ["const:588e10:8", "const:4:8"]]
+ 00588e10 ["CALLIND", null, ["register:0:8"]]
- 00586be0 bytes 00013fd6
+ 00588e10 bytes 00013fd6
- 00586c00 ["COPY", "register:0:8", ["register:4040:8"]]
- 00586c00 ["INT_ADD", "register:40f0:8", ["const:586c00:8", "const:4:8"]]
- 00586c00 ["CALLIND", null, ["register:0:8"]]
+ 00588e30 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00588e30 ["INT_ADD", "register:40f0:8", ["const:588e30:8", "const:4:8"]]
+ 00588e30 ["CALLIND", null, ["register:0:8"]]
- 00586c00 bytes 00013fd6
+ 00588e30 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-667ac6f4c130582041ea7d7e194fe62e"></a>

### [`00586ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ce4.md) → [`00588f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588f14.md) FUN_00588f14

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) · 呼出先 0件 
- 新版 呼出元 1件 [`0058674c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/0058674c.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00586d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ce4.md#insn-00586d18) · [`00586d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ce4.md#insn-00586d40) · [`00586d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ce4.md#insn-00586d64)
- 新版 [`00588f48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588f14.md#insn-00588f48) · [`00588f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588f14.md#insn-00588f70) · [`00588f94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588f14.md#insn-00588f94)

~~~diff
- 00586d18 ["COPY", "register:0:8", ["register:4048:8"]]
- 00586d18 ["INT_ADD", "register:40f0:8", ["const:586d18:8", "const:4:8"]]
- 00586d18 ["CALLIND", null, ["register:0:8"]]
+ 00588f48 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00588f48 ["INT_ADD", "register:40f0:8", ["const:588f48:8", "const:4:8"]]
+ 00588f48 ["CALLIND", null, ["register:0:8"]]
- 00586d18 bytes 20013fd6
+ 00588f48 bytes 20013fd6
- 00586d40 ["COPY", "register:0:8", ["register:4040:8"]]
- 00586d40 ["INT_ADD", "register:40f0:8", ["const:586d40:8", "const:4:8"]]
- 00586d40 ["CALLIND", null, ["register:0:8"]]
+ 00588f70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00588f70 ["INT_ADD", "register:40f0:8", ["const:588f70:8", "const:4:8"]]
+ 00588f70 ["CALLIND", null, ["register:0:8"]]
- 00586d40 bytes 00013fd6
+ 00588f70 bytes 00013fd6
- 00586d64 ["COPY", "register:0:8", ["register:4040:8"]]
- 00586d64 ["INT_ADD", "register:40f0:8", ["const:586d64:8", "const:4:8"]]
- 00586d64 ["CALLIND", null, ["register:0:8"]]
+ 00588f94 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00588f94 ["INT_ADD", "register:40f0:8", ["const:588f94:8", "const:4:8"]]
+ 00588f94 ["CALLIND", null, ["register:0:8"]]
- 00586d64 bytes 00013fd6
+ 00588f94 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a008fa981a0c11a91408a8e557b258a"></a>

### [`00586e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586e4c.md) → [`0058907c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/0058907c.md) FUN_0058907c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005836ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/005836ec.md) [`00586e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586e4c.md) · 呼出先 2件 [`00586e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586e4c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0058591c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/0058591c.md) [`0058907c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/0058907c.md) · 呼出先 2件 [`0058907c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/0058907c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00586e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586e4c.md#insn-00586e68) · [`00586e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586e4c.md#insn-00586e74) · [`00586ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586e4c.md#insn-00586ea8)
- 新版 [`00589098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/0058907c.md#insn-00589098) · [`005890a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/0058907c.md#insn-005890a4) · [`005890d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/0058907c.md#insn-005890d8)

~~~diff
- 00586e68 ["INT_ADD", "register:40f0:8", ["const:586e68:8", "const:4:8"]]
- 00586e68 ["CALL", null, ["local:b0:8"]]
+ 00589098 ["INT_ADD", "register:40f0:8", ["const:589098:8", "const:4:8"]]
+ 00589098 ["CALL", null, ["local:b0:8"]]
- 00586e68 bytes f9ffff97
+ 00589098 bytes f9ffff97
- 00586e74 ["INT_ADD", "register:40f0:8", ["const:586e74:8", "const:4:8"]]
- 00586e74 ["CALL", null, ["local:b0:8"]]
+ 005890a4 ["INT_ADD", "register:40f0:8", ["const:5890a4:8", "const:4:8"]]
+ 005890a4 ["CALL", null, ["local:b0:8"]]
- 00586e74 bytes f6ffff97
+ 005890a4 bytes f6ffff97
- 00586ea8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00586ea8 ["INT_ADD", "register:40f0:8", ["const:586ea8:8", "const:4:8"]]
- 00586ea8 ["CALLIND", null, ["register:0:8"]]
+ 005890d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005890d8 ["INT_ADD", "register:40f0:8", ["const:5890d8:8", "const:4:8"]]
+ 005890d8 ["CALLIND", null, ["register:0:8"]]
- 00586ea8 bytes 00013fd6
+ 005890d8 bytes 00013fd6
~~~


<a id="compare-1badbe812726d54e8476196f265cebd4"></a>

### [`00586ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ebc.md) → [`005890ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005890ec.md) FUN_005890ec

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005836f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/005836f4.md) [`00586ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ebc.md) · 呼出先 2件 [`00586ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ebc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00585924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585924.md) [`005890ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005890ec.md) · 呼出先 2件 [`005890ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005890ec.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00586ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ebc.md#insn-00586ed8) · [`00586ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ebc.md#insn-00586ee4) · [`00586f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ebc.md#insn-00586f18)
- 新版 [`00589108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005890ec.md#insn-00589108) · [`00589114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005890ec.md#insn-00589114) · [`00589148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005890ec.md#insn-00589148)

~~~diff
- 00586ed8 ["INT_ADD", "register:40f0:8", ["const:586ed8:8", "const:4:8"]]
- 00586ed8 ["CALL", null, ["local:b0:8"]]
+ 00589108 ["INT_ADD", "register:40f0:8", ["const:589108:8", "const:4:8"]]
+ 00589108 ["CALL", null, ["local:b0:8"]]
- 00586ed8 bytes f9ffff97
+ 00589108 bytes f9ffff97
- 00586ee4 ["INT_ADD", "register:40f0:8", ["const:586ee4:8", "const:4:8"]]
- 00586ee4 ["CALL", null, ["local:b0:8"]]
+ 00589114 ["INT_ADD", "register:40f0:8", ["const:589114:8", "const:4:8"]]
+ 00589114 ["CALL", null, ["local:b0:8"]]
- 00586ee4 bytes f6ffff97
+ 00589114 bytes f6ffff97
- 00586f18 ["COPY", "register:0:8", ["register:4040:8"]]
- 00586f18 ["INT_ADD", "register:40f0:8", ["const:586f18:8", "const:4:8"]]
- 00586f18 ["CALLIND", null, ["register:0:8"]]
+ 00589148 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00589148 ["INT_ADD", "register:40f0:8", ["const:589148:8", "const:4:8"]]
+ 00589148 ["CALLIND", null, ["register:0:8"]]
- 00586f18 bytes 00013fd6
+ 00589148 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f72aafa052042f9d1ccd7d4cda6938d"></a>

### [`00586f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586f8c.md) → [`005891bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005891bc.md) FUN_005891bc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005886c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005886c4.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`005870a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005870a8.md) [`00587320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587320.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0058a8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a8f4.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`005892d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005892d8.md) [`00589550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589550.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00586fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586f8c.md#insn-00586fe8) · [`00587010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586f8c.md#insn-00587010) · [`0058703c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586f8c.md#insn-0058703c)
- 新版 [`00589218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005891bc.md#insn-00589218) · [`00589240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005891bc.md#insn-00589240) · [`0058926c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005891bc.md#insn-0058926c)

~~~diff
- 00586fe8 ["INT_ADD", "register:40f0:8", ["const:586fe8:8", "const:4:8"]]
- 00586fe8 ["CALL", null, ["callee:005892d8:8"]]
+ 00589218 ["INT_ADD", "register:40f0:8", ["const:589218:8", "const:4:8"]]
+ 00589218 ["CALL", null, ["callee:005892d8:8"]]
- 00586fe8 bytes 30000094
+ 00589218 bytes 30000094
- 00587010 ["INT_ADD", "register:40f0:8", ["const:587010:8", "const:4:8"]]
- 00587010 ["CALL", null, ["callee:00589550:8"]]
+ 00589240 ["INT_ADD", "register:40f0:8", ["const:589240:8", "const:4:8"]]
+ 00589240 ["CALL", null, ["callee:00589550:8"]]
- 00587010 bytes c4000094
+ 00589240 bytes c4000094
- 0058703c ["INT_ADD", "register:40f0:8", ["const:58703c:8", "const:4:8"]]
- 0058703c ["CALL", null, ["callee:0043e144:8"]]
+ 0058926c ["INT_ADD", "register:40f0:8", ["const:58926c:8", "const:4:8"]]
+ 0058926c ["CALL", null, ["callee:0043e144:8"]]
- 0058703c bytes b6d3fa97
+ 0058926c bytes b6d3fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57b5d166fbd09effbc8c30e1e8d58cce"></a>

### [`005870a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005870a8.md) → [`005892d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005892d8.md) FUN_005892d8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00586f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586f8c.md) · 呼出先 1件 [`00c5b610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b610.md)
- 新版 呼出元 1件 [`005891bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005891bc.md) · 呼出先 1件 [`00c5ef30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058710c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005870a8.md#insn-0058710c) · [`00587144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005870a8.md#insn-00587144) · [`005871b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005870a8.md#insn-005871b4)
- 新版 [`0058933c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005892d8.md#insn-0058933c) · [`00589374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005892d8.md#insn-00589374) · [`005893e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005892d8.md#insn-005893e4)

~~~diff
- 0058710c ["INT_ADD", "register:40f0:8", ["const:58710c:8", "const:4:8"]]
- 0058710c ["CALL", null, ["callee:00c5ef30:8"]]
+ 0058933c ["INT_ADD", "register:40f0:8", ["const:58933c:8", "const:4:8"]]
+ 0058933c ["CALL", null, ["callee:00c5ef30:8"]]
- 0058710c bytes 41511b94
+ 0058933c bytes fd561b94
- 00587144 ["INT_ADD", "register:40f0:8", ["const:587144:8", "const:4:8"]]
- 00587144 ["CALL", null, ["callee:00c5ef30:8"]]
+ 00589374 ["INT_ADD", "register:40f0:8", ["const:589374:8", "const:4:8"]]
+ 00589374 ["CALL", null, ["callee:00c5ef30:8"]]
- 00587144 bytes 33511b94
+ 00589374 bytes ef561b94
- 005871b4 ["INT_ADD", "register:40f0:8", ["const:5871b4:8", "const:4:8"]]
- 005871b4 ["CALL", null, ["callee:00c5ef30:8"]]
+ 005893e4 ["INT_ADD", "register:40f0:8", ["const:5893e4:8", "const:4:8"]]
+ 005893e4 ["CALL", null, ["callee:00c5ef30:8"]]
- 005871b4 bytes 17511b94
+ 005893e4 bytes d3561b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d55eb1f461083cf5ad7bdecf18f13c11"></a>

### [`00587320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587320.md) → [`00589550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589550.md) FUN_00589550

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00586f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586f8c.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`005891bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005891bc.md) · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00587340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587320.md#insn-00587340) · [`00587374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587320.md#insn-00587374) · [`005873a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587320.md#insn-005873a0)
- 新版 [`00589570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589550.md#insn-00589570) · [`005895a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589550.md#insn-005895a4) · [`005895d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589550.md#insn-005895d0)

~~~diff
- 00587340 ["INT_ADD", "register:40f0:8", ["const:587340:8", "const:4:8"]]
- 00587340 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00589570 ["INT_ADD", "register:40f0:8", ["const:589570:8", "const:4:8"]]
+ 00589570 ["CALL", null, ["callee:00c5cae0:8"]]
- 00587340 bytes a0471b94
+ 00589570 bytes 5c4d1b94
- 00587374 ["INT_ADD", "register:40f0:8", ["const:587374:8", "const:4:8"]]
- 00587374 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005895a4 ["INT_ADD", "register:40f0:8", ["const:5895a4:8", "const:4:8"]]
+ 005895a4 ["CALL", null, ["callee:0043e0c0:8"]]
- 00587374 bytes c7d2fa97
+ 005895a4 bytes c7d2fa97
- 005873a0 ["INT_ADD", "register:40f0:8", ["const:5873a0:8", "const:4:8"]]
- 005873a0 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005895d0 ["INT_ADD", "register:40f0:8", ["const:5895d0:8", "const:4:8"]]
+ 005895d0 ["CALL", null, ["callee:0043e0c0:8"]]
- 005873a0 bytes bcd2fa97
+ 005895d0 bytes bcd2fa97
~~~


<a id="compare-b9ae7bfeb74440175a12a73404c270da"></a>

### [`005873e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005873e8.md) → [`00589618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589618.md) FUN_00589618

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005873e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005873e8.md) [`00588284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588284.md) · 呼出先 2件 [`005873e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005873e8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00589618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589618.md) [`0058a4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a4b4.md) · 呼出先 2件 [`00589618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589618.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00587404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005873e8.md#insn-00587404) · [`00587410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005873e8.md#insn-00587410) · [`00587420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005873e8.md#insn-00587420)
- 新版 [`00589634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589618.md#insn-00589634) · [`00589640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589618.md#insn-00589640) · [`00589650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589618.md#insn-00589650)

~~~diff
- 00587404 ["INT_ADD", "register:40f0:8", ["const:587404:8", "const:4:8"]]
- 00587404 ["CALL", null, ["local:b0:8"]]
+ 00589634 ["INT_ADD", "register:40f0:8", ["const:589634:8", "const:4:8"]]
+ 00589634 ["CALL", null, ["local:b0:8"]]
- 00587404 bytes f9ffff97
+ 00589634 bytes f9ffff97
- 00587410 ["INT_ADD", "register:40f0:8", ["const:587410:8", "const:4:8"]]
- 00587410 ["CALL", null, ["local:b0:8"]]
+ 00589640 ["INT_ADD", "register:40f0:8", ["const:589640:8", "const:4:8"]]
+ 00589640 ["CALL", null, ["local:b0:8"]]
- 00587410 bytes f6ffff97
+ 00589640 bytes f6ffff97
- 00587420 ["INT_ADD", "register:40f0:8", ["const:587420:8", "const:4:8"]]
- 00587420 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00589650 ["INT_ADD", "register:40f0:8", ["const:589650:8", "const:4:8"]]
+ 00589650 ["CALL", null, ["callee:00c5cb00:8"]]
- 00587420 bytes 70471b94
+ 00589650 bytes 2c4d1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dcc2cc7a4c42482521294621c87e4238"></a>

### [`00587498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587498.md) → [`005896c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005896c8.md) FUN_005896c8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00583c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00585e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585e4c.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00587504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587498.md#insn-00587504) · [`00587560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587498.md#insn-00587560) · [`0058758c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587498.md#insn-0058758c)
- 新版 [`00589734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005896c8.md#insn-00589734) · [`00589790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005896c8.md#insn-00589790) · [`005897bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005896c8.md#insn-005897bc)

~~~diff
- 00587504 ["INT_ADD", "register:40f0:8", ["const:587504:8", "const:4:8"]]
- 00587504 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00589734 ["INT_ADD", "register:40f0:8", ["const:589734:8", "const:4:8"]]
+ 00589734 ["CALL", null, ["callee:00c5cae0:8"]]
- 00587504 bytes 2f471b94
+ 00589734 bytes eb4c1b94
- 00587560 ["COPY", "register:0:8", ["register:4048:8"]]
- 00587560 ["INT_ADD", "register:40f0:8", ["const:587560:8", "const:4:8"]]
- 00587560 ["CALLIND", null, ["register:0:8"]]
+ 00589790 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00589790 ["INT_ADD", "register:40f0:8", ["const:589790:8", "const:4:8"]]
+ 00589790 ["CALLIND", null, ["register:0:8"]]
- 00587560 bytes 20013fd6
+ 00589790 bytes 20013fd6
- 0058758c ["INT_ADD", "register:40f0:8", ["const:58758c:8", "const:4:8"]]
- 0058758c ["CALL", null, ["callee:0043e144:8"]]
+ 005897bc ["INT_ADD", "register:40f0:8", ["const:5897bc:8", "const:4:8"]]
+ 005897bc ["CALL", null, ["callee:0043e144:8"]]
- 0058758c bytes 62d2fa97
+ 005897bc bytes 62d2fa97
~~~


<a id="compare-08d73076964e144a81034bd29ec43141"></a>

### [`005875bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005875bc.md) → [`005897ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005897ec.md) FUN_005897ec

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`005876a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005876a4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0058674c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/0058674c.md) · 呼出先 3件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`005898d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005898d4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058762c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005875bc.md#insn-0058762c) · [`00587644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005875bc.md#insn-00587644) · [`00587670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005875bc.md#insn-00587670)
- 新版 [`0058985c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005897ec.md#insn-0058985c) · [`00589874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005897ec.md#insn-00589874) · [`005898a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005897ec.md#insn-005898a0)

~~~diff
- 0058762c ["INT_ADD", "register:40f0:8", ["const:58762c:8", "const:4:8"]]
- 0058762c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058985c ["INT_ADD", "register:40f0:8", ["const:58985c:8", "const:4:8"]]
+ 0058985c ["CALL", null, ["callee:00c5cae0:8"]]
- 0058762c bytes e5461b94
+ 0058985c bytes a14c1b94
- 00587644 ["INT_ADD", "register:40f0:8", ["const:587644:8", "const:4:8"]]
- 00587644 ["CALL", null, ["callee:005898d4:8"]]
+ 00589874 ["INT_ADD", "register:40f0:8", ["const:589874:8", "const:4:8"]]
+ 00589874 ["CALL", null, ["callee:005898d4:8"]]
- 00587644 bytes 18000094
+ 00589874 bytes 18000094
- 00587670 ["INT_ADD", "register:40f0:8", ["const:587670:8", "const:4:8"]]
- 00587670 ["CALL", null, ["callee:0043e144:8"]]
+ 005898a0 ["INT_ADD", "register:40f0:8", ["const:5898a0:8", "const:4:8"]]
+ 005898a0 ["CALL", null, ["callee:0043e144:8"]]
- 00587670 bytes 29d2fa97
+ 005898a0 bytes 29d2fa97
~~~


<a id="compare-de2361e8c868e947862a4b6350ee81e5"></a>

### [`005876a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005876a4.md) → [`005898d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005898d4.md) FUN_005898d4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005875bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005875bc.md) · 呼出先 0件 
- 新版 呼出元 1件 [`005897ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005897ec.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005876f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005876a4.md#insn-005876f4) · [`00587738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005876a4.md#insn-00587738) · [`0058777c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005876a4.md#insn-0058777c)
- 新版 [`00589924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005898d4.md#insn-00589924) · [`00589968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005898d4.md#insn-00589968) · [`005899ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005898d4.md#insn-005899ac)

~~~diff
- 005876f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 005876f4 ["INT_ADD", "register:40f0:8", ["const:5876f4:8", "const:4:8"]]
- 005876f4 ["CALLIND", null, ["register:0:8"]]
+ 00589924 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00589924 ["INT_ADD", "register:40f0:8", ["const:589924:8", "const:4:8"]]
+ 00589924 ["CALLIND", null, ["register:0:8"]]
- 005876f4 bytes 00013fd6
+ 00589924 bytes 00013fd6
- 00587738 ["COPY", "register:0:8", ["register:4040:8"]]
- 00587738 ["INT_ADD", "register:40f0:8", ["const:587738:8", "const:4:8"]]
- 00587738 ["CALLIND", null, ["register:0:8"]]
+ 00589968 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00589968 ["INT_ADD", "register:40f0:8", ["const:589968:8", "const:4:8"]]
+ 00589968 ["CALLIND", null, ["register:0:8"]]
- 00587738 bytes 00013fd6
+ 00589968 bytes 00013fd6
- 0058777c ["COPY", "register:0:8", ["register:4040:8"]]
- 0058777c ["INT_ADD", "register:40f0:8", ["const:58777c:8", "const:4:8"]]
- 0058777c ["CALLIND", null, ["register:0:8"]]
+ 005899ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 005899ac ["INT_ADD", "register:40f0:8", ["const:5899ac:8", "const:4:8"]]
+ 005899ac ["CALLIND", null, ["register:0:8"]]
- 0058777c bytes 00013fd6
+ 005899ac bytes 00013fd6
~~~


<a id="compare-9c451ab8344c34be746b9a408565b3db"></a>

### [`00587838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587838.md) → [`00589a68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589a68.md) FUN_00589a68

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00584ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`00586ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586ed8.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00587860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587838.md#insn-00587860) · [`00587874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587838.md#insn-00587874) · [`0058787c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587838.md#insn-0058787c)
- 新版 [`00589a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589a68.md#insn-00589a90) · [`00589aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589a68.md#insn-00589aa4) · [`00589aac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589a68.md#insn-00589aac)

~~~diff
- 00587860 ["INT_ADD", "register:40f0:8", ["const:587860:8", "const:4:8"]]
- 00587860 ["CALL", null, ["callee:00c58950:8"]]
+ 00589a90 ["INT_ADD", "register:40f0:8", ["const:589a90:8", "const:4:8"]]
+ 00589a90 ["CALL", null, ["callee:00c58950:8"]]
- 00587860 bytes f0351b94
+ 00589a90 bytes b03b1b94
- 00587874 ["COPY", "register:0:8", ["register:4040:8"]]
- 00587874 ["INT_ADD", "register:40f0:8", ["const:587874:8", "const:4:8"]]
- 00587874 ["CALLIND", null, ["register:0:8"]]
+ 00589aa4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00589aa4 ["INT_ADD", "register:40f0:8", ["const:589aa4:8", "const:4:8"]]
+ 00589aa4 ["CALLIND", null, ["register:0:8"]]
- 00587874 bytes 00013fd6
+ 00589aa4 bytes 00013fd6
- 0058787c ["INT_ADD", "register:40f0:8", ["const:58787c:8", "const:4:8"]]
- 0058787c ["CALL", null, ["callee:00c5cad0:8"]]
+ 00589aac ["INT_ADD", "register:40f0:8", ["const:589aac:8", "const:4:8"]]
+ 00589aac ["CALL", null, ["callee:00c5cad0:8"]]
- 0058787c bytes 4d461b94
+ 00589aac bytes 094c1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae85e0240feffb94b75a9b6af5114f64"></a>

### [`005878c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005878c8.md) → [`00589af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589af8.md) FUN_00589af8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005878e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005878c8.md#insn-005878e8) · [`00587900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005878c8.md#insn-00587900) · [`00587920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005878c8.md#insn-00587920)
- 新版 [`00589b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589af8.md#insn-00589b18) · [`00589b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589af8.md#insn-00589b30) · [`00589b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589af8.md#insn-00589b50)

~~~diff
- 005878e8 ["INT_ADD", "register:40f0:8", ["const:5878e8:8", "const:4:8"]]
- 005878e8 ["CALL", null, ["callee:00c58950:8"]]
+ 00589b18 ["INT_ADD", "register:40f0:8", ["const:589b18:8", "const:4:8"]]
+ 00589b18 ["CALL", null, ["callee:00c58950:8"]]
- 005878e8 bytes ce351b94
+ 00589b18 bytes 8e3b1b94
- 00587900 ["INT_ADD", "register:40f0:8", ["const:587900:8", "const:4:8"]]
- 00587900 ["CALL", null, ["callee:00c58950:8"]]
+ 00589b30 ["INT_ADD", "register:40f0:8", ["const:589b30:8", "const:4:8"]]
+ 00589b30 ["CALL", null, ["callee:00c58950:8"]]
- 00587900 bytes c8351b94
+ 00589b30 bytes 883b1b94
- 00587920 ["COPY", "register:0:8", ["register:4040:8"]]
- 00587920 ["INT_ADD", "register:40f0:8", ["const:587920:8", "const:4:8"]]
- 00587920 ["CALLIND", null, ["register:0:8"]]
+ 00589b50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00589b50 ["INT_ADD", "register:40f0:8", ["const:589b50:8", "const:4:8"]]
+ 00589b50 ["CALLIND", null, ["register:0:8"]]
- 00587920 bytes 00013fd6
+ 00589b50 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ffb235c00e2ca397dc5af456e75cb3f"></a>

### [`00587bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587bbc.md) → [`00589dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589dec.md) FUN_00589dec

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00584ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`00586ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586ed8.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00587bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587bbc.md#insn-00587bd8) · [`00587bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587bbc.md#insn-00587bf8)
- 新版 [`00589e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589dec.md#insn-00589e08) · [`00589e28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589dec.md#insn-00589e28)

~~~diff
- 00587bd8 ["INT_ADD", "register:40f0:8", ["const:587bd8:8", "const:4:8"]]
- 00587bd8 ["CALL", null, ["callee:00c58950:8"]]
+ 00589e08 ["INT_ADD", "register:40f0:8", ["const:589e08:8", "const:4:8"]]
+ 00589e08 ["CALL", null, ["callee:00c58950:8"]]
- 00587bd8 bytes 12351b94
+ 00589e08 bytes d23a1b94
- 00587bf8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00587bf8 ["INT_ADD", "register:40f0:8", ["const:587bf8:8", "const:4:8"]]
- 00587bf8 ["CALLIND", null, ["register:0:8"]]
+ 00589e28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00589e28 ["INT_ADD", "register:40f0:8", ["const:589e28:8", "const:4:8"]]
+ 00589e28 ["CALLIND", null, ["register:0:8"]]
- 00587bf8 bytes 00013fd6
+ 00589e28 bytes 00013fd6
~~~


<a id="compare-906f11e49a296052468c47ad3141ea02"></a>

### [`00587c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c0c.md) → [`00589e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589e3c.md) FUN_00589e3c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00584ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00586ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586ed8.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00587c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c0c.md#insn-00587c2c) · [`00587c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c0c.md#insn-00587c40) · [`00587c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c0c.md#insn-00587c48)
- 新版 [`00589e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589e3c.md#insn-00589e5c) · [`00589e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589e3c.md#insn-00589e70) · [`00589e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589e3c.md#insn-00589e78)

~~~diff
- 00587c2c ["INT_ADD", "register:40f0:8", ["const:587c2c:8", "const:4:8"]]
- 00587c2c ["CALL", null, ["callee:00c58950:8"]]
+ 00589e5c ["INT_ADD", "register:40f0:8", ["const:589e5c:8", "const:4:8"]]
+ 00589e5c ["CALL", null, ["callee:00c58950:8"]]
- 00587c2c bytes fd341b94
+ 00589e5c bytes bd3a1b94
- 00587c40 ["COPY", "register:0:8", ["register:4040:8"]]
- 00587c40 ["INT_ADD", "register:40f0:8", ["const:587c40:8", "const:4:8"]]
- 00587c40 ["CALLIND", null, ["register:0:8"]]
+ 00589e70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00589e70 ["INT_ADD", "register:40f0:8", ["const:589e70:8", "const:4:8"]]
+ 00589e70 ["CALLIND", null, ["register:0:8"]]
- 00587c40 bytes 00013fd6
+ 00589e70 bytes 00013fd6
- 00587c48 ["INT_ADD", "register:40f0:8", ["const:587c48:8", "const:4:8"]]
- 00587c48 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00589e78 ["INT_ADD", "register:40f0:8", ["const:589e78:8", "const:4:8"]]
+ 00589e78 ["CALL", null, ["callee:00c5cad0:8"]]
- 00587c48 bytes 5a451b94
+ 00589e78 bytes 164b1b94
~~~


<a id="compare-d840396bd7d2efa19088a02a71438dd2"></a>

### [`00587c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c5c.md) → [`00589e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589e8c.md) FUN_00589e8c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00587db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587db8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0045cc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md) [`00589fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589fe8.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00587c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c5c.md#insn-00587c9c) · [`00587cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c5c.md#insn-00587cb4) · [`00587cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c5c.md#insn-00587cc8)
- 新版 [`00589ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589e8c.md#insn-00589ecc) · [`00589ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589e8c.md#insn-00589ee4) · [`00589ef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589e8c.md#insn-00589ef8)

~~~diff
- 00587c9c ["INT_ADD", "register:40f0:8", ["const:587c9c:8", "const:4:8"]]
- 00587c9c ["CALL", null, ["callee:00c58920:8"]]
+ 00589ecc ["INT_ADD", "register:40f0:8", ["const:589ecc:8", "const:4:8"]]
+ 00589ecc ["CALL", null, ["callee:00c58920:8"]]
- 00587c9c bytes d5341b94
+ 00589ecc bytes 953a1b94
- 00587cb4 ["INT_ADD", "register:40f0:8", ["const:587cb4:8", "const:4:8"]]
- 00587cb4 ["CALL", null, ["callee:00c58920:8"]]
+ 00589ee4 ["INT_ADD", "register:40f0:8", ["const:589ee4:8", "const:4:8"]]
+ 00589ee4 ["CALL", null, ["callee:00c58920:8"]]
- 00587cb4 bytes cf341b94
+ 00589ee4 bytes 8f3a1b94
- 00587cc8 ["INT_ADD", "register:40f0:8", ["const:587cc8:8", "const:4:8"]]
- 00587cc8 ["CALL", null, ["callee:00589fe8:8"]]
+ 00589ef8 ["INT_ADD", "register:40f0:8", ["const:589ef8:8", "const:4:8"]]
+ 00589ef8 ["CALL", null, ["callee:00589fe8:8"]]
- 00587cc8 bytes 3c000094
+ 00589ef8 bytes 3c000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f461f25180368c97bc40f807a7667a7d"></a>

### [`00587db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587db8.md) → [`00589fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589fe8.md) FUN_00589fe8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00587c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c5c.md) · 呼出先 6件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)
- 新版 呼出元 1件 [`00589e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589e8c.md) · 呼出先 6件 [`0045cc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00587de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587db8.md#insn-00587de4) · [`00587dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587db8.md#insn-00587dfc) · [`00587e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587db8.md#insn-00587e38)
- 新版 [`0058a014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589fe8.md#insn-0058a014) · [`0058a02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589fe8.md#insn-0058a02c) · [`0058a068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589fe8.md#insn-0058a068)

~~~diff
- 00587de4 ["INT_ADD", "register:40f0:8", ["const:587de4:8", "const:4:8"]]
- 00587de4 ["CALL", null, ["callee:00c5cd30:8"]]
+ 0058a014 ["INT_ADD", "register:40f0:8", ["const:58a014:8", "const:4:8"]]
+ 0058a014 ["CALL", null, ["callee:00c5cd30:8"]]
- 00587de4 bytes 8b451b94
+ 0058a014 bytes 474b1b94
- 00587dfc ["INT_ADD", "register:40f0:8", ["const:587dfc:8", "const:4:8"]]
- 00587dfc ["CALL", null, ["callee:00c5cf40:8"]]
+ 0058a02c ["INT_ADD", "register:40f0:8", ["const:58a02c:8", "const:4:8"]]
+ 0058a02c ["CALL", null, ["callee:00c5cf40:8"]]
- 00587dfc bytes 09461b94
+ 0058a02c bytes c54b1b94
- 00587e38 ["INT_ADD", "register:40f0:8", ["const:587e38:8", "const:4:8"]]
- 00587e38 ["CALL", null, ["callee:00c5cfd0:8"]]
+ 0058a068 ["INT_ADD", "register:40f0:8", ["const:58a068:8", "const:4:8"]]
+ 0058a068 ["CALL", null, ["callee:00c5cfd0:8"]]
- 00587e38 bytes 1e461b94
+ 0058a068 bytes da4b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f046ba486e21c4c0bf83efb2f8d20585"></a>

### [`00587ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587ea8.md) → [`0058a0d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a0d8.md) FUN_0058a0d8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00584ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md) · 呼出先 8件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)
- 新版 呼出元 1件 [`00586ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586ed8.md) · 呼出先 8件 [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00587ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587ea8.md#insn-00587ee4) · [`00587ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587ea8.md#insn-00587ef0) · [`00587f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587ea8.md#insn-00587f04)
- 新版 [`0058a114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a0d8.md#insn-0058a114) · [`0058a120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a0d8.md#insn-0058a120) · [`0058a134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a0d8.md#insn-0058a134)

~~~diff
- 00587ee4 ["INT_ADD", "register:40f0:8", ["const:587ee4:8", "const:4:8"]]
- 00587ee4 ["CALL", null, ["callee:00c5cd30:8"]]
+ 0058a114 ["INT_ADD", "register:40f0:8", ["const:58a114:8", "const:4:8"]]
+ 0058a114 ["CALL", null, ["callee:00c5cd30:8"]]
- 00587ee4 bytes 4b451b94
+ 0058a114 bytes 074b1b94
- 00587ef0 ["INT_ADD", "register:40f0:8", ["const:587ef0:8", "const:4:8"]]
- 00587ef0 ["CALL", null, ["callee:00c5d0f0:8"]]
+ 0058a120 ["INT_ADD", "register:40f0:8", ["const:58a120:8", "const:4:8"]]
+ 0058a120 ["CALL", null, ["callee:00c5d0f0:8"]]
- 00587ef0 bytes 38461b94
+ 0058a120 bytes f44b1b94
- 00587f04 ["INT_ADD", "register:40f0:8", ["const:587f04:8", "const:4:8"]]
- 00587f04 ["CALL", null, ["callee:00c5cf40:8"]]
+ 0058a134 ["INT_ADD", "register:40f0:8", ["const:58a134:8", "const:4:8"]]
+ 0058a134 ["CALL", null, ["callee:00c5cf40:8"]]
- 00587f04 bytes c7451b94
+ 0058a134 bytes 834b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb6fb568d0b95929a25fcb5ca8956d0c"></a>

### [`00587fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587fc4.md) → [`0058a1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a1f4.md) FUN_0058a1f4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005853d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/005853d0.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00588104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588104.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00587600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587600.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0058a334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a334.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00588030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587fc4.md#insn-00588030) · [`005880a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587fc4.md#insn-005880a0) · [`005880b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587fc4.md#insn-005880b4)
- 新版 [`0058a260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a1f4.md#insn-0058a260) · [`0058a2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a1f4.md#insn-0058a2d0) · [`0058a2e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a1f4.md#insn-0058a2e4)

~~~diff
- 00588030 ["INT_ADD", "register:40f0:8", ["const:588030:8", "const:4:8"]]
- 00588030 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058a260 ["INT_ADD", "register:40f0:8", ["const:58a260:8", "const:4:8"]]
+ 0058a260 ["CALL", null, ["callee:00c5cae0:8"]]
- 00588030 bytes 64441b94
+ 0058a260 bytes 204a1b94
- 005880a0 ["INT_ADD", "register:40f0:8", ["const:5880a0:8", "const:4:8"]]
- 005880a0 ["CALL", null, ["callee:00c58950:8"]]
+ 0058a2d0 ["INT_ADD", "register:40f0:8", ["const:58a2d0:8", "const:4:8"]]
+ 0058a2d0 ["CALL", null, ["callee:00c58950:8"]]
- 005880a0 bytes e0331b94
+ 0058a2d0 bytes a0391b94
- 005880b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 005880b4 ["INT_ADD", "register:40f0:8", ["const:5880b4:8", "const:4:8"]]
- 005880b4 ["CALLIND", null, ["register:0:8"]]
+ 0058a2e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058a2e4 ["INT_ADD", "register:40f0:8", ["const:58a2e4:8", "const:4:8"]]
+ 0058a2e4 ["CALLIND", null, ["register:0:8"]]
- 005880b4 bytes 00013fd6
+ 0058a2e4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-824057740b4b00d60756c4a58964f7d1"></a>

### [`00588464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588464.md) → [`0058a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a694.md) FUN_0058a694

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0058573c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058573c.md) · 呼出先 2件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0058796c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/0058796c.md) · 呼出先 2件 [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005884cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588464.md#insn-005884cc) · [`005884fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588464.md#insn-005884fc) · [`00588530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588464.md#insn-00588530)
- 新版 [`0058a6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a694.md#insn-0058a6fc) · [`0058a72c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a694.md#insn-0058a72c) · [`0058a760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a694.md#insn-0058a760)

~~~diff
- 005884cc ["INT_ADD", "register:40f0:8", ["const:5884cc:8", "const:4:8"]]
- 005884cc ["CALL", null, ["callee:00496bb0:8"]]
+ 0058a6fc ["INT_ADD", "register:40f0:8", ["const:58a6fc:8", "const:4:8"]]
+ 0058a6fc ["CALL", null, ["callee:00496bb0:8"]]
- 005884cc bytes 2d31fc97
+ 0058a6fc bytes 2d31fc97
- 005884fc ["COPY", "register:0:8", ["register:4040:8"]]
- 005884fc ["INT_ADD", "register:40f0:8", ["const:5884fc:8", "const:4:8"]]
- 005884fc ["CALLIND", null, ["register:0:8"]]
+ 0058a72c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058a72c ["INT_ADD", "register:40f0:8", ["const:58a72c:8", "const:4:8"]]
+ 0058a72c ["CALLIND", null, ["register:0:8"]]
- 005884fc bytes 00013fd6
+ 0058a72c bytes 00013fd6
- 00588530 ["COPY", "register:0:8", ["register:4040:8"]]
- 00588530 ["INT_ADD", "register:40f0:8", ["const:588530:8", "const:4:8"]]
- 00588530 ["CALLIND", null, ["register:0:8"]]
+ 0058a760 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058a760 ["INT_ADD", "register:40f0:8", ["const:58a760:8", "const:4:8"]]
+ 0058a760 ["CALLIND", null, ["register:0:8"]]
- 00588530 bytes 00013fd6
+ 0058a760 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6085b0c37b6a308211b18da2dba7dd1"></a>

### [`0058857c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/0058857c.md) → [`0058a7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a7ac.md) FUN_0058a7ac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005860c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/005860c0.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0054f504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f504.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005882f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/005882f0.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00551734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/00551734.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005885bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/0058857c.md#insn-005885bc) · [`005885dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/0058857c.md#insn-005885dc) · [`00588610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/0058857c.md#insn-00588610)
- 新版 [`0058a7ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a7ac.md#insn-0058a7ec) · [`0058a80c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a7ac.md#insn-0058a80c) · [`0058a840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a7ac.md#insn-0058a840)

~~~diff
- 005885bc ["INT_ADD", "register:40f0:8", ["const:5885bc:8", "const:4:8"]]
- 005885bc ["CALL", null, ["callee:00551734:8"]]
+ 0058a7ec ["INT_ADD", "register:40f0:8", ["const:58a7ec:8", "const:4:8"]]
+ 0058a7ec ["CALL", null, ["callee:00551734:8"]]
- 005885bc bytes d21bff97
+ 0058a7ec bytes d21bff97
- 005885dc ["INT_ADD", "register:40f0:8", ["const:5885dc:8", "const:4:8"]]
- 005885dc ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058a80c ["INT_ADD", "register:40f0:8", ["const:58a80c:8", "const:4:8"]]
+ 0058a80c ["CALL", null, ["callee:00c5cae0:8"]]
- 005885dc bytes f9421b94
+ 0058a80c bytes b5481b94
- 00588610 ["INT_ADD", "register:40f0:8", ["const:588610:8", "const:4:8"]]
- 00588610 ["CALL", null, ["callee:0043e0c0:8"]]
+ 0058a840 ["INT_ADD", "register:40f0:8", ["const:58a840:8", "const:4:8"]]
+ 0058a840 ["CALL", null, ["callee:0043e0c0:8"]]
- 00588610 bytes 20cefa97
+ 0058a840 bytes 20cefa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-073d83a69781d44a9250f980f95334d3"></a>

### [`00588918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588918.md) → [`0058ab48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ab48.md) FUN_0058ab48

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00588934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588918.md#insn-00588934) · [`00588954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588918.md#insn-00588954)
- 新版 [`0058ab64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ab48.md#insn-0058ab64) · [`0058ab84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ab48.md#insn-0058ab84)

~~~diff
- 00588934 ["INT_ADD", "register:40f0:8", ["const:588934:8", "const:4:8"]]
- 00588934 ["CALL", null, ["callee:00c58950:8"]]
+ 0058ab64 ["INT_ADD", "register:40f0:8", ["const:58ab64:8", "const:4:8"]]
+ 0058ab64 ["CALL", null, ["callee:00c58950:8"]]
- 00588934 bytes bb311b94
+ 0058ab64 bytes 7b371b94
- 00588954 ["COPY", "register:0:8", ["register:4040:8"]]
- 00588954 ["INT_ADD", "register:40f0:8", ["const:588954:8", "const:4:8"]]
- 00588954 ["CALLIND", null, ["register:0:8"]]
+ 0058ab84 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058ab84 ["INT_ADD", "register:40f0:8", ["const:58ab84:8", "const:4:8"]]
+ 0058ab84 ["CALLIND", null, ["register:0:8"]]
- 00588954 bytes 00013fd6
+ 0058ab84 bytes 00013fd6
~~~


<a id="compare-ce9d6cec0fe4cced4a003d19bde69124"></a>

### [`00588c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588c64.md) → [`0058ae94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ae94.md) FUN_0058ae94

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00588c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588c64.md#insn-00588c7c)
- 新版 [`0058aeac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ae94.md#insn-0058aeac)

~~~diff
- 00588c7c ["COPY", "register:0:8", ["register:4040:8"]]
- 00588c7c ["INT_ADD", "register:40f0:8", ["const:588c7c:8", "const:4:8"]]
- 00588c7c ["CALLIND", null, ["register:0:8"]]
+ 0058aeac ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058aeac ["INT_ADD", "register:40f0:8", ["const:58aeac:8", "const:4:8"]]
+ 0058aeac ["CALLIND", null, ["register:0:8"]]
- 00588c7c bytes 00013fd6
+ 0058aeac bytes 00013fd6
~~~


<a id="compare-8dca2f558346a74f35f483fdd80cb443"></a>

### [`00588cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588cb8.md) → [`0058aee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058aee8.md) FUN_0058aee8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00588ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588cb8.md#insn-00588ce4) · [`00588d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588cb8.md#insn-00588d14)
- 新版 [`0058af14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058aee8.md#insn-0058af14) · [`0058af44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058aee8.md#insn-0058af44)

~~~diff
- 00588ce4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00588ce4 ["INT_ADD", "register:40f0:8", ["const:588ce4:8", "const:4:8"]]
- 00588ce4 ["CALLIND", null, ["register:0:8"]]
+ 0058af14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058af14 ["INT_ADD", "register:40f0:8", ["const:58af14:8", "const:4:8"]]
+ 0058af14 ["CALLIND", null, ["register:0:8"]]
- 00588ce4 bytes 00013fd6
+ 0058af14 bytes 00013fd6
- 00588d14 ["COPY", "register:0:8", ["register:4040:8"]]
- 00588d14 ["INT_ADD", "register:40f0:8", ["const:588d14:8", "const:4:8"]]
- 00588d14 ["CALLIND", null, ["register:0:8"]]
+ 0058af44 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058af44 ["INT_ADD", "register:40f0:8", ["const:58af44:8", "const:4:8"]]
+ 0058af44 ["CALLIND", null, ["register:0:8"]]
- 00588d14 bytes 00013fd6
+ 0058af44 bytes 00013fd6
~~~


<a id="compare-7723ad5d5e2bcde5dca53a52831d1698"></a>

### [`00588d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588d68.md) → [`0058af98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058af98.md) FUN_0058af98

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00588d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588d68.md#insn-00588d80)
- 新版 [`0058afb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058af98.md#insn-0058afb0)

~~~diff
- 00588d80 ["COPY", "register:0:8", ["register:4040:8"]]
- 00588d80 ["INT_ADD", "register:40f0:8", ["const:588d80:8", "const:4:8"]]
- 00588d80 ["CALLIND", null, ["register:0:8"]]
+ 0058afb0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058afb0 ["INT_ADD", "register:40f0:8", ["const:58afb0:8", "const:4:8"]]
+ 0058afb0 ["CALLIND", null, ["register:0:8"]]
- 00588d80 bytes 00013fd6
+ 0058afb0 bytes 00013fd6
~~~


<a id="compare-38978b740ec9202956e02d456bf1cf20"></a>

### [`00588db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588db8.md) → [`0058afe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058afe8.md) FUN_0058afe8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00588de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588db8.md#insn-00588de4) · [`00588e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588db8.md#insn-00588e14)
- 新版 [`0058b014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058afe8.md#insn-0058b014) · [`0058b044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058afe8.md#insn-0058b044)

~~~diff
- 00588de4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00588de4 ["INT_ADD", "register:40f0:8", ["const:588de4:8", "const:4:8"]]
- 00588de4 ["CALLIND", null, ["register:0:8"]]
+ 0058b014 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058b014 ["INT_ADD", "register:40f0:8", ["const:58b014:8", "const:4:8"]]
+ 0058b014 ["CALLIND", null, ["register:0:8"]]
- 00588de4 bytes 00013fd6
+ 0058b014 bytes 00013fd6
- 00588e14 ["COPY", "register:0:8", ["register:4040:8"]]
- 00588e14 ["INT_ADD", "register:40f0:8", ["const:588e14:8", "const:4:8"]]
- 00588e14 ["CALLIND", null, ["register:0:8"]]
+ 0058b044 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058b044 ["INT_ADD", "register:40f0:8", ["const:58b044:8", "const:4:8"]]
+ 0058b044 ["CALLIND", null, ["register:0:8"]]
- 00588e14 bytes 00013fd6
+ 0058b044 bytes 00013fd6
~~~


<a id="compare-efda16ccce066a5cb423c928906baa36"></a>

### [`00588e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588e68.md) → [`0058b098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b098.md) FUN_0058b098

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00597970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597970.md) · 呼出先 5件 [`00550f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f14.md) [`00588f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588f30.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00599ba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599ba0.md) · 呼出先 5件 [`00553144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553144.md) [`0058b160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b160.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00588e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588e68.md#insn-00588e90) · [`00588ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588e68.md#insn-00588ea4) · [`00588ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588e68.md#insn-00588ec8)
- 新版 [`0058b0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b098.md#insn-0058b0c0) · [`0058b0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b098.md#insn-0058b0d4) · [`0058b0f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b098.md#insn-0058b0f8)

~~~diff
- 00588e90 ["INT_ADD", "register:40f0:8", ["const:588e90:8", "const:4:8"]]
- 00588e90 ["CALL", null, ["callee:00553144:8"]]
+ 0058b0c0 ["INT_ADD", "register:40f0:8", ["const:58b0c0:8", "const:4:8"]]
+ 0058b0c0 ["CALL", null, ["callee:00553144:8"]]
- 00588e90 bytes 2120ff97
+ 0058b0c0 bytes 2120ff97
- 00588ea4 ["INT_ADD", "register:40f0:8", ["const:588ea4:8", "const:4:8"]]
- 00588ea4 ["CALL", null, ["callee:0058b160:8"]]
+ 0058b0d4 ["INT_ADD", "register:40f0:8", ["const:58b0d4:8", "const:4:8"]]
+ 0058b0d4 ["CALL", null, ["callee:0058b160:8"]]
- 00588ea4 bytes 23000094
+ 0058b0d4 bytes 23000094
- 00588ec8 ["INT_ADD", "register:40f0:8", ["const:588ec8:8", "const:4:8"]]
- 00588ec8 ["CALL", null, ["callee:00c58950:8"]]
+ 0058b0f8 ["INT_ADD", "register:40f0:8", ["const:58b0f8:8", "const:4:8"]]
+ 0058b0f8 ["CALL", null, ["callee:00c58950:8"]]
- 00588ec8 bytes 56301b94
+ 0058b0f8 bytes 16361b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fbd7795916c9bb751594a8b1542e3e8c"></a>

### [`0058905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058905c.md) → [`0058b28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b28c.md) FUN_0058b28c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00588968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588968.md) [`0058b4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b4a0.md) [`0058b520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b520.md) [`00595398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595398.md) · 呼出先 4件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 4件 [`0058ab98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ab98.md) [`0058d6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d6d0.md) [`0058d750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d750.md) [`005975c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/005975c8.md) · 呼出先 4件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005890f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058905c.md#insn-005890f0) · [`0058911c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058905c.md#insn-0058911c) · [`00589130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058905c.md#insn-00589130)
- 新版 [`0058b320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b28c.md#insn-0058b320) · [`0058b34c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b28c.md#insn-0058b34c) · [`0058b360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b28c.md#insn-0058b360)

~~~diff
- 005890f0 ["INT_ADD", "register:40f0:8", ["const:5890f0:8", "const:4:8"]]
- 005890f0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058b320 ["INT_ADD", "register:40f0:8", ["const:58b320:8", "const:4:8"]]
+ 0058b320 ["CALL", null, ["callee:00c5cae0:8"]]
- 005890f0 bytes 34401b94
+ 0058b320 bytes f0451b94
- 0058911c ["INT_ADD", "register:40f0:8", ["const:58911c:8", "const:4:8"]]
- 0058911c ["CALL", null, ["callee:00c5cc50:8"]]
+ 0058b34c ["INT_ADD", "register:40f0:8", ["const:58b34c:8", "const:4:8"]]
+ 0058b34c ["CALL", null, ["callee:00c5cc50:8"]]
- 0058911c bytes 85401b94
+ 0058b34c bytes 41461b94
- 00589130 ["INT_ADD", "register:40f0:8", ["const:589130:8", "const:4:8"]]
- 00589130 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0058b360 ["INT_ADD", "register:40f0:8", ["const:58b360:8", "const:4:8"]]
+ 0058b360 ["CALL", null, ["callee:00c5cb00:8"]]
- 00589130 bytes 2c401b94
+ 0058b360 bytes e8451b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-abe5793394780e5854ecc1709111790c"></a>

### [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) → [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) FUN_0058bc94

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 33件 [`00589500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589500.md) [`00b42648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b42/00b42648.md) [`00b42c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b42/00b42c74.md) [`00b42d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b42/00b42d78.md) [`00b43264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b43/00b43264.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 33件 [`0058b730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b730.md) [`00b45f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b45/00b45f84.md) [`00b465b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b46/00b465b0.md) [`00b466b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b46/00b466b4.md) [`00b46ba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b46/00b46ba0.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00589ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md#insn-00589ad8) · [`00589afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md#insn-00589afc)
- 新版 [`0058bd08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md#insn-0058bd08) · [`0058bd2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md#insn-0058bd2c)

~~~diff
- 00589ad8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00589ad8 ["INT_ADD", "register:40f0:8", ["const:589ad8:8", "const:4:8"]]
- 00589ad8 ["CALLIND", null, ["register:0:8"]]
+ 0058bd08 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058bd08 ["INT_ADD", "register:40f0:8", ["const:58bd08:8", "const:4:8"]]
+ 0058bd08 ["CALLIND", null, ["register:0:8"]]
- 00589ad8 bytes 00013fd6
+ 0058bd08 bytes 00013fd6
- 00589afc ["INT_ADD", "register:40f0:8", ["const:589afc:8", "const:4:8"]]
- 00589afc ["CALL", null, ["callee:00c5cb30:8"]]
+ 0058bd2c ["INT_ADD", "register:40f0:8", ["const:58bd2c:8", "const:4:8"]]
+ 0058bd2c ["CALL", null, ["callee:00c5cb30:8"]]
- 00589afc bytes c53d1b94
+ 0058bd2c bytes 81431b94
~~~


<a id="compare-644e4d5357c3d508d90034827b6a8395"></a>

### [`00589bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bd0.md) → [`0058be00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058be00.md) FUN_0058be00

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0058d4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d4e0.md) · 呼出先 1件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md)
- 新版 呼出元 1件 [`0058f710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f710.md) · 呼出先 1件 [`0058b46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b46c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00589be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bd0.md#insn-00589be8)
- 新版 [`0058be18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058be00.md#insn-0058be18)

~~~diff
- 00589be8 ["INT_ADD", "register:40f0:8", ["const:589be8:8", "const:4:8"]]
- 00589be8 ["CALL", null, ["callee:0058b46c:8"]]
+ 0058be18 ["INT_ADD", "register:40f0:8", ["const:58be18:8", "const:4:8"]]
+ 0058be18 ["CALL", null, ["callee:0058b46c:8"]]
- 00589be8 bytes 95fdff97
+ 0058be18 bytes 95fdff97
~~~


<a id="compare-a45d9f7ef4240309745ec0631c81a289"></a>

### [`00589bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bfc.md) → [`0058be2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058be2c.md) FUN_0058be2c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00589c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bfc.md#insn-00589c18)
- 新版 [`0058be48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058be2c.md#insn-0058be48)

~~~diff
- 00589c18 ["INT_ADD", "register:40f0:8", ["const:589c18:8", "const:4:8"]]
- 00589c18 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0058be48 ["INT_ADD", "register:40f0:8", ["const:58be48:8", "const:4:8"]]
+ 0058be48 ["CALL", null, ["callee:00c5cb00:8"]]
- 00589c18 bytes 723d1b94
+ 0058be48 bytes 2e431b94
~~~


<a id="compare-e763243e5885d0e50741c97932bd3386"></a>

### [`00589cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589cc4.md) → [`0058bef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bef4.md) FUN_0058bef4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 33件 [`0043b798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b798.md) [`0043b92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b92c.md) [`0043ba44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043ba44.md) [`00497a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md) [`00573ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00573/00573ed0.md) · 呼出先 6件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 33件 [`0043d9c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d9c8.md) [`0043db5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043db5c.md) [`0043dc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dc74.md) [`00499c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499c44.md) [`00576100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576100.md) · 呼出先 6件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00589d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589cc4.md#insn-00589d08) · [`00589d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589cc4.md#insn-00589d24) · [`00589d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589cc4.md#insn-00589d2c)
- 新版 [`0058bf38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bef4.md#insn-0058bf38) · [`0058bf54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bef4.md#insn-0058bf54) · [`0058bf5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bef4.md#insn-0058bf5c)

~~~diff
- 00589d08 ["COPY", "register:0:8", ["register:4040:8"]]
- 00589d08 ["INT_ADD", "register:40f0:8", ["const:589d08:8", "const:4:8"]]
- 00589d08 ["CALLIND", null, ["register:0:8"]]
+ 0058bf38 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058bf38 ["INT_ADD", "register:40f0:8", ["const:58bf38:8", "const:4:8"]]
+ 0058bf38 ["CALLIND", null, ["register:0:8"]]
- 00589d08 bytes 00013fd6
+ 0058bf38 bytes 00013fd6
- 00589d24 ["COPY", "register:0:8", ["register:4040:8"]]
- 00589d24 ["INT_ADD", "register:40f0:8", ["const:589d24:8", "const:4:8"]]
- 00589d24 ["CALLIND", null, ["register:0:8"]]
+ 0058bf54 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058bf54 ["INT_ADD", "register:40f0:8", ["const:58bf54:8", "const:4:8"]]
+ 0058bf54 ["CALLIND", null, ["register:0:8"]]
- 00589d24 bytes 00013fd6
+ 0058bf54 bytes 00013fd6
- 00589d2c ["INT_ADD", "register:40f0:8", ["const:589d2c:8", "const:4:8"]]
- 00589d2c ["CALL", null, ["callee:00c5cc30:8"]]
+ 0058bf5c ["INT_ADD", "register:40f0:8", ["const:58bf5c:8", "const:4:8"]]
+ 0058bf5c ["CALL", null, ["callee:00c5cc30:8"]]
- 00589d2c bytes 793d1b94
+ 0058bf5c bytes 35431b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bbab23a517670bad3d4423f8eb4627ec"></a>

### [`0058a3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a3b8.md) → [`0058c5e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c5e8.md) FUN_0058c5e8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0058a278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a278.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0058c4a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c4a8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058a3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a3b8.md#insn-0058a3c8)
- 新版 [`0058c5f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c5e8.md#insn-0058c5f8)

~~~diff
- 0058a3c8 ["INT_ADD", "register:40f0:8", ["const:58a3c8:8", "const:4:8"]]
- 0058a3c8 ["CALL", null, ["callee:0058c4a8:8"]]
+ 0058c5f8 ["INT_ADD", "register:40f0:8", ["const:58c5f8:8", "const:4:8"]]
+ 0058c5f8 ["CALL", null, ["callee:0058c4a8:8"]]
- 0058a3c8 bytes acffff97
+ 0058c5f8 bytes acffff97
~~~


<a id="compare-e6166d0cba2dcde11f8114fa9523bc03"></a>

### [`0058aa14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa14.md) → [`0058cc44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cc44.md) FUN_0058cc44

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`005727d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/005727d0.md) [`0057922c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/0057922c.md) [`0057b4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b4d4.md) [`00583c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md) [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) · 呼出先 0件 
- 新版 呼出元 5件 [`00574a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574a00.md) [`0057b45c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057b/0057b45c.md) [`0057d704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057d/0057d704.md) [`00585e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585e4c.md) [`0058674c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/0058674c.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058aa4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa14.md#insn-0058aa4c) · [`0058aa6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa14.md#insn-0058aa6c)
- 新版 [`0058cc7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cc44.md#insn-0058cc7c) · [`0058cc9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cc44.md#insn-0058cc9c)

~~~diff
- 0058aa4c ["COPY", "register:0:8", ["register:4040:8"]]
- 0058aa4c ["INT_ADD", "register:40f0:8", ["const:58aa4c:8", "const:4:8"]]
- 0058aa4c ["CALLIND", null, ["register:0:8"]]
+ 0058cc7c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058cc7c ["INT_ADD", "register:40f0:8", ["const:58cc7c:8", "const:4:8"]]
+ 0058cc7c ["CALLIND", null, ["register:0:8"]]
- 0058aa4c bytes 00013fd6
+ 0058cc7c bytes 00013fd6
- 0058aa6c ["COPY", "register:0:8", ["register:4040:8"]]
- 0058aa6c ["INT_ADD", "register:40f0:8", ["const:58aa6c:8", "const:4:8"]]
- 0058aa6c ["CALLIND", null, ["register:0:8"]]
+ 0058cc9c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058cc9c ["INT_ADD", "register:40f0:8", ["const:58cc9c:8", "const:4:8"]]
+ 0058cc9c ["CALLIND", null, ["register:0:8"]]
- 0058aa6c bytes 00013fd6
+ 0058cc9c bytes 00013fd6
~~~


<a id="compare-32d6c7572039d8c1a4b37876a0bca662"></a>

### [`0058aa90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa90.md) → [`0058ccc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ccc0.md) FUN_0058ccc0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00572fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md) [`005741f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005741f0.md) [`00574450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574450.md) · 呼出先 1件 [`00589cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589cc4.md)
- 新版 呼出元 3件 [`00575208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00575/00575208.md) [`00576420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576420.md) [`00576680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576680.md) · 呼出先 1件 [`0058bef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bef4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058aab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa90.md#insn-0058aab8) · [`0058aacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa90.md#insn-0058aacc) · [`0058aae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa90.md#insn-0058aae4)
- 新版 [`0058cce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ccc0.md#insn-0058cce8) · [`0058ccfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ccc0.md#insn-0058ccfc) · [`0058cd14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ccc0.md#insn-0058cd14)

~~~diff
- 0058aab8 ["COPY", "register:0:8", ["register:4048:8"]]
- 0058aab8 ["INT_ADD", "register:40f0:8", ["const:58aab8:8", "const:4:8"]]
- 0058aab8 ["CALLIND", null, ["register:0:8"]]
+ 0058cce8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0058cce8 ["INT_ADD", "register:40f0:8", ["const:58cce8:8", "const:4:8"]]
+ 0058cce8 ["CALLIND", null, ["register:0:8"]]
- 0058aab8 bytes 20013fd6
+ 0058cce8 bytes 20013fd6
- 0058aacc ["COPY", "register:0:8", ["register:4040:8"]]
- 0058aacc ["INT_ADD", "register:40f0:8", ["const:58aacc:8", "const:4:8"]]
- 0058aacc ["CALLIND", null, ["register:0:8"]]
+ 0058ccfc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058ccfc ["INT_ADD", "register:40f0:8", ["const:58ccfc:8", "const:4:8"]]
+ 0058ccfc ["CALLIND", null, ["register:0:8"]]
- 0058aacc bytes 00013fd6
+ 0058ccfc bytes 00013fd6
- 0058aae4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058aae4 ["INT_ADD", "register:40f0:8", ["const:58aae4:8", "const:4:8"]]
- 0058aae4 ["CALLIND", null, ["register:0:8"]]
+ 0058cd14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058cd14 ["INT_ADD", "register:40f0:8", ["const:58cd14:8", "const:4:8"]]
+ 0058cd14 ["CALLIND", null, ["register:0:8"]]
- 0058aae4 bytes 00013fd6
+ 0058cd14 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-60d0f3fbbd34f0793fe321514df74f7f"></a>

### [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md) → [`0058ceec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ceec.md) FUN_0058ceec

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 8件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) [`00589b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b64.md) [`0058a624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a624.md) [`0058ab94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab94.md) [`0058abe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058abe0.md) · 呼出先 2件 [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 8件 [`0058b46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b46c.md) [`0058bd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bd94.md) [`0058c854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c854.md) [`0058cdc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cdc4.md) [`0058ce10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ce10.md) · 呼出先 2件 [`0058ceec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ceec.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058acd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md#insn-0058acd8) · [`0058ace4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md#insn-0058ace4) · [`0058acf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md#insn-0058acf4)
- 新版 [`0058cf08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ceec.md#insn-0058cf08) · [`0058cf14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ceec.md#insn-0058cf14) · [`0058cf24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ceec.md#insn-0058cf24)

~~~diff
- 0058acd8 ["INT_ADD", "register:40f0:8", ["const:58acd8:8", "const:4:8"]]
- 0058acd8 ["CALL", null, ["local:b0:8"]]
+ 0058cf08 ["INT_ADD", "register:40f0:8", ["const:58cf08:8", "const:4:8"]]
+ 0058cf08 ["CALL", null, ["local:b0:8"]]
- 0058acd8 bytes f9ffff97
+ 0058cf08 bytes f9ffff97
- 0058ace4 ["INT_ADD", "register:40f0:8", ["const:58ace4:8", "const:4:8"]]
- 0058ace4 ["CALL", null, ["local:b0:8"]]
+ 0058cf14 ["INT_ADD", "register:40f0:8", ["const:58cf14:8", "const:4:8"]]
+ 0058cf14 ["CALL", null, ["local:b0:8"]]
- 0058ace4 bytes f6ffff97
+ 0058cf14 bytes f6ffff97
- 0058acf4 ["INT_ADD", "register:40f0:8", ["const:58acf4:8", "const:4:8"]]
- 0058acf4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0058cf24 ["INT_ADD", "register:40f0:8", ["const:58cf24:8", "const:4:8"]]
+ 0058cf24 ["CALL", null, ["callee:00c5cb00:8"]]
- 0058acf4 bytes 3b391b94
+ 0058cf24 bytes f73e1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b39053fd0b2dd336a5cb4a23f8874f6"></a>

### [`0058ad1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ad1c.md) → [`0058cf4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cf4c.md) FUN_0058cf4c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`0058ae44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ae44.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 2件 [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) [`0058d074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d074.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ad1c.md#insn-0058ad80) · [`0058adb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ad1c.md#insn-0058adb0) · [`0058ae14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ad1c.md#insn-0058ae14)
- 新版 [`0058cfb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cf4c.md#insn-0058cfb0) · [`0058cfe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cf4c.md#insn-0058cfe0) · [`0058d044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cf4c.md#insn-0058d044)

~~~diff
- 0058ad80 ["INT_ADD", "register:40f0:8", ["const:58ad80:8", "const:4:8"]]
- 0058ad80 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0058cfb0 ["INT_ADD", "register:40f0:8", ["const:58cfb0:8", "const:4:8"]]
+ 0058cfb0 ["CALL", null, ["callee:00c5cca0:8"]]
- 0058ad80 bytes 80391b94
+ 0058cfb0 bytes 3c3f1b94
- 0058adb0 ["INT_ADD", "register:40f0:8", ["const:58adb0:8", "const:4:8"]]
- 0058adb0 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0058cfe0 ["INT_ADD", "register:40f0:8", ["const:58cfe0:8", "const:4:8"]]
+ 0058cfe0 ["CALL", null, ["callee:00c5cca0:8"]]
- 0058adb0 bytes 74391b94
+ 0058cfe0 bytes 303f1b94
- 0058ae14 ["INT_ADD", "register:40f0:8", ["const:58ae14:8", "const:4:8"]]
- 0058ae14 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0058d044 ["INT_ADD", "register:40f0:8", ["const:58d044:8", "const:4:8"]]
+ 0058d044 ["CALL", null, ["callee:00c5cca0:8"]]
- 0058ae14 bytes 5b391b94
+ 0058d044 bytes 173f1b94
~~~


<a id="compare-a79b909ff0b1fd56c4f8964550c0c811"></a>

### [`0058ae44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ae44.md) → [`0058d074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d074.md) FUN_0058d074

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0058ad1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ad1c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) · 呼出先 3件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0058cf4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cf4c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058ae8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ae44.md#insn-0058ae8c) · [`0058ae9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ae44.md#insn-0058ae9c) · [`0058aebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ae44.md#insn-0058aebc)
- 新版 [`0058d0bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d074.md#insn-0058d0bc) · [`0058d0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d074.md#insn-0058d0cc) · [`0058d0ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d074.md#insn-0058d0ec)

~~~diff
- 0058ae8c ["INT_ADD", "register:40f0:8", ["const:58ae8c:8", "const:4:8"]]
- 0058ae8c ["CALL", null, ["callee:0058cf4c:8"]]
+ 0058d0bc ["INT_ADD", "register:40f0:8", ["const:58d0bc:8", "const:4:8"]]
+ 0058d0bc ["CALL", null, ["callee:0058cf4c:8"]]
- 0058ae8c bytes a4ffff97
+ 0058d0bc bytes a4ffff97
- 0058ae9c ["INT_ADD", "register:40f0:8", ["const:58ae9c:8", "const:4:8"]]
- 0058ae9c ["CALL", null, ["callee:0058cf4c:8"]]
+ 0058d0cc ["INT_ADD", "register:40f0:8", ["const:58d0cc:8", "const:4:8"]]
+ 0058d0cc ["CALL", null, ["callee:0058cf4c:8"]]
- 0058ae9c bytes a0ffff97
+ 0058d0cc bytes a0ffff97
- 0058aebc ["INT_ADD", "register:40f0:8", ["const:58aebc:8", "const:4:8"]]
- 0058aebc ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058d0ec ["INT_ADD", "register:40f0:8", ["const:58d0ec:8", "const:4:8"]]
+ 0058d0ec ["CALL", null, ["callee:00c5cae0:8"]]
- 0058aebc bytes c1381b94
+ 0058d0ec bytes 7d3e1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e914b589f9cd7f54110063eee2499d0f"></a>

### [`0058b040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b040.md) → [`0058d270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d270.md) FUN_0058d270

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b040.md#insn-0058b09c) · [`0058b0bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b040.md#insn-0058b0bc) · [`0058b0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b040.md#insn-0058b0d8)
- 新版 [`0058d2cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d270.md#insn-0058d2cc) · [`0058d2ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d270.md#insn-0058d2ec) · [`0058d308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d270.md#insn-0058d308)

~~~diff
- 0058b09c ["INT_ADD", "register:40f0:8", ["const:58b09c:8", "const:4:8"]]
- 0058b09c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058d2cc ["INT_ADD", "register:40f0:8", ["const:58d2cc:8", "const:4:8"]]
+ 0058d2cc ["CALL", null, ["callee:00c5cae0:8"]]
- 0058b09c bytes 49381b94
+ 0058d2cc bytes 053e1b94
- 0058b0bc ["INT_ADD", "register:40f0:8", ["const:58b0bc:8", "const:4:8"]]
- 0058b0bc ["CALL", null, ["callee:00c5cb90:8"]]
+ 0058d2ec ["INT_ADD", "register:40f0:8", ["const:58d2ec:8", "const:4:8"]]
+ 0058d2ec ["CALL", null, ["callee:00c5cb90:8"]]
- 0058b0bc bytes 6d381b94
+ 0058d2ec bytes 293e1b94
- 0058b0d8 ["INT_ADD", "register:40f0:8", ["const:58b0d8:8", "const:4:8"]]
- 0058b0d8 ["CALL", null, ["callee:0043dd04:8"]]
+ 0058d308 ["INT_ADD", "register:40f0:8", ["const:58d308:8", "const:4:8"]]
+ 0058d308 ["CALL", null, ["callee:0043dd04:8"]]
- 0058b0d8 bytes 7fc2fa97
+ 0058d308 bytes 7fc2fa97
~~~


<a id="compare-a2ab1f400e0858edbf6b1ae0d6f960a5"></a>

### [`0058b0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b0dc.md) → [`0058d30c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d30c.md) FUN_0058d30c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0058510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058510c.md) · 呼出先 2件 [`0058b984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b984.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0058733c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/0058733c.md) · 呼出先 2件 [`0058dbb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dbb4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b0dc.md#insn-0058b108) · [`0058b134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b0dc.md#insn-0058b134)
- 新版 [`0058d338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d30c.md#insn-0058d338) · [`0058d364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d30c.md#insn-0058d364)

~~~diff
- 0058b108 ["INT_ADD", "register:40f0:8", ["const:58b108:8", "const:4:8"]]
- 0058b108 ["CALL", null, ["callee:0058dbb4:8"]]
+ 0058d338 ["INT_ADD", "register:40f0:8", ["const:58d338:8", "const:4:8"]]
+ 0058d338 ["CALL", null, ["callee:0058dbb4:8"]]
- 0058b108 bytes 1f020094
+ 0058d338 bytes 1f020094
- 0058b134 ["INT_ADD", "register:40f0:8", ["const:58b134:8", "const:4:8"]]
- 0058b134 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0058d364 ["INT_ADD", "register:40f0:8", ["const:58d364:8", "const:4:8"]]
+ 0058d364 ["CALL", null, ["callee:00c5cb30:8"]]
- 0058b134 bytes 37381b94
+ 0058d364 bytes f33d1b94
~~~


<a id="compare-ae359336984a1ac11c5d7ad251d64f93"></a>

### [`0058b138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b138.md) → [`0058d368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d368.md) FUN_0058d368

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00597978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597978.md) [`0087e6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087e/0087e6ec.md) · 呼出先 5件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0058b984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b984.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00599ba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599ba8.md) [`00880ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00880/00880ed4.md) · 呼出先 5件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`0058dbb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dbb4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b138.md#insn-0058b188) · [`0058b21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b138.md#insn-0058b21c) · [`0058b234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b138.md#insn-0058b234)
- 新版 [`0058d3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d368.md#insn-0058d3b8) · [`0058d44c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d368.md#insn-0058d44c) · [`0058d464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d368.md#insn-0058d464)

~~~diff
- 0058b188 ["INT_ADD", "register:40f0:8", ["const:58b188:8", "const:4:8"]]
- 0058b188 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058d3b8 ["INT_ADD", "register:40f0:8", ["const:58d3b8:8", "const:4:8"]]
+ 0058d3b8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0058b188 bytes 0e381b94
+ 0058d3b8 bytes ca3d1b94
- 0058b21c ["INT_ADD", "register:40f0:8", ["const:58b21c:8", "const:4:8"]]
- 0058b21c ["CALL", null, ["callee:0058dbb4:8"]]
+ 0058d44c ["INT_ADD", "register:40f0:8", ["const:58d44c:8", "const:4:8"]]
+ 0058d44c ["CALL", null, ["callee:0058dbb4:8"]]
- 0058b21c bytes da010094
+ 0058d44c bytes da010094
- 0058b234 ["INT_ADD", "register:40f0:8", ["const:58b234:8", "const:4:8"]]
- 0058b234 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0058d464 ["INT_ADD", "register:40f0:8", ["const:58d464:8", "const:4:8"]]
+ 0058d464 ["CALL", null, ["callee:00c5cb00:8"]]
- 0058b234 bytes eb371b94
+ 0058d464 bytes a73d1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34879c0c2c5c56112f830fb6e6dabea8"></a>

### [`0058b2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b2ac.md) → [`0058d4dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d4dc.md) FUN_0058d4dc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0059797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059797c.md) · 呼出先 6件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0058b984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b984.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00599bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bac.md) · 呼出先 6件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`0058dbb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dbb4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b2ac.md#insn-0058b2f0) · [`0058b308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b2ac.md#insn-0058b308) · [`0058b31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b2ac.md#insn-0058b31c)
- 新版 [`0058d520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d4dc.md#insn-0058d520) · [`0058d538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d4dc.md#insn-0058d538) · [`0058d54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d4dc.md#insn-0058d54c)

~~~diff
- 0058b2f0 ["INT_ADD", "register:40f0:8", ["const:58b2f0:8", "const:4:8"]]
- 0058b2f0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058d520 ["INT_ADD", "register:40f0:8", ["const:58d520:8", "const:4:8"]]
+ 0058d520 ["CALL", null, ["callee:00c5cae0:8"]]
- 0058b2f0 bytes b4371b94
+ 0058d520 bytes 703d1b94
- 0058b308 ["INT_ADD", "register:40f0:8", ["const:58b308:8", "const:4:8"]]
- 0058b308 ["CALL", null, ["callee:00c5cc50:8"]]
+ 0058d538 ["INT_ADD", "register:40f0:8", ["const:58d538:8", "const:4:8"]]
+ 0058d538 ["CALL", null, ["callee:00c5cc50:8"]]
- 0058b308 bytes 0a381b94
+ 0058d538 bytes c63d1b94
- 0058b31c ["INT_ADD", "register:40f0:8", ["const:58b31c:8", "const:4:8"]]
- 0058b31c ["CALL", null, ["callee:0058dbb4:8"]]
+ 0058d54c ["INT_ADD", "register:40f0:8", ["const:58d54c:8", "const:4:8"]]
+ 0058d54c ["CALL", null, ["callee:0058dbb4:8"]]
- 0058b31c bytes 9a010094
+ 0058d54c bytes 9a010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-193b377799a3fd913072f4eeefa6eea3"></a>

### [`0058b3c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b3c4.md) → [`0058d5f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d5f4.md) FUN_0058d5f4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b3c4.md#insn-0058b420) · [`0058b440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b3c4.md#insn-0058b440) · [`0058b45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b3c4.md#insn-0058b45c)
- 新版 [`0058d650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d5f4.md#insn-0058d650) · [`0058d670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d5f4.md#insn-0058d670) · [`0058d68c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d5f4.md#insn-0058d68c)

~~~diff
- 0058b420 ["INT_ADD", "register:40f0:8", ["const:58b420:8", "const:4:8"]]
- 0058b420 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058d650 ["INT_ADD", "register:40f0:8", ["const:58d650:8", "const:4:8"]]
+ 0058d650 ["CALL", null, ["callee:00c5cae0:8"]]
- 0058b420 bytes 68371b94
+ 0058d650 bytes 243d1b94
- 0058b440 ["INT_ADD", "register:40f0:8", ["const:58b440:8", "const:4:8"]]
- 0058b440 ["CALL", null, ["callee:00c5cb90:8"]]
+ 0058d670 ["INT_ADD", "register:40f0:8", ["const:58d670:8", "const:4:8"]]
+ 0058d670 ["CALL", null, ["callee:00c5cb90:8"]]
- 0058b440 bytes 8c371b94
+ 0058d670 bytes 483d1b94
- 0058b45c ["INT_ADD", "register:40f0:8", ["const:58b45c:8", "const:4:8"]]
- 0058b45c ["CALL", null, ["callee:0043dd04:8"]]
+ 0058d68c ["INT_ADD", "register:40f0:8", ["const:58d68c:8", "const:4:8"]]
+ 0058d68c ["CALL", null, ["callee:0043dd04:8"]]
- 0058b45c bytes 9ec1fa97
+ 0058d68c bytes 9ec1fa97
~~~


<a id="compare-c6b4b0139e7e202ac6915867ee3efbae"></a>

### [`0058b4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b4a0.md) → [`0058d6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d6d0.md) FUN_0058d6d0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0058905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058905c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0058b28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b28c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b4a0.md#insn-0058b4cc) · [`0058b4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b4a0.md#insn-0058b4e4) · [`0058b4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b4a0.md#insn-0058b4fc)
- 新版 [`0058d6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d6d0.md#insn-0058d6fc) · [`0058d714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d6d0.md#insn-0058d714) · [`0058d72c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d6d0.md#insn-0058d72c)

~~~diff
- 0058b4cc ["COPY", "register:0:8", ["register:4048:8"]]
- 0058b4cc ["INT_ADD", "register:40f0:8", ["const:58b4cc:8", "const:4:8"]]
- 0058b4cc ["CALLIND", null, ["register:0:8"]]
+ 0058d6fc ["COPY", "register:0:8", ["register:4048:8"]]
+ 0058d6fc ["INT_ADD", "register:40f0:8", ["const:58d6fc:8", "const:4:8"]]
+ 0058d6fc ["CALLIND", null, ["register:0:8"]]
- 0058b4cc bytes 20013fd6
+ 0058d6fc bytes 20013fd6
- 0058b4e4 ["COPY", "register:0:8", ["register:4048:8"]]
- 0058b4e4 ["INT_ADD", "register:40f0:8", ["const:58b4e4:8", "const:4:8"]]
- 0058b4e4 ["CALLIND", null, ["register:0:8"]]
+ 0058d714 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0058d714 ["INT_ADD", "register:40f0:8", ["const:58d714:8", "const:4:8"]]
+ 0058d714 ["CALLIND", null, ["register:0:8"]]
- 0058b4e4 bytes 20013fd6
+ 0058d714 bytes 20013fd6
- 0058b4fc ["COPY", "register:0:8", ["register:4048:8"]]
- 0058b4fc ["INT_ADD", "register:40f0:8", ["const:58b4fc:8", "const:4:8"]]
- 0058b4fc ["CALLIND", null, ["register:0:8"]]
+ 0058d72c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0058d72c ["INT_ADD", "register:40f0:8", ["const:58d72c:8", "const:4:8"]]
+ 0058d72c ["CALLIND", null, ["register:0:8"]]
- 0058b4fc bytes 20013fd6
+ 0058d72c bytes 20013fd6
~~~


<a id="compare-cdc1c2e53088663bb5430387d03cd24e"></a>

### [`0058b540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b540.md) → [`0058d770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d770.md) FUN_0058d770

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00597980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597980.md) · 呼出先 3件 [`0058bb64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bb64.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00599bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bb0.md) · 呼出先 3件 [`0058dd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dd94.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b540.md#insn-0058b574) · [`0058b58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b540.md#insn-0058b58c) · [`0058b5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b540.md#insn-0058b5e0)
- 新版 [`0058d7a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d770.md#insn-0058d7a4) · [`0058d7bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d770.md#insn-0058d7bc) · [`0058d810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d770.md#insn-0058d810)

~~~diff
- 0058b574 ["INT_ADD", "register:40f0:8", ["const:58b574:8", "const:4:8"]]
- 0058b574 ["CALL", null, ["callee:0058dd94:8"]]
+ 0058d7a4 ["INT_ADD", "register:40f0:8", ["const:58d7a4:8", "const:4:8"]]
+ 0058d7a4 ["CALL", null, ["callee:0058dd94:8"]]
- 0058b574 bytes 7c010094
+ 0058d7a4 bytes 7c010094
- 0058b58c ["INT_ADD", "register:40f0:8", ["const:58b58c:8", "const:4:8"]]
- 0058b58c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0058d7bc ["INT_ADD", "register:40f0:8", ["const:58d7bc:8", "const:4:8"]]
+ 0058d7bc ["CALL", null, ["callee:00c5cb00:8"]]
- 0058b58c bytes 15371b94
+ 0058d7bc bytes d13c1b94
- 0058b5e0 ["INT_ADD", "register:40f0:8", ["const:58b5e0:8", "const:4:8"]]
- 0058b5e0 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0058d810 ["INT_ADD", "register:40f0:8", ["const:58d810:8", "const:4:8"]]
+ 0058d810 ["CALL", null, ["callee:00c5cb30:8"]]
- 0058b5e0 bytes 0c371b94
+ 0058d810 bytes c83c1b94
~~~


<a id="compare-5c2b3081c3cd9969db1c501c6bb54f40"></a>

### [`0058b5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b5e4.md) → [`0058d814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d814.md) FUN_0058d814

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00597984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597984.md) · 呼出先 5件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0058bb64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bb64.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00599bb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bb4.md) · 呼出先 5件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`0058dd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dd94.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b5e4.md#insn-0058b634) · [`0058b6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b5e4.md#insn-0058b6c8) · [`0058b6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b5e4.md#insn-0058b6e0)
- 新版 [`0058d864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d814.md#insn-0058d864) · [`0058d8f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d814.md#insn-0058d8f8) · [`0058d910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d814.md#insn-0058d910)

~~~diff
- 0058b634 ["INT_ADD", "register:40f0:8", ["const:58b634:8", "const:4:8"]]
- 0058b634 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058d864 ["INT_ADD", "register:40f0:8", ["const:58d864:8", "const:4:8"]]
+ 0058d864 ["CALL", null, ["callee:00c5cae0:8"]]
- 0058b634 bytes e3361b94
+ 0058d864 bytes 9f3c1b94
- 0058b6c8 ["INT_ADD", "register:40f0:8", ["const:58b6c8:8", "const:4:8"]]
- 0058b6c8 ["CALL", null, ["callee:0058dd94:8"]]
+ 0058d8f8 ["INT_ADD", "register:40f0:8", ["const:58d8f8:8", "const:4:8"]]
+ 0058d8f8 ["CALL", null, ["callee:0058dd94:8"]]
- 0058b6c8 bytes 27010094
+ 0058d8f8 bytes 27010094
- 0058b6e0 ["INT_ADD", "register:40f0:8", ["const:58b6e0:8", "const:4:8"]]
- 0058b6e0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0058d910 ["INT_ADD", "register:40f0:8", ["const:58d910:8", "const:4:8"]]
+ 0058d910 ["CALL", null, ["callee:00c5cb00:8"]]
- 0058b6e0 bytes c0361b94
+ 0058d910 bytes 7c3c1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-223fa19b4f88e5ae0dc52c0ab5f72bd5"></a>

### [`0058b758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b758.md) → [`0058d988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d988.md) FUN_0058d988

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00597988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597988.md) · 呼出先 6件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0058bb64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bb64.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00599bb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bb8.md) · 呼出先 6件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`0058dd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dd94.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b758.md#insn-0058b794) · [`0058b7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b758.md#insn-0058b7ac) · [`0058b7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b758.md#insn-0058b7c4)
- 新版 [`0058d9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d988.md#insn-0058d9c4) · [`0058d9dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d988.md#insn-0058d9dc) · [`0058d9f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d988.md#insn-0058d9f4)

~~~diff
- 0058b794 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058b794 ["INT_ADD", "register:40f0:8", ["const:58b794:8", "const:4:8"]]
- 0058b794 ["CALLIND", null, ["register:0:8"]]
+ 0058d9c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058d9c4 ["INT_ADD", "register:40f0:8", ["const:58d9c4:8", "const:4:8"]]
+ 0058d9c4 ["CALLIND", null, ["register:0:8"]]
- 0058b794 bytes 00013fd6
+ 0058d9c4 bytes 00013fd6
- 0058b7ac ["COPY", "register:0:8", ["register:4048:8"]]
- 0058b7ac ["INT_ADD", "register:40f0:8", ["const:58b7ac:8", "const:4:8"]]
- 0058b7ac ["CALLIND", null, ["register:0:8"]]
+ 0058d9dc ["COPY", "register:0:8", ["register:4048:8"]]
+ 0058d9dc ["INT_ADD", "register:40f0:8", ["const:58d9dc:8", "const:4:8"]]
+ 0058d9dc ["CALLIND", null, ["register:0:8"]]
- 0058b7ac bytes 20013fd6
+ 0058d9dc bytes 20013fd6
- 0058b7c4 ["COPY", "register:0:8", ["register:4048:8"]]
- 0058b7c4 ["INT_ADD", "register:40f0:8", ["const:58b7c4:8", "const:4:8"]]
- 0058b7c4 ["CALLIND", null, ["register:0:8"]]
+ 0058d9f4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0058d9f4 ["INT_ADD", "register:40f0:8", ["const:58d9f4:8", "const:4:8"]]
+ 0058d9f4 ["CALLIND", null, ["register:0:8"]]
- 0058b7c4 bytes 20013fd6
+ 0058d9f4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d6214fc8c3a81324f8bc2332d4ed551"></a>

### [`0058ba5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058ba5c.md) → [`0058dc8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dc8c.md) FUN_0058dc8c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0058b468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b468.md) · 呼出先 4件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`0058d698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d698.md) · 呼出先 4件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058baf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058ba5c.md#insn-0058baf0) · [`0058bb18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058ba5c.md#insn-0058bb18) · [`0058bb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058ba5c.md#insn-0058bb2c)
- 新版 [`0058dd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dc8c.md#insn-0058dd20) · [`0058dd48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dc8c.md#insn-0058dd48) · [`0058dd5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dc8c.md#insn-0058dd5c)

~~~diff
- 0058baf0 ["INT_ADD", "register:40f0:8", ["const:58baf0:8", "const:4:8"]]
- 0058baf0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058dd20 ["INT_ADD", "register:40f0:8", ["const:58dd20:8", "const:4:8"]]
+ 0058dd20 ["CALL", null, ["callee:00c5cae0:8"]]
- 0058baf0 bytes b4351b94
+ 0058dd20 bytes 703b1b94
- 0058bb18 ["INT_ADD", "register:40f0:8", ["const:58bb18:8", "const:4:8"]]
- 0058bb18 ["CALL", null, ["callee:00c5cc50:8"]]
+ 0058dd48 ["INT_ADD", "register:40f0:8", ["const:58dd48:8", "const:4:8"]]
+ 0058dd48 ["CALL", null, ["callee:00c5cc50:8"]]
- 0058bb18 bytes 06361b94
+ 0058dd48 bytes c23b1b94
- 0058bb2c ["INT_ADD", "register:40f0:8", ["const:58bb2c:8", "const:4:8"]]
- 0058bb2c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0058dd5c ["INT_ADD", "register:40f0:8", ["const:58dd5c:8", "const:4:8"]]
+ 0058dd5c ["CALL", null, ["callee:00c5cb00:8"]]
- 0058bb2c bytes ad351b94
+ 0058dd5c bytes 693b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d963c72cacf4da2f915226a9f937e279"></a>

### [`0058eeb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058eeb4.md) → [`005910e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005910e4.md) FUN_005910e4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) [`0058bde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bde0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058eedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058eeb4.md#insn-0058eedc) · [`0058eee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058eeb4.md#insn-0058eee4) · [`0058ef30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058eeb4.md#insn-0058ef30)
- 新版 [`0059110c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005910e4.md#insn-0059110c) · [`00591114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005910e4.md#insn-00591114) · [`00591160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005910e4.md#insn-00591160)

~~~diff
- 0058eedc ["INT_ADD", "register:40f0:8", ["const:58eedc:8", "const:4:8"]]
- 0058eedc ["CALL", null, ["callee:0058bde0:8"]]
+ 0059110c ["INT_ADD", "register:40f0:8", ["const:59110c:8", "const:4:8"]]
+ 0059110c ["CALL", null, ["callee:0058bde0:8"]]
- 0058eedc bytes 35ebff97
+ 0059110c bytes 35ebff97
- 0058eee4 ["INT_ADD", "register:40f0:8", ["const:58eee4:8", "const:4:8"]]
- 0058eee4 ["CALL", null, ["callee:0058b40c:8"]]
+ 00591114 ["INT_ADD", "register:40f0:8", ["const:591114:8", "const:4:8"]]
+ 00591114 ["CALL", null, ["callee:0058b40c:8"]]
- 0058eee4 bytes bee8ff97
+ 00591114 bytes bee8ff97
- 0058ef30 ["INT_ADD", "register:40f0:8", ["const:58ef30:8", "const:4:8"]]
- 0058ef30 ["CALL", null, ["callee:0058b8c0:8"]]
+ 00591160 ["INT_ADD", "register:40f0:8", ["const:591160:8", "const:4:8"]]
+ 00591160 ["CALL", null, ["callee:0058b8c0:8"]]
- 0058ef30 bytes d8e9ff97
+ 00591160 bytes d8e9ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-792abf14a17fec86d74d18d0e8db9600"></a>

### [`0058f0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f0a4.md) → [`005912d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005912d4.md) FUN_005912d4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00598230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598230.md) · 呼出先 8件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`0059a460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a460.md) · 呼出先 8件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058f0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f0a4.md#insn-0058f0c4) · [`0058f0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f0a4.md#insn-0058f0cc) · [`0058f110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f0a4.md#insn-0058f110)
- 新版 [`005912f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005912d4.md#insn-005912f4) · [`005912fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005912d4.md#insn-005912fc) · [`00591340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005912d4.md#insn-00591340)

~~~diff
- 0058f0c4 ["INT_ADD", "register:40f0:8", ["const:58f0c4:8", "const:4:8"]]
- 0058f0c4 ["CALL", null, ["callee:0058b40c:8"]]
+ 005912f4 ["INT_ADD", "register:40f0:8", ["const:5912f4:8", "const:4:8"]]
+ 005912f4 ["CALL", null, ["callee:0058b40c:8"]]
- 0058f0c4 bytes 46e8ff97
+ 005912f4 bytes 46e8ff97
- 0058f0cc ["INT_ADD", "register:40f0:8", ["const:58f0cc:8", "const:4:8"]]
- 0058f0cc ["CALL", null, ["callee:0058b6fc:8"]]
+ 005912fc ["INT_ADD", "register:40f0:8", ["const:5912fc:8", "const:4:8"]]
+ 005912fc ["CALL", null, ["callee:0058b6fc:8"]]
- 0058f0cc bytes 00e9ff97
+ 005912fc bytes 00e9ff97
- 0058f110 ["INT_ADD", "register:40f0:8", ["const:58f110:8", "const:4:8"]]
- 0058f110 ["CALL", null, ["callee:0058b8c0:8"]]
+ 00591340 ["INT_ADD", "register:40f0:8", ["const:591340:8", "const:4:8"]]
+ 00591340 ["CALL", null, ["callee:0058b8c0:8"]]
- 0058f110 bytes 60e9ff97
+ 00591340 bytes 60e9ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b5628656c6f26726922e0ba5e7f9fa90"></a>

### [`0058f680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f680.md) → [`005918b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005918b0.md) FUN_005918b0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0058c8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c8d4.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0058eb04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058eb04.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058f6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f680.md#insn-0058f6ec) · [`0058f748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f680.md#insn-0058f748) · [`0058f774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f680.md#insn-0058f774)
- 新版 [`0059191c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005918b0.md#insn-0059191c) · [`00591978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005918b0.md#insn-00591978) · [`005919a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005918b0.md#insn-005919a4)

~~~diff
- 0058f6ec ["INT_ADD", "register:40f0:8", ["const:58f6ec:8", "const:4:8"]]
- 0058f6ec ["CALL", null, ["callee:00c5cae0:8"]]
+ 0059191c ["INT_ADD", "register:40f0:8", ["const:59191c:8", "const:4:8"]]
+ 0059191c ["CALL", null, ["callee:00c5cae0:8"]]
- 0058f6ec bytes b5261b94
+ 0059191c bytes 712c1b94
- 0058f748 ["COPY", "register:0:8", ["register:4048:8"]]
- 0058f748 ["INT_ADD", "register:40f0:8", ["const:58f748:8", "const:4:8"]]
- 0058f748 ["CALLIND", null, ["register:0:8"]]
+ 00591978 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00591978 ["INT_ADD", "register:40f0:8", ["const:591978:8", "const:4:8"]]
+ 00591978 ["CALLIND", null, ["register:0:8"]]
- 0058f748 bytes 20013fd6
+ 00591978 bytes 20013fd6
- 0058f774 ["INT_ADD", "register:40f0:8", ["const:58f774:8", "const:4:8"]]
- 0058f774 ["CALL", null, ["callee:0043e144:8"]]
+ 005919a4 ["INT_ADD", "register:40f0:8", ["const:5919a4:8", "const:4:8"]]
+ 005919a4 ["CALL", null, ["callee:0043e144:8"]]
- 0058f774 bytes e8b1fa97
+ 005919a4 bytes e8b1fa97
~~~


<a id="compare-7d03fc1b27267dc09fed4bf400d20f9d"></a>

### [`0058f7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f7a4.md) → [`005919d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005919d4.md) FUN_005919d4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 7件 [`0058d020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d020.md) [`0058d2c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d2c8.md) [`005ad7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad7b8.md) [`00889794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889794.md) [`0089197c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00891/0089197c.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 7件 [`0058f250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f250.md) [`0058f4f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f4f8.md) [`005af9e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af9e8.md) [`0088bf7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bf7c.md) [`00894158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00894/00894158.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058f810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f7a4.md#insn-0058f810) · [`0058f820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f7a4.md#insn-0058f820) · [`0058f840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f7a4.md#insn-0058f840)
- 新版 [`00591a40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005919d4.md#insn-00591a40) · [`00591a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005919d4.md#insn-00591a50) · [`00591a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005919d4.md#insn-00591a70)

~~~diff
- 0058f810 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058f810 ["INT_ADD", "register:40f0:8", ["const:58f810:8", "const:4:8"]]
- 0058f810 ["CALLIND", null, ["register:0:8"]]
+ 00591a40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00591a40 ["INT_ADD", "register:40f0:8", ["const:591a40:8", "const:4:8"]]
+ 00591a40 ["CALLIND", null, ["register:0:8"]]
- 0058f810 bytes 00013fd6
+ 00591a40 bytes 00013fd6
- 0058f820 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058f820 ["INT_ADD", "register:40f0:8", ["const:58f820:8", "const:4:8"]]
- 0058f820 ["CALLIND", null, ["register:0:8"]]
+ 00591a50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00591a50 ["INT_ADD", "register:40f0:8", ["const:591a50:8", "const:4:8"]]
+ 00591a50 ["CALLIND", null, ["register:0:8"]]
- 0058f820 bytes 00013fd6
+ 00591a50 bytes 00013fd6
- 0058f840 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058f840 ["INT_ADD", "register:40f0:8", ["const:58f840:8", "const:4:8"]]
- 0058f840 ["CALLIND", null, ["register:0:8"]]
+ 00591a70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00591a70 ["INT_ADD", "register:40f0:8", ["const:591a70:8", "const:4:8"]]
+ 00591a70 ["CALLIND", null, ["register:0:8"]]
- 0058f840 bytes 00013fd6
+ 00591a70 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a7a150d62c5f2e837b9c2303ee76901"></a>

### [`0058f90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f90c.md) → [`00591b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591b3c.md) FUN_00591b3c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 9件 [`0058defc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058defc.md) [`00b53cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b53cc8.md) [`00b555fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b555fc.md) [`00bc6370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6370.md) [`00bc666c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc666c.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 9件 [`0059012c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/0059012c.md) [`00b57604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b57/00b57604.md) [`00b58f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58f38.md) [`00bc9cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9cac.md) [`00bc9fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9fa8.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058f980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f90c.md#insn-0058f980) · [`0058f9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f90c.md#insn-0058f9a4)
- 新版 [`00591bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591b3c.md#insn-00591bb0) · [`00591bd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591b3c.md#insn-00591bd4)

~~~diff
- 0058f980 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058f980 ["INT_ADD", "register:40f0:8", ["const:58f980:8", "const:4:8"]]
- 0058f980 ["CALLIND", null, ["register:0:8"]]
+ 00591bb0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00591bb0 ["INT_ADD", "register:40f0:8", ["const:591bb0:8", "const:4:8"]]
+ 00591bb0 ["CALLIND", null, ["register:0:8"]]
- 0058f980 bytes 00013fd6
+ 00591bb0 bytes 00013fd6
- 0058f9a4 ["INT_ADD", "register:40f0:8", ["const:58f9a4:8", "const:4:8"]]
- 0058f9a4 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00591bd4 ["INT_ADD", "register:40f0:8", ["const:591bd4:8", "const:4:8"]]
+ 00591bd4 ["CALL", null, ["callee:00c5cb30:8"]]
- 0058f9a4 bytes 1b261b94
+ 00591bd4 bytes d72b1b94
~~~


<a id="compare-3c543da7c0772c571523efaf4f255aaf"></a>

### [`0058fa98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fa98.md) → [`00591cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591cc8.md) FUN_00591cc8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00591088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591088.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`005932b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/005932b8.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058fab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fa98.md#insn-0058fab4) · [`0058fad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fa98.md#insn-0058fad4)
- 新版 [`00591ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591cc8.md#insn-00591ce4) · [`00591d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591cc8.md#insn-00591d04)

~~~diff
- 0058fab4 ["INT_ADD", "register:40f0:8", ["const:58fab4:8", "const:4:8"]]
- 0058fab4 ["CALL", null, ["callee:00c58950:8"]]
+ 00591ce4 ["INT_ADD", "register:40f0:8", ["const:591ce4:8", "const:4:8"]]
+ 00591ce4 ["CALL", null, ["callee:00c58950:8"]]
- 0058fab4 bytes 5b151b94
+ 00591ce4 bytes 1b1b1b94
- 0058fad4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058fad4 ["INT_ADD", "register:40f0:8", ["const:58fad4:8", "const:4:8"]]
- 0058fad4 ["CALLIND", null, ["register:0:8"]]
+ 00591d04 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00591d04 ["INT_ADD", "register:40f0:8", ["const:591d04:8", "const:4:8"]]
+ 00591d04 ["CALLIND", null, ["register:0:8"]]
- 0058fad4 bytes 00013fd6
+ 00591d04 bytes 00013fd6
~~~


<a id="compare-e74d6d9eaba0b536bc05e00e48130b6c"></a>

### [`00590658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590658.md) → [`00592888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592888.md) FUN_00592888

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0058fae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fae8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00591d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591d18.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00590688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590658.md#insn-00590688) · [`005906d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590658.md#insn-005906d4)
- 新版 [`005928b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592888.md#insn-005928b8) · [`00592904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592888.md#insn-00592904)

~~~diff
- 00590688 ["INT_ADD", "register:40f0:8", ["const:590688:8", "const:4:8"]]
- 00590688 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005928b8 ["INT_ADD", "register:40f0:8", ["const:5928b8:8", "const:4:8"]]
+ 005928b8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00590688 bytes d6221b94
+ 005928b8 bytes 92281b94
- 005906d4 ["INT_ADD", "register:40f0:8", ["const:5906d4:8", "const:4:8"]]
- 005906d4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00592904 ["INT_ADD", "register:40f0:8", ["const:592904:8", "const:4:8"]]
+ 00592904 ["CALL", null, ["callee:00c5cb00:8"]]
- 005906d4 bytes c3221b94
+ 00592904 bytes 7f281b94
~~~


<a id="compare-611ff06e954006776ae9d842b9d2e0e9"></a>

### [`00590728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590728.md) → [`00592958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592958.md) FUN_00592958

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0059010c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/0059010c.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00590be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590be8.md) [`00590d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590d70.md) [`00590efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590efc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0059233c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/0059233c.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00592e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592e18.md) [`00592fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592fa0.md) [`0059312c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/0059312c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005907c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590728.md#insn-005907c0) · [`00590804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590728.md#insn-00590804) · [`00590814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590728.md#insn-00590814)
- 新版 [`005929f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592958.md#insn-005929f0) · [`00592a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592958.md#insn-00592a34) · [`00592a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592958.md#insn-00592a44)

~~~diff
- 005907c0 ["INT_ADD", "register:40f0:8", ["const:5907c0:8", "const:4:8"]]
- 005907c0 ["CALL", null, ["callee:00c5cb90:8"]]
+ 005929f0 ["INT_ADD", "register:40f0:8", ["const:5929f0:8", "const:4:8"]]
+ 005929f0 ["CALL", null, ["callee:00c5cb90:8"]]
- 005907c0 bytes ac221b94
+ 005929f0 bytes 68281b94
- 00590804 ["INT_ADD", "register:40f0:8", ["const:590804:8", "const:4:8"]]
- 00590804 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00592a34 ["INT_ADD", "register:40f0:8", ["const:592a34:8", "const:4:8"]]
+ 00592a34 ["CALL", null, ["callee:00c5cae0:8"]]
- 00590804 bytes 6f221b94
+ 00592a34 bytes 2b281b94
- 00590814 ["INT_ADD", "register:40f0:8", ["const:590814:8", "const:4:8"]]
- 00590814 ["CALL", null, ["callee:00592e18:8"]]
+ 00592a44 ["INT_ADD", "register:40f0:8", ["const:592a44:8", "const:4:8"]]
+ 00592a44 ["CALL", null, ["callee:00592e18:8"]]
- 00590814 bytes f5000094
+ 00592a44 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b78f403a0deaf5ef2dc905650fcd908e"></a>

### [`00590be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590be8.md) → [`00592e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592e18.md) FUN_00592e18

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00590728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590728.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00592958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592958.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00590c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590be8.md#insn-00590c50) · [`00590c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590be8.md#insn-00590c88) · [`00590d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590be8.md#insn-00590d38)
- 新版 [`00592e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592e18.md#insn-00592e80) · [`00592eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592e18.md#insn-00592eb8) · [`00592f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592e18.md#insn-00592f68)

~~~diff
- 00590c50 ["INT_ADD", "register:40f0:8", ["const:590c50:8", "const:4:8"]]
- 00590c50 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00592e80 ["INT_ADD", "register:40f0:8", ["const:592e80:8", "const:4:8"]]
+ 00592e80 ["CALL", null, ["callee:00c5cb90:8"]]
- 00590c50 bytes 88211b94
+ 00592e80 bytes 44271b94
- 00590c88 ["INT_ADD", "register:40f0:8", ["const:590c88:8", "const:4:8"]]
- 00590c88 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00592eb8 ["INT_ADD", "register:40f0:8", ["const:592eb8:8", "const:4:8"]]
+ 00592eb8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00590c88 bytes 4e211b94
+ 00592eb8 bytes 0a271b94
- 00590d38 ["INT_ADD", "register:40f0:8", ["const:590d38:8", "const:4:8"]]
- 00590d38 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00592f68 ["INT_ADD", "register:40f0:8", ["const:592f68:8", "const:4:8"]]
+ 00592f68 ["CALL", null, ["callee:00c5cb00:8"]]
- 00590d38 bytes 2a211b94
+ 00592f68 bytes e6261b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d2c8b58e4ad229da9b8c36feb1edef5"></a>

### [`00590d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590d70.md) → [`00592fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592fa0.md) FUN_00592fa0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00590728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590728.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00592958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592958.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00590de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590d70.md#insn-00590de0) · [`00590e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590d70.md#insn-00590e18) · [`00590ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590d70.md#insn-00590ec8)
- 新版 [`00593010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592fa0.md#insn-00593010) · [`00593048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592fa0.md#insn-00593048) · [`005930f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592fa0.md#insn-005930f8)

~~~diff
- 00590de0 ["INT_ADD", "register:40f0:8", ["const:590de0:8", "const:4:8"]]
- 00590de0 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00593010 ["INT_ADD", "register:40f0:8", ["const:593010:8", "const:4:8"]]
+ 00593010 ["CALL", null, ["callee:00c5cb90:8"]]
- 00590de0 bytes 24211b94
+ 00593010 bytes e0261b94
- 00590e18 ["INT_ADD", "register:40f0:8", ["const:590e18:8", "const:4:8"]]
- 00590e18 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00593048 ["INT_ADD", "register:40f0:8", ["const:593048:8", "const:4:8"]]
+ 00593048 ["CALL", null, ["callee:00c5cae0:8"]]
- 00590e18 bytes ea201b94
+ 00593048 bytes a6261b94
- 00590ec8 ["INT_ADD", "register:40f0:8", ["const:590ec8:8", "const:4:8"]]
- 00590ec8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005930f8 ["INT_ADD", "register:40f0:8", ["const:5930f8:8", "const:4:8"]]
+ 005930f8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00590ec8 bytes c6201b94
+ 005930f8 bytes 82261b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-646043fa955650fe3bfd2dc270257cba"></a>

### [`00590efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590efc.md) → [`0059312c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/0059312c.md) FUN_0059312c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00590728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590728.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00592958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592958.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00590f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590efc.md#insn-00590f6c) · [`00590fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590efc.md#insn-00590fa4) · [`00591054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590efc.md#insn-00591054)
- 新版 [`0059319c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/0059312c.md#insn-0059319c) · [`005931d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/0059312c.md#insn-005931d4) · [`00593284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/0059312c.md#insn-00593284)

~~~diff
- 00590f6c ["INT_ADD", "register:40f0:8", ["const:590f6c:8", "const:4:8"]]
- 00590f6c ["CALL", null, ["callee:00c5cb90:8"]]
+ 0059319c ["INT_ADD", "register:40f0:8", ["const:59319c:8", "const:4:8"]]
+ 0059319c ["CALL", null, ["callee:00c5cb90:8"]]
- 00590f6c bytes c1201b94
+ 0059319c bytes 7d261b94
- 00590fa4 ["INT_ADD", "register:40f0:8", ["const:590fa4:8", "const:4:8"]]
- 00590fa4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005931d4 ["INT_ADD", "register:40f0:8", ["const:5931d4:8", "const:4:8"]]
+ 005931d4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00590fa4 bytes 87201b94
+ 005931d4 bytes 43261b94
- 00591054 ["INT_ADD", "register:40f0:8", ["const:591054:8", "const:4:8"]]
- 00591054 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00593284 ["INT_ADD", "register:40f0:8", ["const:593284:8", "const:4:8"]]
+ 00593284 ["CALL", null, ["callee:00c5cb00:8"]]
- 00591054 bytes 63201b94
+ 00593284 bytes 1f261b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ab78ec5688a930032915349ad26451f"></a>

### [`0059157c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/0059157c.md) → [`005937ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/005937ac.md) FUN_005937ac

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00591598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/0059157c.md#insn-00591598) · [`005915b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/0059157c.md#insn-005915b8)
- 新版 [`005937c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/005937ac.md#insn-005937c8) · [`005937e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/005937ac.md#insn-005937e8)

~~~diff
- 00591598 ["INT_ADD", "register:40f0:8", ["const:591598:8", "const:4:8"]]
- 00591598 ["CALL", null, ["callee:00c58950:8"]]
+ 005937c8 ["INT_ADD", "register:40f0:8", ["const:5937c8:8", "const:4:8"]]
+ 005937c8 ["CALL", null, ["callee:00c58950:8"]]
- 00591598 bytes a20e1b94
+ 005937c8 bytes 62141b94
- 005915b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005915b8 ["INT_ADD", "register:40f0:8", ["const:5915b8:8", "const:4:8"]]
- 005915b8 ["CALLIND", null, ["register:0:8"]]
+ 005937e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005937e8 ["INT_ADD", "register:40f0:8", ["const:5937e8:8", "const:4:8"]]
+ 005937e8 ["CALLIND", null, ["register:0:8"]]
- 005915b8 bytes 00013fd6
+ 005937e8 bytes 00013fd6
~~~


<a id="compare-9ebe565926ecdf00702257c711698e6d"></a>

### [`005915cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/005915cc.md) → [`005937fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/005937fc.md) FUN_005937fc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00591128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591128.md) · 呼出先 2件 [`00594014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594014.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00593358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593358.md) · 呼出先 2件 [`00596244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596244.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005915f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/005915cc.md#insn-005915f8) · [`00591624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/005915cc.md#insn-00591624)
- 新版 [`00593828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/005937fc.md#insn-00593828) · [`00593854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/005937fc.md#insn-00593854)

~~~diff
- 005915f8 ["INT_ADD", "register:40f0:8", ["const:5915f8:8", "const:4:8"]]
- 005915f8 ["CALL", null, ["callee:00596244:8"]]
+ 00593828 ["INT_ADD", "register:40f0:8", ["const:593828:8", "const:4:8"]]
+ 00593828 ["CALL", null, ["callee:00596244:8"]]
- 005915f8 bytes 870a0094
+ 00593828 bytes 870a0094
- 00591624 ["INT_ADD", "register:40f0:8", ["const:591624:8", "const:4:8"]]
- 00591624 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00593854 ["INT_ADD", "register:40f0:8", ["const:593854:8", "const:4:8"]]
+ 00593854 ["CALL", null, ["callee:00c5cb30:8"]]
- 00591624 bytes fb1e1b94
+ 00593854 bytes b7241b94
~~~


<a id="compare-99e2e75a316ab7c6df56d2656a0b869e"></a>

### [`00591a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591a3c.md) → [`00593c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593c6c.md) FUN_00593c6c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00592edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592edc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0059510c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/0059510c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00591a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591a3c.md#insn-00591a64) · [`00591a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591a3c.md#insn-00591a90)
- 新版 [`00593c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593c6c.md#insn-00593c94) · [`00593cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593c6c.md#insn-00593cc0)

~~~diff
- 00591a64 ["INT_ADD", "register:40f0:8", ["const:591a64:8", "const:4:8"]]
- 00591a64 ["CALL", null, ["callee:0059510c:8"]]
+ 00593c94 ["INT_ADD", "register:40f0:8", ["const:593c94:8", "const:4:8"]]
+ 00593c94 ["CALL", null, ["callee:0059510c:8"]]
- 00591a64 bytes 1e050094
+ 00593c94 bytes 1e050094
- 00591a90 ["INT_ADD", "register:40f0:8", ["const:591a90:8", "const:4:8"]]
- 00591a90 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00593cc0 ["INT_ADD", "register:40f0:8", ["const:593cc0:8", "const:4:8"]]
+ 00593cc0 ["CALL", null, ["callee:00c5cb30:8"]]
- 00591a90 bytes e01d1b94
+ 00593cc0 bytes 9c231b94
~~~


<a id="compare-8f34aa2da7d8e5f39e227ddd2f9255cf"></a>

### [`00591b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591b40.md) → [`00593d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593d70.md) FUN_00593d70

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6e0.md) [`00c5b740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b740.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f000.md) [`00c5f060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f060.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00591b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591b40.md#insn-00591b54)
- 新版 [`00593d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593d70.md#insn-00593d84)

~~~diff
- 00591b54 ["INT_ADD", "register:40f0:8", ["const:591b54:8", "const:4:8"]]
- 00591b54 ["CALL", null, ["callee:00c5f000:8"]]
+ 00593d84 ["INT_ADD", "register:40f0:8", ["const:593d84:8", "const:4:8"]]
+ 00593d84 ["CALL", null, ["callee:00c5f000:8"]]
- 00591b54 bytes e3261b94
+ 00593d84 bytes 9f2c1b94
~~~


<a id="compare-b03f917898f8fba34a01bdda7aef5d6a"></a>

### [`00591b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591b7c.md) → [`00593dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593dac.md) FUN_00593dac

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5b6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6e0.md) [`00c5b750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b750.md) [`00c5b780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b780.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5f000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f000.md) [`00c5f070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f070.md) [`00c5f0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f0a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00591b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591b7c.md#insn-00591b94)
- 新版 [`00593dc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593dac.md#insn-00593dc4)

~~~diff
- 00591b94 ["INT_ADD", "register:40f0:8", ["const:591b94:8", "const:4:8"]]
- 00591b94 ["CALL", null, ["callee:00c5f000:8"]]
+ 00593dc4 ["INT_ADD", "register:40f0:8", ["const:593dc4:8", "const:4:8"]]
+ 00593dc4 ["CALL", null, ["callee:00c5f000:8"]]
- 00591b94 bytes d3261b94
+ 00593dc4 bytes 8f2c1b94
~~~


<a id="compare-dd5990f1f38ffa27132e05bdb009f714"></a>

### [`00591c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591c90.md) → [`00593ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593ec0.md) FUN_00593ec0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c59200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59200.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6e0.md) [`00c5b790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b790.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb20.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f000.md) [`00c5f0b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f0b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00591cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591c90.md#insn-00591cc8) · [`00591cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591c90.md#insn-00591cd4) · [`00591cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591c90.md#insn-00591cf0)
- 新版 [`00593ef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593ec0.md#insn-00593ef8) · [`00593f04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593ec0.md#insn-00593f04) · [`00593f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593ec0.md#insn-00593f20)

~~~diff
- 00591cc8 ["INT_ADD", "register:40f0:8", ["const:591cc8:8", "const:4:8"]]
- 00591cc8 ["CALL", null, ["callee:00c5f000:8"]]
+ 00593ef8 ["INT_ADD", "register:40f0:8", ["const:593ef8:8", "const:4:8"]]
+ 00593ef8 ["CALL", null, ["callee:00c5f000:8"]]
- 00591cc8 bytes 86261b94
+ 00593ef8 bytes 422c1b94
- 00591cd4 ["INT_ADD", "register:40f0:8", ["const:591cd4:8", "const:4:8"]]
- 00591cd4 ["CALL", null, ["callee:00c5cb20:8"]]
+ 00593f04 ["INT_ADD", "register:40f0:8", ["const:593f04:8", "const:4:8"]]
+ 00593f04 ["CALL", null, ["callee:00c5cb20:8"]]
- 00591cd4 bytes 4b1d1b94
+ 00593f04 bytes 07231b94
- 00591cf0 ["INT_ADD", "register:40f0:8", ["const:591cf0:8", "const:4:8"]]
- 00591cf0 ["CALL", null, ["callee:00c5f0b0:8"]]
+ 00593f20 ["INT_ADD", "register:40f0:8", ["const:593f20:8", "const:4:8"]]
+ 00593f20 ["CALL", null, ["callee:00c5f0b0:8"]]
- 00591cf0 bytes a8261b94
+ 00593f20 bytes 642c1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b54c9ebfabd18f7e835dd60afe0cbd9"></a>

### [`00591e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591e2c.md) → [`0059405c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/0059405c.md) FUN_0059405c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5b6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6e0.md) [`00c5b7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7b0.md) [`00c5b7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5f000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f000.md) [`00c5f0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f0d0.md) [`00c5f0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f0e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00591e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591e2c.md#insn-00591e44) · [`00591e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591e2c.md#insn-00591e54)
- 新版 [`00594074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/0059405c.md#insn-00594074) · [`00594084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/0059405c.md#insn-00594084)

~~~diff
- 00591e44 ["INT_ADD", "register:40f0:8", ["const:591e44:8", "const:4:8"]]
- 00591e44 ["CALL", null, ["callee:00c5f000:8"]]
+ 00594074 ["INT_ADD", "register:40f0:8", ["const:594074:8", "const:4:8"]]
+ 00594074 ["CALL", null, ["callee:00c5f000:8"]]
- 00591e44 bytes 27261b94
+ 00594074 bytes e32b1b94
- 00591e54 ["INT_ADD", "register:40f0:8", ["const:591e54:8", "const:4:8"]]
- 00591e54 ["CALL", null, ["callee:00c5f0d0:8"]]
+ 00594084 ["INT_ADD", "register:40f0:8", ["const:594084:8", "const:4:8"]]
+ 00594084 ["CALL", null, ["callee:00c5f0d0:8"]]
- 00591e54 bytes 57261b94
+ 00594084 bytes 132c1b94
~~~


<a id="compare-a1d1c6d4f8542854c49c77ffc8e30943"></a>

### [`00591e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591e8c.md) → [`005940bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/005940bc.md) FUN_005940bc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7e0.md) [`00c5b7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f100.md) [`00c5f110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f110.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00591e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591e8c.md#insn-00591e94)
- 新版 [`005940c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/005940bc.md#insn-005940c4)

~~~diff
- 00591e94 ["INT_ADD", "register:40f0:8", ["const:591e94:8", "const:4:8"]]
- 00591e94 ["CALL", null, ["callee:00c5f100:8"]]
+ 005940c4 ["INT_ADD", "register:40f0:8", ["const:5940c4:8", "const:4:8"]]
+ 005940c4 ["CALL", null, ["callee:00c5f100:8"]]
- 00591e94 bytes 53261b94
+ 005940c4 bytes 0f2c1b94
~~~


<a id="compare-3132f4b8dc8650dd992f761944599798"></a>

### [`00591ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591ea4.md) → [`005940d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/005940d4.md) FUN_005940d4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`0058ff34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058ff34.md) [`00c5b6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6a0.md) [`00c5b800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b800.md) [`00c5b810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b810.md) [`00c5b820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b820.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00592164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592164.md) [`00c5efc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5efc0.md) [`00c5f120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f120.md) [`00c5f130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f130.md) [`00c5f140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00591ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591ea4.md#insn-00591ecc) · [`00591ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591ea4.md#insn-00591ed0) · [`00591eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591ea4.md#insn-00591eec)
- 新版 [`005940fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/005940d4.md#insn-005940fc) · [`00594100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/005940d4.md#insn-00594100) · [`0059411c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/005940d4.md#insn-0059411c)

~~~diff
- 00591ecc ["INT_ADD", "register:40f0:8", ["const:591ecc:8", "const:4:8"]]
- 00591ecc ["CALL", null, ["callee:00c5efc0:8"]]
+ 005940fc ["INT_ADD", "register:40f0:8", ["const:5940fc:8", "const:4:8"]]
+ 005940fc ["CALL", null, ["callee:00c5efc0:8"]]
- 00591ecc bytes f5251b94
+ 005940fc bytes b12b1b94
- 00591ed0 ["INT_ADD", "register:40f0:8", ["const:591ed0:8", "const:4:8"]]
- 00591ed0 ["CALL", null, ["callee:00592164:8"]]
+ 00594100 ["INT_ADD", "register:40f0:8", ["const:594100:8", "const:4:8"]]
+ 00594100 ["CALL", null, ["callee:00592164:8"]]
- 00591ed0 bytes 19f8ff97
+ 00594100 bytes 19f8ff97
- 00591eec ["INT_ADD", "register:40f0:8", ["const:591eec:8", "const:4:8"]]
- 00591eec ["CALL", null, ["callee:00c5f120:8"]]
+ 0059411c ["INT_ADD", "register:40f0:8", ["const:59411c:8", "const:4:8"]]
+ 0059411c ["CALL", null, ["callee:00c5f120:8"]]
- 00591eec bytes 45261b94
+ 0059411c bytes 012c1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95858cb0abd780650f7565c7de590190"></a>

### [`005924b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005924b8.md) → [`005946e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/005946e8.md) FUN_005946e8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00592430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592430.md) · 呼出先 9件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59200.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00594660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594660.md) · 呼出先 9件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb20.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005924b8.md#insn-00592500) · [`0059250c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005924b8.md#insn-0059250c) · [`0059251c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005924b8.md#insn-0059251c)
- 新版 [`00594730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/005946e8.md#insn-00594730) · [`0059473c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/005946e8.md#insn-0059473c) · [`0059474c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/005946e8.md#insn-0059474c)

~~~diff
- 00592500 ["INT_ADD", "register:40f0:8", ["const:592500:8", "const:4:8"]]
- 00592500 ["CALL", null, ["callee:00c5cb20:8"]]
+ 00594730 ["INT_ADD", "register:40f0:8", ["const:594730:8", "const:4:8"]]
+ 00594730 ["CALL", null, ["callee:00c5cb20:8"]]
- 00592500 bytes 401b1b94
+ 00594730 bytes fc201b94
- 0059250c ["INT_ADD", "register:40f0:8", ["const:59250c:8", "const:4:8"]]
- 0059250c ["CALL", null, ["callee:00c5f170:8"]]
+ 0059473c ["INT_ADD", "register:40f0:8", ["const:59473c:8", "const:4:8"]]
+ 0059473c ["CALL", null, ["callee:00c5f170:8"]]
- 0059250c bytes d1241b94
+ 0059473c bytes 8d2a1b94
- 0059251c ["COPY", "register:0:8", ["register:4040:8"]]
- 0059251c ["INT_ADD", "register:40f0:8", ["const:59251c:8", "const:4:8"]]
- 0059251c ["CALLIND", null, ["register:0:8"]]
+ 0059474c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059474c ["INT_ADD", "register:40f0:8", ["const:59474c:8", "const:4:8"]]
+ 0059474c ["CALLIND", null, ["register:0:8"]]
- 0059251c bytes 00013fd6
+ 0059474c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-49bfc1cc7f9edbd69503596bffacf248"></a>

### [`005928e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005928e8.md) → [`00594b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594b18.md) FUN_00594b18

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`00591128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591128.md) [`00591af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591af8.md) [`00591bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591bb0.md) [`00591bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591bf8.md) [`00591c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591c48.md) · 呼出先 1件 [`005928e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005928e8.md)
- 新版 呼出元 7件 [`00593358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593358.md) [`00593d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593d28.md) [`00593de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593de0.md) [`00593e28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593e28.md) [`00593e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593e78.md) · 呼出先 1件 [`00594b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594b18.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005928e8.md#insn-00592914)
- 新版 [`00594b44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594b18.md#insn-00594b44)

~~~diff
- 00592914 ["INT_ADD", "register:40f0:8", ["const:592914:8", "const:4:8"]]
- 00592914 ["CALL", null, ["local:b0:8"]]
+ 00594b44 ["INT_ADD", "register:40f0:8", ["const:594b44:8", "const:4:8"]]
+ 00594b44 ["CALL", null, ["local:b0:8"]]
- 00592914 bytes f5ffff97
+ 00594b44 bytes f5ffff97
~~~


<a id="compare-109e033bd6e645af07612917d244d729"></a>

### [`00592a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592a18.md) → [`00594c48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594c48.md) FUN_00594c48

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00557828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557828.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592a18.md#insn-00592a28)
- 新版 [`00594c58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594c48.md#insn-00594c58)

~~~diff
- 00592a28 ["INT_ADD", "register:40f0:8", ["const:592a28:8", "const:4:8"]]
- 00592a28 ["CALL", null, ["callee:00557828:8"]]
+ 00594c58 ["INT_ADD", "register:40f0:8", ["const:594c58:8", "const:4:8"]]
+ 00594c58 ["CALL", null, ["callee:00557828:8"]]
- 00592a28 bytes f40aff97
+ 00594c58 bytes f40aff97
~~~


<a id="compare-4790c8033bd587b6f4800dad25a4df29"></a>

### [`00592a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592a40.md) → [`00594c70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594c70.md) FUN_00594c70

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c59200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59200.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6a0.md) [`00c5b6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6c0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb20.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5efc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5efc0.md) [`00c5efe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5efe0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592a40.md#insn-00592a84) · [`00592a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592a40.md#insn-00592a90) · [`00592ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592a40.md#insn-00592ab8)
- 新版 [`00594cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594c70.md#insn-00594cb4) · [`00594cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594c70.md#insn-00594cc0) · [`00594ce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594c70.md#insn-00594ce8)

~~~diff
- 00592a84 ["INT_ADD", "register:40f0:8", ["const:592a84:8", "const:4:8"]]
- 00592a84 ["CALL", null, ["callee:00c5cb20:8"]]
+ 00594cb4 ["INT_ADD", "register:40f0:8", ["const:594cb4:8", "const:4:8"]]
+ 00594cb4 ["CALL", null, ["callee:00c5cb20:8"]]
- 00592a84 bytes df191b94
+ 00594cb4 bytes 9b1f1b94
- 00592a90 ["INT_ADD", "register:40f0:8", ["const:592a90:8", "const:4:8"]]
- 00592a90 ["CALL", null, ["callee:00c5efc0:8"]]
+ 00594cc0 ["INT_ADD", "register:40f0:8", ["const:594cc0:8", "const:4:8"]]
+ 00594cc0 ["CALL", null, ["callee:00c5efc0:8"]]
- 00592a90 bytes 04231b94
+ 00594cc0 bytes c0281b94
- 00592ab8 ["INT_ADD", "register:40f0:8", ["const:592ab8:8", "const:4:8"]]
- 00592ab8 ["CALL", null, ["callee:00c5efe0:8"]]
+ 00594ce8 ["INT_ADD", "register:40f0:8", ["const:594ce8:8", "const:4:8"]]
+ 00594ce8 ["CALL", null, ["callee:00c5efe0:8"]]
- 00592ab8 bytes 02231b94
+ 00594ce8 bytes be281b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5c58c9c3e8581172f3f23125ed929fc"></a>

### [`00592af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592af4.md) → [`00594d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594d24.md) FUN_00594d24

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c59200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59200.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6a0.md) [`00c5b6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6b0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb20.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5efc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5efc0.md) [`00c5efd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5efd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592af4.md#insn-00592b24) · [`00592b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592af4.md#insn-00592b30) · [`00592b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592af4.md#insn-00592b40)
- 新版 [`00594d54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594d24.md#insn-00594d54) · [`00594d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594d24.md#insn-00594d60) · [`00594d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594d24.md#insn-00594d70)

~~~diff
- 00592b24 ["INT_ADD", "register:40f0:8", ["const:592b24:8", "const:4:8"]]
- 00592b24 ["CALL", null, ["callee:00c5cb20:8"]]
+ 00594d54 ["INT_ADD", "register:40f0:8", ["const:594d54:8", "const:4:8"]]
+ 00594d54 ["CALL", null, ["callee:00c5cb20:8"]]
- 00592b24 bytes b7191b94
+ 00594d54 bytes 731f1b94
- 00592b30 ["INT_ADD", "register:40f0:8", ["const:592b30:8", "const:4:8"]]
- 00592b30 ["CALL", null, ["callee:00c5efc0:8"]]
+ 00594d60 ["INT_ADD", "register:40f0:8", ["const:594d60:8", "const:4:8"]]
+ 00594d60 ["CALL", null, ["callee:00c5efc0:8"]]
- 00592b30 bytes dc221b94
+ 00594d60 bytes 98281b94
- 00592b40 ["INT_ADD", "register:40f0:8", ["const:592b40:8", "const:4:8"]]
- 00592b40 ["CALL", null, ["callee:00c5efd0:8"]]
+ 00594d70 ["INT_ADD", "register:40f0:8", ["const:594d70:8", "const:4:8"]]
+ 00594d70 ["CALL", null, ["callee:00c5efd0:8"]]
- 00592b40 bytes dc221b94
+ 00594d70 bytes 98281b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47ef643d56eb488a70b73ed1e0cdbb93"></a>

### [`00592ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592ca0.md) → [`00594ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594ed0.md) FUN_00594ed0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00557828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557828.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592ca0.md#insn-00592cb0)
- 新版 [`00594ee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594ed0.md#insn-00594ee0)

~~~diff
- 00592cb0 ["INT_ADD", "register:40f0:8", ["const:592cb0:8", "const:4:8"]]
- 00592cb0 ["CALL", null, ["callee:00557828:8"]]
+ 00594ee0 ["INT_ADD", "register:40f0:8", ["const:594ee0:8", "const:4:8"]]
+ 00594ee0 ["CALL", null, ["callee:00557828:8"]]
- 00592cb0 bytes 520aff97
+ 00594ee0 bytes 520aff97
~~~


<a id="compare-152aad33b00c211df812f7472701bb01"></a>

### [`00592dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592dcc.md) → [`00594ffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594ffc.md) FUN_00594ffc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5b830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b830.md) [`00c5b8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b8b0.md) [`00c5b8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b8c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5f150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f150.md) [`00c5f1d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f1d0.md) [`00c5f1e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f1e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592dcc.md#insn-00592df8) · [`00592e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592dcc.md#insn-00592e10) · [`00592e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592dcc.md#insn-00592e24)
- 新版 [`00595028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594ffc.md#insn-00595028) · [`00595040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594ffc.md#insn-00595040) · [`00595054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594ffc.md#insn-00595054)

~~~diff
- 00592df8 ["INT_ADD", "register:40f0:8", ["const:592df8:8", "const:4:8"]]
- 00592df8 ["CALL", null, ["callee:00c5f150:8"]]
+ 00595028 ["INT_ADD", "register:40f0:8", ["const:595028:8", "const:4:8"]]
+ 00595028 ["CALL", null, ["callee:00c5f150:8"]]
- 00592df8 bytes 8e221b94
+ 00595028 bytes 4a281b94
- 00592e10 ["INT_ADD", "register:40f0:8", ["const:592e10:8", "const:4:8"]]
- 00592e10 ["CALL", null, ["callee:00c5f1d0:8"]]
+ 00595040 ["INT_ADD", "register:40f0:8", ["const:595040:8", "const:4:8"]]
+ 00595040 ["CALL", null, ["callee:00c5f1d0:8"]]
- 00592e10 bytes a8221b94
+ 00595040 bytes 64281b94
- 00592e24 ["INT_ADD", "register:40f0:8", ["const:592e24:8", "const:4:8"]]
- 00592e24 ["CALL", null, ["callee:00c5f1e0:8"]]
+ 00595054 ["INT_ADD", "register:40f0:8", ["const:595054:8", "const:4:8"]]
+ 00595054 ["CALL", null, ["callee:00c5f1e0:8"]]
- 00592e24 bytes a7221b94
+ 00595054 bytes 63281b94
~~~


<a id="compare-dc9bae2cadaa68b8df1bd574f63ba847"></a>

### [`00592e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592e40.md) → [`00595070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595070.md) FUN_00595070

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b830.md) [`00c5b8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b8d0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f150.md) [`00c5f1f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f1f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592e40.md#insn-00592e68) · [`00592e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592e40.md#insn-00592e78) · [`00592e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592e40.md#insn-00592e84)
- 新版 [`00595098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595070.md#insn-00595098) · [`005950a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595070.md#insn-005950a8) · [`005950b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595070.md#insn-005950b4)

~~~diff
- 00592e68 ["INT_ADD", "register:40f0:8", ["const:592e68:8", "const:4:8"]]
- 00592e68 ["CALL", null, ["callee:00c5f150:8"]]
+ 00595098 ["INT_ADD", "register:40f0:8", ["const:595098:8", "const:4:8"]]
+ 00595098 ["CALL", null, ["callee:00c5f150:8"]]
- 00592e68 bytes 72221b94
+ 00595098 bytes 2e281b94
- 00592e78 ["INT_ADD", "register:40f0:8", ["const:592e78:8", "const:4:8"]]
- 00592e78 ["CALL", null, ["callee:00c5f1f0:8"]]
+ 005950a8 ["INT_ADD", "register:40f0:8", ["const:5950a8:8", "const:4:8"]]
+ 005950a8 ["CALL", null, ["callee:00c5f1f0:8"]]
- 00592e78 bytes 96221b94
+ 005950a8 bytes 52281b94
- 00592e84 ["INT_ADD", "register:40f0:8", ["const:592e84:8", "const:4:8"]]
- 00592e84 ["CALL", null, ["callee:00c5f150:8"]]
+ 005950b4 ["INT_ADD", "register:40f0:8", ["const:5950b4:8", "const:4:8"]]
+ 005950b4 ["CALL", null, ["callee:00c5f150:8"]]
- 00592e84 bytes 6b221b94
+ 005950b4 bytes 27281b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-492e8777f589468fe88e901d86f20ccf"></a>

### [`00592eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592eb0.md) → [`005950e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/005950e0.md) FUN_005950e0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00557828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557828.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592eb0.md#insn-00592ec0)
- 新版 [`005950f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/005950e0.md#insn-005950f0)

~~~diff
- 00592ec0 ["INT_ADD", "register:40f0:8", ["const:592ec0:8", "const:4:8"]]
- 00592ec0 ["CALL", null, ["callee:00557828:8"]]
+ 005950f0 ["INT_ADD", "register:40f0:8", ["const:5950f0:8", "const:4:8"]]
+ 005950f0 ["CALL", null, ["callee:00557828:8"]]
- 00592ec0 bytes ce09ff97
+ 005950f0 bytes ce09ff97
~~~


<a id="compare-c8bfb61ddf7970e31f0dde7b56b2e075"></a>

### [`00592fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592fd4.md) → [`00595204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595204.md) FUN_00595204

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592fd4.md#insn-00592ff0) · [`00593010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592fd4.md#insn-00593010)
- 新版 [`00595220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595204.md#insn-00595220) · [`00595240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595204.md#insn-00595240)

~~~diff
- 00592ff0 ["INT_ADD", "register:40f0:8", ["const:592ff0:8", "const:4:8"]]
- 00592ff0 ["CALL", null, ["callee:00c58950:8"]]
+ 00595220 ["INT_ADD", "register:40f0:8", ["const:595220:8", "const:4:8"]]
+ 00595220 ["CALL", null, ["callee:00c58950:8"]]
- 00592ff0 bytes 0c081b94
+ 00595220 bytes cc0d1b94
- 00593010 ["COPY", "register:0:8", ["register:4040:8"]]
- 00593010 ["INT_ADD", "register:40f0:8", ["const:593010:8", "const:4:8"]]
- 00593010 ["CALLIND", null, ["register:0:8"]]
+ 00595240 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00595240 ["INT_ADD", "register:40f0:8", ["const:595240:8", "const:4:8"]]
+ 00595240 ["CALLIND", null, ["register:0:8"]]
- 00593010 bytes 00013fd6
+ 00595240 bytes 00013fd6
~~~


<a id="compare-866462e3829b52e7478104527285dd74"></a>

### [`00593e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593e18.md) → [`00596048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596048.md) FUN_00596048

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7a0.md) [`00c5b980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b980.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f0c0.md) [`00c5f2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f2a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00593e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593e18.md#insn-00593e7c)
- 新版 [`005960ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596048.md#insn-005960ac)

~~~diff
- 00593e7c ["INT_ADD", "register:40f0:8", ["const:593e7c:8", "const:4:8"]]
- 00593e7c ["CALL", null, ["callee:00c5f0c0:8"]]
+ 005960ac ["INT_ADD", "register:40f0:8", ["const:5960ac:8", "const:4:8"]]
+ 005960ac ["CALL", null, ["callee:00c5f0c0:8"]]
- 00593e7c bytes 491e1b94
+ 005960ac bytes 05241b94
~~~


<a id="compare-75861b18979dad25eaab1a9c479b0c18"></a>

### [`00593e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593e98.md) → [`005960c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/005960c8.md) FUN_005960c8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7a0.md) [`00c5b990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b990.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f0c0.md) [`00c5f2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f2b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00593f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593e98.md#insn-00593f00)
- 新版 [`00596130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/005960c8.md#insn-00596130)

~~~diff
- 00593f00 ["INT_ADD", "register:40f0:8", ["const:593f00:8", "const:4:8"]]
- 00593f00 ["CALL", null, ["callee:00c5f0c0:8"]]
+ 00596130 ["INT_ADD", "register:40f0:8", ["const:596130:8", "const:4:8"]]
+ 00596130 ["CALL", null, ["callee:00c5f0c0:8"]]
- 00593f00 bytes 281e1b94
+ 00596130 bytes e4231b94
~~~


<a id="compare-a801ed656f6204436ae11a9f830e4fb0"></a>

### [`00593f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593f20.md) → [`00596150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596150.md) FUN_00596150

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7a0.md) [`00c5b9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b9a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f0c0.md) [`00c5f2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f2c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00593f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593f20.md#insn-00593f7c)
- 新版 [`005961ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596150.md#insn-005961ac)

~~~diff
- 00593f7c ["INT_ADD", "register:40f0:8", ["const:593f7c:8", "const:4:8"]]
- 00593f7c ["CALL", null, ["callee:00c5f0c0:8"]]
+ 005961ac ["INT_ADD", "register:40f0:8", ["const:5961ac:8", "const:4:8"]]
+ 005961ac ["CALL", null, ["callee:00c5f0c0:8"]]
- 00593f7c bytes 091e1b94
+ 005961ac bytes c5231b94
~~~


<a id="compare-99f73818828665c68cfb4d1557180f3e"></a>

### [`00593f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593f98.md) → [`005961c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/005961c8.md) FUN_005961c8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7a0.md) [`00c5b9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b9b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f0c0.md) [`00c5f2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f2d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00593ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593f98.md#insn-00593ff4)
- 新版 [`00596224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/005961c8.md#insn-00596224)

~~~diff
- 00593ff4 ["INT_ADD", "register:40f0:8", ["const:593ff4:8", "const:4:8"]]
- 00593ff4 ["CALL", null, ["callee:00c5f0c0:8"]]
+ 00596224 ["INT_ADD", "register:40f0:8", ["const:596224:8", "const:4:8"]]
+ 00596224 ["CALL", null, ["callee:00c5f0c0:8"]]
- 00593ff4 bytes eb1d1b94
+ 00596224 bytes a7231b94
~~~


<a id="compare-36dd3323187a17709083acce7a94a024"></a>

### [`005946b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946b0.md) → [`005968e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/005968e0.md) FUN_005968e0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005946b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946b0.md) [`00594c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594c50.md) · 呼出先 2件 [`005946b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`005968e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/005968e0.md) [`00596e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596e80.md) · 呼出先 2件 [`005968e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/005968e0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005946d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946b0.md#insn-005946d0) · [`005946dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946b0.md#insn-005946dc)
- 新版 [`00596900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/005968e0.md#insn-00596900) · [`0059690c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/005968e0.md#insn-0059690c)

~~~diff
- 005946d0 ["INT_ADD", "register:40f0:8", ["const:5946d0:8", "const:4:8"]]
- 005946d0 ["CALL", null, ["local:b0:8"]]
+ 00596900 ["INT_ADD", "register:40f0:8", ["const:596900:8", "const:4:8"]]
+ 00596900 ["CALL", null, ["local:b0:8"]]
- 005946d0 bytes f8ffff97
+ 00596900 bytes f8ffff97
- 005946dc ["INT_ADD", "register:40f0:8", ["const:5946dc:8", "const:4:8"]]
- 005946dc ["CALL", null, ["local:b0:8"]]
+ 0059690c ["INT_ADD", "register:40f0:8", ["const:59690c:8", "const:4:8"]]
+ 0059690c ["CALL", null, ["local:b0:8"]]
- 005946dc bytes f5ffff97
+ 0059690c bytes f5ffff97
~~~


<a id="compare-bdbf6a694b7b5b8a04add55062b7fb3e"></a>

### [`005946f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946f4.md) → [`00596924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596924.md) FUN_00596924

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005936f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936f0.md) [`00b08cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b08/00b08cdc.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00594820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594820.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00595920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595920.md) [`00b0c5f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0c/00b0c5f8.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00596a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596a50.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059472c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946f4.md#insn-0059472c) · [`0059474c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946f4.md#insn-0059474c) · [`00594780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946f4.md#insn-00594780)
- 新版 [`0059695c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596924.md#insn-0059695c) · [`0059697c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596924.md#insn-0059697c) · [`005969b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596924.md#insn-005969b0)

~~~diff
- 0059472c ["INT_ADD", "register:40f0:8", ["const:59472c:8", "const:4:8"]]
- 0059472c ["CALL", null, ["callee:00596a50:8"]]
+ 0059695c ["INT_ADD", "register:40f0:8", ["const:59695c:8", "const:4:8"]]
+ 0059695c ["CALL", null, ["callee:00596a50:8"]]
- 0059472c bytes 3d000094
+ 0059695c bytes 3d000094
- 0059474c ["INT_ADD", "register:40f0:8", ["const:59474c:8", "const:4:8"]]
- 0059474c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0059697c ["INT_ADD", "register:40f0:8", ["const:59697c:8", "const:4:8"]]
+ 0059697c ["CALL", null, ["callee:00c5cae0:8"]]
- 0059474c bytes 9d121b94
+ 0059697c bytes 59181b94
- 00594780 ["INT_ADD", "register:40f0:8", ["const:594780:8", "const:4:8"]]
- 00594780 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005969b0 ["INT_ADD", "register:40f0:8", ["const:5969b0:8", "const:4:8"]]
+ 005969b0 ["CALL", null, ["callee:0043e0c0:8"]]
- 00594780 bytes c49dfa97
+ 005969b0 bytes c49dfa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8bc3844913183c973536af0574fbb89a"></a>

### [`00594820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594820.md) → [`00596a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596a50.md) FUN_00596a50

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005946f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946f4.md) · 呼出先 2件 [`0044b03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b03c.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00596924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596924.md) · 呼出先 2件 [`0044d26c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044d26c.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005948a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594820.md#insn-005948a8) · [`005948fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594820.md#insn-005948fc) · [`00594998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594820.md#insn-00594998)
- 新版 [`00596ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596a50.md#insn-00596ad8) · [`00596b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596a50.md#insn-00596b2c) · [`00596bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596a50.md#insn-00596bc8)

~~~diff
- 005948a8 ["INT_ADD", "register:40f0:8", ["const:5948a8:8", "const:4:8"]]
- 005948a8 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00596ad8 ["INT_ADD", "register:40f0:8", ["const:596ad8:8", "const:4:8"]]
+ 00596ad8 ["CALL", null, ["callee:00c5cca0:8"]]
- 005948a8 bytes b6121b94
+ 00596ad8 bytes 72181b94
- 005948fc ["INT_ADD", "register:40f0:8", ["const:5948fc:8", "const:4:8"]]
- 005948fc ["CALL", null, ["callee:00c5cca0:8"]]
+ 00596b2c ["INT_ADD", "register:40f0:8", ["const:596b2c:8", "const:4:8"]]
+ 00596b2c ["CALL", null, ["callee:00c5cca0:8"]]
- 005948fc bytes a1121b94
+ 00596b2c bytes 5d181b94
- 00594998 ["INT_ADD", "register:40f0:8", ["const:594998:8", "const:4:8"]]
- 00594998 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00596bc8 ["INT_ADD", "register:40f0:8", ["const:596bc8:8", "const:4:8"]]
+ 00596bc8 ["CALL", null, ["callee:00c5cca0:8"]]
- 00594998 bytes 7a121b94
+ 00596bc8 bytes 36181b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad63cb9b63272f10bc3843c9dd42465c"></a>

### [`00594abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594abc.md) → [`00596cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596cec.md) FUN_00596cec

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00594af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594abc.md#insn-00594af4)
- 新版 [`00596d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596cec.md#insn-00596d24)

~~~diff
- 00594af4 ["INT_ADD", "register:40f0:8", ["const:594af4:8", "const:4:8"]]
- 00594af4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00596d24 ["INT_ADD", "register:40f0:8", ["const:596d24:8", "const:4:8"]]
+ 00596d24 ["CALL", null, ["callee:00c5cb00:8"]]
- 00594af4 bytes bb111b94
+ 00596d24 bytes 77171b94
~~~


<a id="compare-c1c865bacc3f69fd6320e1a15c05797d"></a>

### [`00594b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594b0c.md) → [`00596d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596d3c.md) FUN_00596d3c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005936f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936f0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00595920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595920.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00594b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594b0c.md#insn-00594b78) · [`00594bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594b0c.md#insn-00594bd4)
- 新版 [`00596da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596d3c.md#insn-00596da8) · [`00596e04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596d3c.md#insn-00596e04)

~~~diff
- 00594b78 ["INT_ADD", "register:40f0:8", ["const:594b78:8", "const:4:8"]]
- 00594b78 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00596da8 ["INT_ADD", "register:40f0:8", ["const:596da8:8", "const:4:8"]]
+ 00596da8 ["CALL", null, ["callee:00c5cca0:8"]]
- 00594b78 bytes 02121b94
+ 00596da8 bytes be171b94
- 00594bd4 ["INT_ADD", "register:40f0:8", ["const:594bd4:8", "const:4:8"]]
- 00594bd4 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00596e04 ["INT_ADD", "register:40f0:8", ["const:596e04:8", "const:4:8"]]
+ 00596e04 ["CALL", null, ["callee:00c5cca0:8"]]
- 00594bd4 bytes eb111b94
+ 00596e04 bytes a7171b94
~~~


<a id="compare-43458be1623e1c9fb1d9ec9de6853f16"></a>

### [`00595398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595398.md) → [`005975c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/005975c8.md) FUN_005975c8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0058905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058905c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0058b28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b28c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005953cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595398.md#insn-005953cc) · [`00595400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595398.md#insn-00595400)
- 新版 [`005975fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/005975c8.md#insn-005975fc) · [`00597630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/005975c8.md#insn-00597630)

~~~diff
- 005953cc ["COPY", "register:0:8", ["register:4048:8"]]
- 005953cc ["INT_ADD", "register:40f0:8", ["const:5953cc:8", "const:4:8"]]
- 005953cc ["CALLIND", null, ["register:0:8"]]
+ 005975fc ["COPY", "register:0:8", ["register:4048:8"]]
+ 005975fc ["INT_ADD", "register:40f0:8", ["const:5975fc:8", "const:4:8"]]
+ 005975fc ["CALLIND", null, ["register:0:8"]]
- 005953cc bytes 20013fd6
+ 005975fc bytes 20013fd6
- 00595400 ["INT_ADD", "register:40f0:8", ["const:595400:8", "const:4:8"]]
- 00595400 ["CALL", null, ["callee:0058b28c:8"]]
+ 00597630 ["INT_ADD", "register:40f0:8", ["const:597630:8", "const:4:8"]]
+ 00597630 ["CALL", null, ["callee:0058b28c:8"]]
- 00595400 bytes 17cfff97
+ 00597630 bytes 17cfff97
~~~


<a id="compare-544b0574d701b6e79fffafd3e93fe836"></a>

### [`00595500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595500.md) → [`00597730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597730.md) FUN_00597730

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00594edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594edc.md) · 呼出先 2件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8b0.md)
- 新版 呼出元 1件 [`0059710c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/0059710c.md) · 呼出先 2件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561ae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00595518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595500.md#insn-00595518)
- 新版 [`00597748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597730.md#insn-00597748)

~~~diff
- 00595518 ["INT_ADD", "register:40f0:8", ["const:595518:8", "const:4:8"]]
- 00595518 ["CALL", null, ["callee:00561a64:8"]]
+ 00597748 ["INT_ADD", "register:40f0:8", ["const:597748:8", "const:4:8"]]
+ 00597748 ["CALL", null, ["callee:00561a64:8"]]
- 00595518 bytes c728ff97
+ 00597748 bytes c728ff97
~~~


<a id="compare-b20443446791d7306e3bef2349574234"></a>

### [`00595540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595540.md) → [`00597770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597770.md) FUN_00597770

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00594edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594edc.md) · 呼出先 2件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8d8.md)
- 新版 呼出元 1件 [`0059710c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/0059710c.md) · 呼出先 2件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561b08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561b08.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00595558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595540.md#insn-00595558)
- 新版 [`00597788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597770.md#insn-00597788)

~~~diff
- 00595558 ["INT_ADD", "register:40f0:8", ["const:595558:8", "const:4:8"]]
- 00595558 ["CALL", null, ["callee:00561a64:8"]]
+ 00597788 ["INT_ADD", "register:40f0:8", ["const:597788:8", "const:4:8"]]
+ 00597788 ["CALL", null, ["callee:00561a64:8"]]
- 00595558 bytes b728ff97
+ 00597788 bytes b728ff97
~~~


<a id="compare-f1f29f456f89d4e81aa92cbcf31d8bbf"></a>

### [`00596544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596544.md) → [`00598774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598774.md) FUN_00598774

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0059608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/0059608c.md) · 呼出先 2件 [`005975a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005975a0.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`005982bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/005982bc.md) · 呼出先 2件 [`005997d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005997d0.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005965c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596544.md#insn-005965c0) · [`0059661c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596544.md#insn-0059661c) · [`00596658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596544.md#insn-00596658)
- 新版 [`005987f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598774.md#insn-005987f0) · [`0059884c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598774.md#insn-0059884c) · [`00598888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598774.md#insn-00598888)

~~~diff
- 005965c0 ["INT_ADD", "register:40f0:8", ["const:5965c0:8", "const:4:8"]]
- 005965c0 ["CALL", null, ["callee:00c5cca0:8"]]
+ 005987f0 ["INT_ADD", "register:40f0:8", ["const:5987f0:8", "const:4:8"]]
+ 005987f0 ["CALL", null, ["callee:00c5cca0:8"]]
- 005965c0 bytes 700b1b94
+ 005987f0 bytes 2c111b94
- 0059661c ["INT_ADD", "register:40f0:8", ["const:59661c:8", "const:4:8"]]
- 0059661c ["CALL", null, ["callee:00c5cca0:8"]]
+ 0059884c ["INT_ADD", "register:40f0:8", ["const:59884c:8", "const:4:8"]]
+ 0059884c ["CALL", null, ["callee:00c5cca0:8"]]
- 0059661c bytes 590b1b94
+ 0059884c bytes 15111b94
- 00596658 ["COPY", "register:0:8", ["register:4040:8"]]
- 00596658 ["INT_ADD", "register:40f0:8", ["const:596658:8", "const:4:8"]]
- 00596658 ["CALLIND", null, ["register:0:8"]]
+ 00598888 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00598888 ["INT_ADD", "register:40f0:8", ["const:598888:8", "const:4:8"]]
+ 00598888 ["CALLIND", null, ["register:0:8"]]
- 00596658 bytes 00013fd6
+ 00598888 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4424fc20a976269d1e97863de7788a7"></a>

### [`005966ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/005966ac.md) → [`005988dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/005988dc.md) FUN_005988dc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0059608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/0059608c.md) · 呼出先 2件 [`005976dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005976dc.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`005982bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/005982bc.md) · 呼出先 2件 [`0059990c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/0059990c.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00596728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/005966ac.md#insn-00596728) · [`00596784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/005966ac.md#insn-00596784) · [`005967c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/005966ac.md#insn-005967c0)
- 新版 [`00598958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/005988dc.md#insn-00598958) · [`005989b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/005988dc.md#insn-005989b4) · [`005989f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/005988dc.md#insn-005989f0)

~~~diff
- 00596728 ["INT_ADD", "register:40f0:8", ["const:596728:8", "const:4:8"]]
- 00596728 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00598958 ["INT_ADD", "register:40f0:8", ["const:598958:8", "const:4:8"]]
+ 00598958 ["CALL", null, ["callee:00c5cca0:8"]]
- 00596728 bytes 160b1b94
+ 00598958 bytes d2101b94
- 00596784 ["INT_ADD", "register:40f0:8", ["const:596784:8", "const:4:8"]]
- 00596784 ["CALL", null, ["callee:00c5cca0:8"]]
+ 005989b4 ["INT_ADD", "register:40f0:8", ["const:5989b4:8", "const:4:8"]]
+ 005989b4 ["CALL", null, ["callee:00c5cca0:8"]]
- 00596784 bytes ff0a1b94
+ 005989b4 bytes bb101b94
- 005967c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005967c0 ["INT_ADD", "register:40f0:8", ["const:5967c0:8", "const:4:8"]]
- 005967c0 ["CALLIND", null, ["register:0:8"]]
+ 005989f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005989f0 ["INT_ADD", "register:40f0:8", ["const:5989f0:8", "const:4:8"]]
+ 005989f0 ["CALLIND", null, ["register:0:8"]]
- 005967c0 bytes 00013fd6
+ 005989f0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-817e044f3634be3a6196ee848269b42f"></a>

### [`0059718c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059718c.md) → [`005993bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005993bc.md) FUN_005993bc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0059738c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059738c.md) · 呼出先 5件 [`00550f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f14.md) [`00597080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597080.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005995bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005995bc.md) · 呼出先 5件 [`00553144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553144.md) [`005992b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005992b0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005971b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059718c.md#insn-005971b4) · [`005971cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059718c.md#insn-005971cc) · [`005971d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059718c.md#insn-005971d8)
- 新版 [`005993e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005993bc.md#insn-005993e4) · [`005993fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005993bc.md#insn-005993fc) · [`00599408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005993bc.md#insn-00599408)

~~~diff
- 005971b4 ["INT_ADD", "register:40f0:8", ["const:5971b4:8", "const:4:8"]]
- 005971b4 ["CALL", null, ["callee:00553144:8"]]
+ 005993e4 ["INT_ADD", "register:40f0:8", ["const:5993e4:8", "const:4:8"]]
+ 005993e4 ["CALL", null, ["callee:00553144:8"]]
- 005971b4 bytes 58e7fe97
+ 005993e4 bytes 58e7fe97
- 005971cc ["COPY", "register:0:8", ["register:4048:8"]]
- 005971cc ["INT_ADD", "register:40f0:8", ["const:5971cc:8", "const:4:8"]]
- 005971cc ["CALLIND", null, ["register:0:8"]]
+ 005993fc ["COPY", "register:0:8", ["register:4048:8"]]
+ 005993fc ["INT_ADD", "register:40f0:8", ["const:5993fc:8", "const:4:8"]]
+ 005993fc ["CALLIND", null, ["register:0:8"]]
- 005971cc bytes 20013fd6
+ 005993fc bytes 20013fd6
- 005971d8 ["INT_ADD", "register:40f0:8", ["const:5971d8:8", "const:4:8"]]
- 005971d8 ["CALL", null, ["callee:005992b0:8"]]
+ 00599408 ["INT_ADD", "register:40f0:8", ["const:599408:8", "const:4:8"]]
+ 00599408 ["CALL", null, ["callee:005992b0:8"]]
- 005971d8 bytes aaffff97
+ 00599408 bytes aaffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6489d5076f5183f895e8533422deeab"></a>

### [`005975a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005975a0.md) → [`005997d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005997d0.md) FUN_005997d0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00596544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596544.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0045933c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/0045933c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00598774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598774.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0045b56c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b56c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005975e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005975a0.md#insn-005975e0) · [`00597600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005975a0.md#insn-00597600) · [`00597634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005975a0.md#insn-00597634)
- 新版 [`00599810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005997d0.md#insn-00599810) · [`00599830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005997d0.md#insn-00599830) · [`00599864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005997d0.md#insn-00599864)

~~~diff
- 005975e0 ["INT_ADD", "register:40f0:8", ["const:5975e0:8", "const:4:8"]]
- 005975e0 ["CALL", null, ["callee:0045b56c:8"]]
+ 00599810 ["INT_ADD", "register:40f0:8", ["const:599810:8", "const:4:8"]]
+ 00599810 ["CALL", null, ["callee:0045b56c:8"]]
- 005975e0 bytes 5707fb97
+ 00599810 bytes 5707fb97
- 00597600 ["INT_ADD", "register:40f0:8", ["const:597600:8", "const:4:8"]]
- 00597600 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00599830 ["INT_ADD", "register:40f0:8", ["const:599830:8", "const:4:8"]]
+ 00599830 ["CALL", null, ["callee:00c5cae0:8"]]
- 00597600 bytes f0061b94
+ 00599830 bytes ac0c1b94
- 00597634 ["INT_ADD", "register:40f0:8", ["const:597634:8", "const:4:8"]]
- 00597634 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00599864 ["INT_ADD", "register:40f0:8", ["const:599864:8", "const:4:8"]]
+ 00599864 ["CALL", null, ["callee:0043e0c0:8"]]
- 00597634 bytes 1792fa97
+ 00599864 bytes 1792fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e76399303e26f66575bbaf3da6ccf83b"></a>

### [`005976dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005976dc.md) → [`0059990c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/0059990c.md) FUN_0059990c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005966ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/005966ac.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0045933c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/0045933c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005988dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/005988dc.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0045b56c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b56c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059771c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005976dc.md#insn-0059771c) · [`0059773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005976dc.md#insn-0059773c) · [`00597770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005976dc.md#insn-00597770)
- 新版 [`0059994c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/0059990c.md#insn-0059994c) · [`0059996c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/0059990c.md#insn-0059996c) · [`005999a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/0059990c.md#insn-005999a0)

~~~diff
- 0059771c ["INT_ADD", "register:40f0:8", ["const:59771c:8", "const:4:8"]]
- 0059771c ["CALL", null, ["callee:0045b56c:8"]]
+ 0059994c ["INT_ADD", "register:40f0:8", ["const:59994c:8", "const:4:8"]]
+ 0059994c ["CALL", null, ["callee:0045b56c:8"]]
- 0059771c bytes 0807fb97
+ 0059994c bytes 0807fb97
- 0059773c ["INT_ADD", "register:40f0:8", ["const:59773c:8", "const:4:8"]]
- 0059773c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0059996c ["INT_ADD", "register:40f0:8", ["const:59996c:8", "const:4:8"]]
+ 0059996c ["CALL", null, ["callee:00c5cae0:8"]]
- 0059773c bytes a1061b94
+ 0059996c bytes 5d0c1b94
- 00597770 ["INT_ADD", "register:40f0:8", ["const:597770:8", "const:4:8"]]
- 00597770 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005999a0 ["INT_ADD", "register:40f0:8", ["const:5999a0:8", "const:4:8"]]
+ 005999a0 ["CALL", null, ["callee:0043e0c0:8"]]
- 00597770 bytes c891fa97
+ 005999a0 bytes c891fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-630738d9fd3c691c3b52061564807db1"></a>

### [`00597818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597818.md) → [`00599a48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599a48.md) FUN_00599a48

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00597828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597818.md#insn-00597828)
- 新版 [`00599a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599a48.md#insn-00599a58)

~~~diff
- 00597828 ["INT_ADD", "register:40f0:8", ["const:597828:8", "const:4:8"]]
- 00597828 ["CALL", null, ["callee:00c5caf0:8"]]
+ 00599a58 ["INT_ADD", "register:40f0:8", ["const:599a58:8", "const:4:8"]]
+ 00599a58 ["CALL", null, ["callee:00c5caf0:8"]]
- 00597828 bytes 6a061b94
+ 00599a58 bytes 260c1b94
~~~


<a id="compare-4423c721cd974bedd3e6d1c1894b22bf"></a>

### [`00597874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597874.md) → [`00599aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599aa4.md) FUN_00599aa4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`005a17e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a17e0.md) [`0076669c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00766/0076669c.md) [`00767588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00767/00767588.md) [`0079930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/0079930c.md) [`00b0fd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0f/00b0fd90.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0059758c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059758c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 5件 [`005a3a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3a10.md) [`00768748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00768/00768748.md) [`00769634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00769/00769634.md) [`0079b564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079b/0079b564.md) [`00b136ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b13/00b136ac.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`005997bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005997bc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005978f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597874.md#insn-005978f4) · [`00597930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597874.md#insn-00597930) · [`00597944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597874.md#insn-00597944)
- 新版 [`00599b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599aa4.md#insn-00599b24) · [`00599b60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599aa4.md#insn-00599b60) · [`00599b74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599aa4.md#insn-00599b74)

~~~diff
- 005978f4 ["INT_ADD", "register:40f0:8", ["const:5978f4:8", "const:4:8"]]
- 005978f4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00599b24 ["INT_ADD", "register:40f0:8", ["const:599b24:8", "const:4:8"]]
+ 00599b24 ["CALL", null, ["callee:00c5cae0:8"]]
- 005978f4 bytes 33061b94
+ 00599b24 bytes ef0b1b94
- 00597930 ["INT_ADD", "register:40f0:8", ["const:597930:8", "const:4:8"]]
- 00597930 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00599b60 ["INT_ADD", "register:40f0:8", ["const:599b60:8", "const:4:8"]]
+ 00599b60 ["CALL", null, ["callee:00c5cc50:8"]]
- 00597930 bytes 80061b94
+ 00599b60 bytes 3c0c1b94
- 00597944 ["INT_ADD", "register:40f0:8", ["const:597944:8", "const:4:8"]]
- 00597944 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00599b74 ["INT_ADD", "register:40f0:8", ["const:599b74:8", "const:4:8"]]
+ 00599b74 ["CALL", null, ["callee:00c5cb00:8"]]
- 00597944 bytes 27061b94
+ 00599b74 bytes e30b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


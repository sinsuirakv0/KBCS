# v16.0.4 → v16.1.0 · 要調査の変更候補 (30)

[一覧の目次](README.md)

<a id="compare-eebbf3b26b23b4f072adbebc12d027de"></a>

### [`00c52430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52430.md) → [`00c55d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55d6c.md) FUN_00c55d6c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c5246c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52430.md#insn-00c5246c) · [`00c5249c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52430.md#insn-00c5249c) · [`00c524cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52430.md#insn-00c524cc)
- 新版 [`00c55da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55d6c.md#insn-00c55da8) · [`00c55dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55d6c.md#insn-00c55dd8) · [`00c55e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55d6c.md#insn-00c55e08)

~~~diff
- 00c5246c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c5246c ["INT_ADD", "register:40f0:8", ["const:c5246c:8", "const:4:8"]]
- 00c5246c ["CALLIND", null, ["register:0:8"]]
+ 00c55da8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c55da8 ["INT_ADD", "register:40f0:8", ["const:c55da8:8", "const:4:8"]]
+ 00c55da8 ["CALLIND", null, ["register:0:8"]]
- 00c5246c bytes 00013fd6
+ 00c55da8 bytes 00013fd6
- 00c5249c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c5249c ["INT_ADD", "register:40f0:8", ["const:c5249c:8", "const:4:8"]]
- 00c5249c ["CALLIND", null, ["register:0:8"]]
+ 00c55dd8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c55dd8 ["INT_ADD", "register:40f0:8", ["const:c55dd8:8", "const:4:8"]]
+ 00c55dd8 ["CALLIND", null, ["register:0:8"]]
- 00c5249c bytes 00013fd6
+ 00c55dd8 bytes 00013fd6
- 00c524cc ["INT_ADD", "register:40f0:8", ["const:c524cc:8", "const:4:8"]]
- 00c524cc ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c55e08 ["INT_ADD", "register:40f0:8", ["const:c55e08:8", "const:4:8"]]
+ 00c55e08 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c524cc bytes c1230094
+ 00c55e08 bytes ba230094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e5ed19c081e3161f4801ed9ea421e71"></a>

### [`00c5251c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c5251c.md) → [`00c55e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55e58.md) FUN_00c55e58

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c52570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c5251c.md#insn-00c52570) · [`00c5258c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c5251c.md#insn-00c5258c) · [`00c525c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c5251c.md#insn-00c525c4)
- 新版 [`00c55eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55e58.md#insn-00c55eac) · [`00c55ec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55e58.md#insn-00c55ec8) · [`00c55f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55e58.md#insn-00c55f00)

~~~diff
- 00c52570 ["INT_ADD", "register:40f0:8", ["const:c52570:8", "const:4:8"]]
- 00c52570 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c55eac ["INT_ADD", "register:40f0:8", ["const:c55eac:8", "const:4:8"]]
+ 00c55eac ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c52570 bytes 98230094
+ 00c55eac bytes 91230094
- 00c5258c ["INT_ADD", "register:40f0:8", ["const:c5258c:8", "const:4:8"]]
- 00c5258c ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c55ec8 ["INT_ADD", "register:40f0:8", ["const:c55ec8:8", "const:4:8"]]
+ 00c55ec8 ["CALL", null, ["callee:00c5cc50:8"]]
- 00c5258c bytes 691b0094
+ 00c55ec8 bytes 621b0094
- 00c525c4 ["INT_ADD", "register:40f0:8", ["const:c525c4:8", "const:4:8"]]
- 00c525c4 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c55f00 ["INT_ADD", "register:40f0:8", ["const:c55f00:8", "const:4:8"]]
+ 00c55f00 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c525c4 bytes 83230094
+ 00c55f00 bytes 7c230094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f1ce9b349a18efc72c8083a79bbe15f"></a>

### [`00c52684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52684.md) → [`00c55fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55fc0.md) FUN_00c55fc0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c52710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52684.md#insn-00c52710) · [`00c52738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52684.md#insn-00c52738) · [`00c52768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52684.md#insn-00c52768)
- 新版 [`00c5604c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55fc0.md#insn-00c5604c) · [`00c56074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55fc0.md#insn-00c56074) · [`00c560a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55fc0.md#insn-00c560a4)

~~~diff
- 00c52710 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c52710 ["INT_ADD", "register:40f0:8", ["const:c52710:8", "const:4:8"]]
- 00c52710 ["CALLIND", null, ["register:0:8"]]
+ 00c5604c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c5604c ["INT_ADD", "register:40f0:8", ["const:c5604c:8", "const:4:8"]]
+ 00c5604c ["CALLIND", null, ["register:0:8"]]
- 00c52710 bytes 00013fd6
+ 00c5604c bytes 00013fd6
- 00c52738 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c52738 ["INT_ADD", "register:40f0:8", ["const:c52738:8", "const:4:8"]]
- 00c52738 ["CALLIND", null, ["register:0:8"]]
+ 00c56074 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c56074 ["INT_ADD", "register:40f0:8", ["const:c56074:8", "const:4:8"]]
+ 00c56074 ["CALLIND", null, ["register:0:8"]]
- 00c52738 bytes 00013fd6
+ 00c56074 bytes 00013fd6
- 00c52768 ["INT_ADD", "register:40f0:8", ["const:c52768:8", "const:4:8"]]
- 00c52768 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c560a4 ["INT_ADD", "register:40f0:8", ["const:c560a4:8", "const:4:8"]]
+ 00c560a4 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c52768 bytes 1a230094
+ 00c560a4 bytes 13230094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21d5535ce4c9bf304fdc2eb438d35a8c"></a>

### [`00c529c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c529c4.md) → [`00c56300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56300.md) FUN_00c56300

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c52a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c529c4.md#insn-00c52a60) · [`00c52a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c529c4.md#insn-00c52a90) · [`00c52ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c529c4.md#insn-00c52ac0)
- 新版 [`00c5639c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56300.md#insn-00c5639c) · [`00c563cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56300.md#insn-00c563cc) · [`00c563fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56300.md#insn-00c563fc)

~~~diff
- 00c52a60 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c52a60 ["INT_ADD", "register:40f0:8", ["const:c52a60:8", "const:4:8"]]
- 00c52a60 ["CALLIND", null, ["register:0:8"]]
+ 00c5639c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c5639c ["INT_ADD", "register:40f0:8", ["const:c5639c:8", "const:4:8"]]
+ 00c5639c ["CALLIND", null, ["register:0:8"]]
- 00c52a60 bytes 00013fd6
+ 00c5639c bytes 00013fd6
- 00c52a90 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c52a90 ["INT_ADD", "register:40f0:8", ["const:c52a90:8", "const:4:8"]]
- 00c52a90 ["CALLIND", null, ["register:0:8"]]
+ 00c563cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c563cc ["INT_ADD", "register:40f0:8", ["const:c563cc:8", "const:4:8"]]
+ 00c563cc ["CALLIND", null, ["register:0:8"]]
- 00c52a90 bytes 00013fd6
+ 00c563cc bytes 00013fd6
- 00c52ac0 ["INT_ADD", "register:40f0:8", ["const:c52ac0:8", "const:4:8"]]
- 00c52ac0 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c563fc ["INT_ADD", "register:40f0:8", ["const:c563fc:8", "const:4:8"]]
+ 00c563fc ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c52ac0 bytes 44220094
+ 00c563fc bytes 3d220094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8283affc7937f9df30e38e9eadea7319"></a>

### [`00c52d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52d60.md) → [`00c5669c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c5669c.md) FUN_00c5669c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c52e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52e88.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c567c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c567c4.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c52d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52d60.md#insn-00c52d8c) · [`00c52dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52d60.md#insn-00c52dbc) · [`00c52dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52d60.md#insn-00c52dec)
- 新版 [`00c566c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c5669c.md#insn-00c566c8) · [`00c566f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c5669c.md#insn-00c566f8) · [`00c56728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c5669c.md#insn-00c56728)

~~~diff
- 00c52d8c ["INT_ADD", "register:40f0:8", ["const:c52d8c:8", "const:4:8"]]
- 00c52d8c ["CALL", null, ["callee:00c567c4:8"]]
+ 00c566c8 ["INT_ADD", "register:40f0:8", ["const:c566c8:8", "const:4:8"]]
+ 00c566c8 ["CALL", null, ["callee:00c567c4:8"]]
- 00c52d8c bytes 3f000094
+ 00c566c8 bytes 3f000094
- 00c52dbc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c52dbc ["INT_ADD", "register:40f0:8", ["const:c52dbc:8", "const:4:8"]]
- 00c52dbc ["CALLIND", null, ["register:0:8"]]
+ 00c566f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c566f8 ["INT_ADD", "register:40f0:8", ["const:c566f8:8", "const:4:8"]]
+ 00c566f8 ["CALLIND", null, ["register:0:8"]]
- 00c52dbc bytes 00013fd6
+ 00c566f8 bytes 00013fd6
- 00c52dec ["COPY", "register:0:8", ["register:4040:8"]]
- 00c52dec ["INT_ADD", "register:40f0:8", ["const:c52dec:8", "const:4:8"]]
- 00c52dec ["CALLIND", null, ["register:0:8"]]
+ 00c56728 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c56728 ["INT_ADD", "register:40f0:8", ["const:c56728:8", "const:4:8"]]
+ 00c56728 ["CALLIND", null, ["register:0:8"]]
- 00c52dec bytes 00013fd6
+ 00c56728 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b00fad615e6262d4411243d9315c60fe"></a>

### [`00c53034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53034.md) → [`00c56970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56970.md) _ZnwmRKSt9nothrow_t

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5bb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb80.md) · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00c5f4a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4a0.md) · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c53040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53034.md#insn-00c53040)
- 新版 [`00c5697c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56970.md#insn-00c5697c)

~~~diff
- 00c53040 ["INT_ADD", "register:40f0:8", ["const:c53040:8", "const:4:8"]]
- 00c53040 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00c5697c ["INT_ADD", "register:40f0:8", ["const:c5697c:8", "const:4:8"]]
+ 00c5697c ["CALL", null, ["callee:00c5cae0:8"]]
- 00c53040 bytes 60180094
+ 00c5697c bytes 59180094
~~~


<a id="compare-4e0daf260c9cb44f603a4dbfd0a6e6e5"></a>

### [`00c53064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53064.md) → [`00c569a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c569a0.md) _ZnamRKSt9nothrow_t

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5d180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d180.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c60aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60aa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c53070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53064.md#insn-00c53070)
- 新版 [`00c569ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c569a0.md#insn-00c569ac)

~~~diff
- 00c53070 ["INT_ADD", "register:40f0:8", ["const:c53070:8", "const:4:8"]]
- 00c53070 ["CALL", null, ["callee:00c60aa0:8"]]
+ 00c569ac ["INT_ADD", "register:40f0:8", ["const:c569ac:8", "const:4:8"]]
+ 00c569ac ["CALL", null, ["callee:00c60aa0:8"]]
- 00c53070 bytes 44280094
+ 00c569ac bytes 3d280094
~~~


<a id="compare-f762d8831416e339ea5d4db837700db3"></a>

### [`00c530c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c530c4.md) → [`00c56a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56a00.md) _ZnwmSt11align_val_tRKSt9nothrow_t

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c601f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c601f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c63b10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c530d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c530c4.md#insn-00c530d0)
- 新版 [`00c56a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56a00.md#insn-00c56a0c)

~~~diff
- 00c530d0 ["INT_ADD", "register:40f0:8", ["const:c530d0:8", "const:4:8"]]
- 00c530d0 ["CALL", null, ["callee:00c63b10:8"]]
+ 00c56a0c ["INT_ADD", "register:40f0:8", ["const:c56a0c:8", "const:4:8"]]
+ 00c56a0c ["CALL", null, ["callee:00c63b10:8"]]
- 00c530d0 bytes 48340094
+ 00c56a0c bytes 41340094
~~~


<a id="compare-2a3b7d185a337ce16d6d33403f301225"></a>

### [`00c530f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c530f4.md) → [`00c56a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56a30.md) _ZnamSt11align_val_tRKSt9nothrow_t

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c60210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60210.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c63b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c53100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c530f4.md#insn-00c53100)
- 新版 [`00c56a3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56a30.md#insn-00c56a3c)

~~~diff
- 00c53100 ["INT_ADD", "register:40f0:8", ["const:c53100:8", "const:4:8"]]
- 00c53100 ["CALL", null, ["callee:00c63b30:8"]]
+ 00c56a3c ["INT_ADD", "register:40f0:8", ["const:c56a3c:8", "const:4:8"]]
+ 00c56a3c ["CALL", null, ["callee:00c63b30:8"]]
- 00c53100 bytes 44340094
+ 00c56a3c bytes 3d340094
~~~


<a id="compare-a6f9e2cdf3180f4e8e6dec56cf502eb0"></a>

### [`00c5318c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5318c.md) → [`00c56ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56ac8.md) __cxa_allocate_exception

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) · 呼出先 3件 [`00c53958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53958.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 1件 [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) · 呼出先 3件 [`00c57294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57294.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c531a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5318c.md#insn-00c531a4) · [`00c531bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5318c.md#insn-00c531bc) · [`00c531d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5318c.md#insn-00c531d4)
- 新版 [`00c56ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56ac8.md#insn-00c56ae0) · [`00c56af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56ac8.md#insn-00c56af8) · [`00c56b10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56ac8.md#insn-00c56b10)

~~~diff
- 00c531a4 ["INT_ADD", "register:40f0:8", ["const:c531a4:8", "const:4:8"]]
- 00c531a4 ["CALL", null, ["callee:00c57294:8"]]
+ 00c56ae0 ["INT_ADD", "register:40f0:8", ["const:c56ae0:8", "const:4:8"]]
+ 00c56ae0 ["CALL", null, ["callee:00c57294:8"]]
- 00c531a4 bytes ed010094
+ 00c56ae0 bytes ed010094
- 00c531bc ["INT_ADD", "register:40f0:8", ["const:c531bc:8", "const:4:8"]]
- 00c531bc ["CALL", null, ["callee:00c5cce0:8"]]
+ 00c56af8 ["INT_ADD", "register:40f0:8", ["const:c56af8:8", "const:4:8"]]
+ 00c56af8 ["CALL", null, ["callee:00c5cce0:8"]]
- 00c531bc bytes 81180094
+ 00c56af8 bytes 7a180094
- 00c531d4 ["INT_ADD", "register:40f0:8", ["const:c531d4:8", "const:4:8"]]
- 00c531d4 ["CALL", null, ["callee:00c5cc70:8"]]
+ 00c56b10 ["INT_ADD", "register:40f0:8", ["const:c56b10:8", "const:4:8"]]
+ 00c56b10 ["CALL", null, ["callee:00c5cc70:8"]]
- 00c531d4 bytes 5f180094
+ 00c56b10 bytes 58180094
~~~


<a id="compare-313a125189d4a544135cfbaad5acf08d"></a>

### [`00c531dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c531dc.md) → [`00c56b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56b18.md) __cxa_begin_catch

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59340.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c600c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600c0.md)
- 新版 呼出元 1件 [`00c5cc60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc60.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c639e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c531f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c531dc.md#insn-00c531f0) · [`00c53270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c531dc.md#insn-00c53270)
- 新版 [`00c56b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56b18.md#insn-00c56b2c) · [`00c56bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56b18.md#insn-00c56bac)

~~~diff
- 00c531f0 ["INT_ADD", "register:40f0:8", ["const:c531f0:8", "const:4:8"]]
- 00c531f0 ["CALL", null, ["callee:00c639e0:8"]]
+ 00c56b2c ["INT_ADD", "register:40f0:8", ["const:c56b2c:8", "const:4:8"]]
+ 00c56b2c ["CALL", null, ["callee:00c639e0:8"]]
- 00c531f0 bytes b4330094
+ 00c56b2c bytes ad330094
- 00c53270 ["INT_ADD", "register:40f0:8", ["const:c53270:8", "const:4:8"]]
- 00c53270 ["CALL", null, ["callee:00c5cc70:8"]]
+ 00c56bac ["INT_ADD", "register:40f0:8", ["const:c56bac:8", "const:4:8"]]
+ 00c56bac ["CALL", null, ["callee:00c5cc70:8"]]
- 00c53270 bytes 38180094
+ 00c56bac bytes 31180094
~~~


<a id="compare-7cd81e66c9e33c47781779ece9527ed1"></a>

### [`00c53374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53374.md) → [`00c56cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56cb0.md) __cxa_allocate_dependent_exception

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c53958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53958.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c57294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57294.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c53384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53374.md#insn-00c53384) · [`00c533ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53374.md#insn-00c533ac)
- 新版 [`00c56cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56cb0.md#insn-00c56cc0) · [`00c56ce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56cb0.md#insn-00c56ce8)

~~~diff
- 00c53384 ["INT_ADD", "register:40f0:8", ["const:c53384:8", "const:4:8"]]
- 00c53384 ["CALL", null, ["callee:00c57294:8"]]
+ 00c56cc0 ["INT_ADD", "register:40f0:8", ["const:c56cc0:8", "const:4:8"]]
+ 00c56cc0 ["CALL", null, ["callee:00c57294:8"]]
- 00c53384 bytes 75010094
+ 00c56cc0 bytes 75010094
- 00c533ac ["INT_ADD", "register:40f0:8", ["const:c533ac:8", "const:4:8"]]
- 00c533ac ["CALL", null, ["callee:00c5cc70:8"]]
+ 00c56ce8 ["INT_ADD", "register:40f0:8", ["const:c56ce8:8", "const:4:8"]]
+ 00c56ce8 ["CALL", null, ["callee:00c5cc70:8"]]
- 00c533ac bytes e9170094
+ 00c56ce8 bytes e2170094
~~~


<a id="compare-fc19c600fedd000f797f940eb562ff81"></a>

### [`00c533b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c533b8.md) → [`00c56cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56cf4.md) __cxa_throw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) · 呼出先 4件 [`00c53414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53414.md) [`00c55050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md) [`00c59660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59660.md) [`00c600c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600c0.md)
- 新版 呼出元 1件 [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) · 呼出先 4件 [`00c56d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56d50.md) [`00c58980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58980.md) [`00c5cf80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf80.md) [`00c639e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c533d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c533b8.md#insn-00c533d8) · [`00c533f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c533b8.md#insn-00c533f4) · [`00c53408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c533b8.md#insn-00c53408)
- 新版 [`00c56d14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56cf4.md#insn-00c56d14) · [`00c56d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56cf4.md#insn-00c56d30) · [`00c56d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56cf4.md#insn-00c56d44)

~~~diff
- 00c533d8 ["INT_ADD", "register:40f0:8", ["const:c533d8:8", "const:4:8"]]
- 00c533d8 ["CALL", null, ["callee:00c639e0:8"]]
+ 00c56d14 ["INT_ADD", "register:40f0:8", ["const:c56d14:8", "const:4:8"]]
+ 00c56d14 ["CALL", null, ["callee:00c639e0:8"]]
- 00c533d8 bytes 3a330094
+ 00c56d14 bytes 33330094
- 00c533f4 ["INT_ADD", "register:40f0:8", ["const:c533f4:8", "const:4:8"]]
- 00c533f4 ["CALL", null, ["callee:00c5cf80:8"]]
+ 00c56d30 ["INT_ADD", "register:40f0:8", ["const:c56d30:8", "const:4:8"]]
+ 00c56d30 ["CALL", null, ["callee:00c5cf80:8"]]
- 00c533f4 bytes 9b180094
+ 00c56d30 bytes 94180094
- 00c53408 ["INT_ADD", "register:40f0:8", ["const:c53408:8", "const:4:8"]]
- 00c53408 ["CALL", null, ["callee:00c58980:8"]]
+ 00c56d44 ["INT_ADD", "register:40f0:8", ["const:c56d44:8", "const:4:8"]]
+ 00c56d44 ["CALL", null, ["callee:00c58980:8"]]
- 00c53408 bytes 12070094
+ 00c56d44 bytes 0f070094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-503311abd7c5ae2104da4aef39a64361"></a>

### [`00c53414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53414.md) → [`00c56d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56d50.md) FUN_00c56d50

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c533b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c533b8.md) · 呼出先 2件 [`00c38bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md) [`00c59340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59340.md)
- 新版 呼出元 1件 [`00c56cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56cf4.md) · 呼出先 2件 [`00c3c530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c530.md) [`00c5cc60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c5342c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53414.md#insn-00c5342c) · [`00c53434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53414.md#insn-00c53434)
- 新版 [`00c56d68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56d50.md#insn-00c56d68) · [`00c56d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56d50.md#insn-00c56d70)

~~~diff
- 00c5342c ["INT_ADD", "register:40f0:8", ["const:c5342c:8", "const:4:8"]]
- 00c5342c ["CALL", null, ["callee:00c5cc60:8"]]
+ 00c56d68 ["INT_ADD", "register:40f0:8", ["const:c56d68:8", "const:4:8"]]
+ 00c56d68 ["CALL", null, ["callee:00c5cc60:8"]]
- 00c5342c bytes c5170094
+ 00c56d68 bytes be170094
- 00c53434 ["INT_ADD", "register:40f0:8", ["const:c53434:8", "const:4:8"]]
- 00c53434 ["CALL", null, ["callee:00c3c530:8"]]
+ 00c56d70 ["INT_ADD", "register:40f0:8", ["const:c56d70:8", "const:4:8"]]
+ 00c56d70 ["CALL", null, ["callee:00c3c530:8"]]
- 00c53434 bytes f095ff97
+ 00c56d70 bytes f095ff97
~~~


<a id="compare-fe5b9784833bfa02e08ccd37c10e6521"></a>

### [`00c5358c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5358c.md) → [`00c56ec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56ec8.md) __cxa_current_exception_type

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c600d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c639f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c53598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5358c.md#insn-00c53598)
- 新版 [`00c56ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56ec8.md#insn-00c56ed4)

~~~diff
- 00c53598 ["INT_ADD", "register:40f0:8", ["const:c53598:8", "const:4:8"]]
- 00c53598 ["CALL", null, ["callee:00c639f0:8"]]
+ 00c56ed4 ["INT_ADD", "register:40f0:8", ["const:c56ed4:8", "const:4:8"]]
+ 00c56ed4 ["CALL", null, ["callee:00c639f0:8"]]
- 00c53598 bytes ce320094
+ 00c56ed4 bytes c7320094
~~~


<a id="compare-89f07dc2f7670aed8a328b7673b2fbde"></a>

### [`00c535dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c535dc.md) → [`00c56f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56f18.md) __cxa_rethrow

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59830.md) · 呼出先 5件 [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`00c38bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md) [`00c55050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c600c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600c0.md)
- 新版 呼出元 1件 [`00c5d150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d150.md) · 呼出先 5件 [`004431dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004431dc.md) [`00c3c530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c530.md) [`00c58980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58980.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c639e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c535f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c535dc.md#insn-00c535f0) · [`00c535fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c535dc.md#insn-00c535fc) · [`00c53648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c535dc.md#insn-00c53648)
- 新版 [`00c56f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56f18.md#insn-00c56f2c) · [`00c56f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56f18.md#insn-00c56f38) · [`00c56f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56f18.md#insn-00c56f84)

~~~diff
- 00c535f0 ["INT_ADD", "register:40f0:8", ["const:c535f0:8", "const:4:8"]]
- 00c535f0 ["CALL", null, ["callee:00c639e0:8"]]
+ 00c56f2c ["INT_ADD", "register:40f0:8", ["const:c56f2c:8", "const:4:8"]]
+ 00c56f2c ["CALL", null, ["callee:00c639e0:8"]]
- 00c535f0 bytes b4320094
+ 00c56f2c bytes ad320094
- 00c535fc ["INT_ADD", "register:40f0:8", ["const:c535fc:8", "const:4:8"]]
- 00c535fc ["CALL", null, ["callee:00c5cc70:8"]]
+ 00c56f38 ["INT_ADD", "register:40f0:8", ["const:c56f38:8", "const:4:8"]]
+ 00c56f38 ["CALL", null, ["callee:00c5cc70:8"]]
- 00c535fc bytes 55170094
+ 00c56f38 bytes 4e170094
- 00c53648 ["INT_ADD", "register:40f0:8", ["const:c53648:8", "const:4:8"]]
- 00c53648 ["CALL", null, ["callee:00c58980:8"]]
+ 00c56f84 ["INT_ADD", "register:40f0:8", ["const:c56f84:8", "const:4:8"]]
+ 00c56f84 ["CALL", null, ["callee:00c58980:8"]]
- 00c53648 bytes 82060094
+ 00c56f84 bytes 7f060094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2f14780ad3bb79eade4bea1098e9df5"></a>

### [`00c536c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c536c0.md) → [`00c56ffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56ffc.md) __cxa_increment_exception_refcount

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f250.md) · 呼出先 1件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c62b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b70.md) · 呼出先 1件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c536dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c536c0.md#insn-00c536dc)
- 新版 [`00c57018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56ffc.md#insn-00c57018)

~~~diff
- 00c536dc ["INT_ADD", "register:40f0:8", ["const:c536dc:8", "const:4:8"]]
- 00c536dc ["CALL", null, ["callee:00c58950:8"]]
+ 00c57018 ["INT_ADD", "register:40f0:8", ["const:c57018:8", "const:4:8"]]
+ 00c57018 ["CALL", null, ["callee:00c58950:8"]]
- 00c536dc bytes 51060094
+ 00c57018 bytes 4e060094
~~~


<a id="compare-0f1bf6a7a2ab2e2a51768c5d301402d8"></a>

### [`00c536ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c536ec.md) → [`00c57028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57028.md) __cxa_current_primary_exception

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f270.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c600d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600d0.md)
- 新版 呼出元 1件 [`00c62b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b90.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c639f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c536fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c536ec.md#insn-00c536fc) · [`00c53748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c536ec.md#insn-00c53748)
- 新版 [`00c57038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57028.md#insn-00c57038) · [`00c57084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57028.md#insn-00c57084)

~~~diff
- 00c536fc ["INT_ADD", "register:40f0:8", ["const:c536fc:8", "const:4:8"]]
- 00c536fc ["CALL", null, ["callee:00c639f0:8"]]
+ 00c57038 ["INT_ADD", "register:40f0:8", ["const:c57038:8", "const:4:8"]]
+ 00c57038 ["CALL", null, ["callee:00c639f0:8"]]
- 00c536fc bytes 75320094
+ 00c57038 bytes 6e320094
- 00c53748 ["INT_ADD", "register:40f0:8", ["const:c53748:8", "const:4:8"]]
- 00c53748 ["CALL", null, ["callee:00c58950:8"]]
+ 00c57084 ["INT_ADD", "register:40f0:8", ["const:c57084:8", "const:4:8"]]
+ 00c57084 ["CALL", null, ["callee:00c58950:8"]]
- 00c53748 bytes 36060094
+ 00c57084 bytes 33060094
~~~


<a id="compare-c4e1cb7c7e238ff2077e15b8213e1974"></a>

### [`00c53900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53900.md) → [`00c5723c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c5723c.md) __cxa_uncaught_exception

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c600d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c639f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c5390c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53900.md#insn-00c5390c)
- 新版 [`00c57248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c5723c.md#insn-00c57248)

~~~diff
- 00c5390c ["INT_ADD", "register:40f0:8", ["const:c5390c:8", "const:4:8"]]
- 00c5390c ["CALL", null, ["callee:00c639f0:8"]]
+ 00c57248 ["INT_ADD", "register:40f0:8", ["const:c57248:8", "const:4:8"]]
+ 00c57248 ["CALL", null, ["callee:00c639f0:8"]]
- 00c5390c bytes f1310094
+ 00c57248 bytes ea310094
~~~


<a id="compare-89f4feb09f2c24eab66e78ccf5f1e23e"></a>

### [`00c53930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53930.md) → [`00c5726c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c5726c.md) __cxa_uncaught_exceptions

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f230.md) · 呼出先 1件 [`00c600d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600d0.md)
- 新版 呼出元 1件 [`00c62b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b50.md) · 呼出先 1件 [`00c639f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c5393c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53930.md#insn-00c5393c)
- 新版 [`00c57278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c5726c.md#insn-00c57278)

~~~diff
- 00c5393c ["INT_ADD", "register:40f0:8", ["const:c5393c:8", "const:4:8"]]
- 00c5393c ["CALL", null, ["callee:00c639f0:8"]]
+ 00c57278 ["INT_ADD", "register:40f0:8", ["const:c57278:8", "const:4:8"]]
+ 00c57278 ["CALL", null, ["callee:00c639f0:8"]]
- 00c5393c bytes e5310094
+ 00c57278 bytes de310094
~~~


<a id="compare-28a5fc9fa939673063c5d8e7fbaa10d1"></a>

### [`00c53958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53958.md) → [`00c57294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57294.md) FUN_00c57294

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00c5318c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5318c.md) [`00c53374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53374.md) [`00c5376c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5376c.md) · 呼出先 2件 [`00c539a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c539a4.md) [`00c60200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60200.md)
- 新版 呼出元 3件 [`00c56ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56ac8.md) [`00c56cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56cb0.md) [`00c570a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c570a8.md) · 呼出先 2件 [`00c572e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c572e0.md) [`00c63b20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c53980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53958.md#insn-00c53980) · [`00c53990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53958.md#insn-00c53990)
- 新版 [`00c572bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57294.md#insn-00c572bc) · [`00c572cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57294.md#insn-00c572cc)

~~~diff
- 00c53980 ["INT_ADD", "register:40f0:8", ["const:c53980:8", "const:4:8"]]
- 00c53980 ["CALL", null, ["callee:00c63b20:8"]]
+ 00c572bc ["INT_ADD", "register:40f0:8", ["const:c572bc:8", "const:4:8"]]
+ 00c572bc ["CALL", null, ["callee:00c63b20:8"]]
- 00c53980 bytes 20320094
+ 00c572bc bytes 19320094
- 00c53990 ["INT_ADD", "register:40f0:8", ["const:c53990:8", "const:4:8"]]
- 00c53990 ["CALL", null, ["callee:00c572e0:8"]]
+ 00c572cc ["INT_ADD", "register:40f0:8", ["const:c572cc:8", "const:4:8"]]
+ 00c572cc ["CALL", null, ["callee:00c572e0:8"]]
- 00c53990 bytes 05000094
+ 00c572cc bytes 05000094
~~~


<a id="compare-d225509ec3da4e4b6ff3a74b4bf35631"></a>

### [`00c54414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54414.md) → [`00c57d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57d50.md) FUN_00c57d50

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00c53c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53c5c.md) [`00c541f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c541f8.md) [`00c545bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c545bc.md) · 呼出先 1件 [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 3件 [`00c57598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57598.md) [`00c57b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57b34.md) [`00c57ef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57ef8.md) · 呼出先 1件 [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c545b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54414.md#insn-00c545b4) · [`00c545b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54414.md#insn-00c545b8)
- 新版 [`00c57ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57d50.md#insn-00c57ef0) · [`00c57ef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57d50.md#insn-00c57ef4)

~~~diff
- 00c545b4 ["INT_ADD", "register:40f0:8", ["const:c545b4:8", "const:4:8"]]
- 00c545b4 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00c57ef0 ["INT_ADD", "register:40f0:8", ["const:c57ef0:8", "const:4:8"]]
+ 00c57ef0 ["CALL", null, ["callee:00c5fd90:8"]]
- 00c545b4 bytes af1f0094
+ 00c57ef0 bytes a81f0094
- 00c545b8 ["INT_ADD", "register:40f0:8", ["const:c545b8:8", "const:4:8"]]
- 00c545b8 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00c57ef4 ["INT_ADD", "register:40f0:8", ["const:c57ef4:8", "const:4:8"]]
+ 00c57ef4 ["CALL", null, ["callee:00c5fd90:8"]]
- 00c545b8 bytes ae1f0094
+ 00c57ef4 bytes a71f0094
~~~


<a id="compare-74c720b910719ef7383b360d113d9175"></a>

### [`00c55050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md) → [`00c58980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58980.md) FUN_00c58980

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00c533b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c533b8.md) [`00c535dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c535dc.md) [`00c5376c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5376c.md) · 呼出先 6件 [`00c55148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md) [`00c554c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c554c0.md) [`00c55568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55568.md) [`00c556d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556d0.md) [`00c556f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556f8.md)
- 新版 呼出元 3件 [`00c56cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56cf4.md) [`00c56f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56f18.md) [`00c570a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c570a8.md) · 呼出先 6件 [`00c58a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58a78.md) [`00c58df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58df0.md) [`00c58e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58e98.md) [`00c59000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59000.md) [`00c59028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59028.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c5506c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md#insn-00c5506c) · [`00c5507c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md#insn-00c5507c) · [`00c55084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md#insn-00c55084)
- 新版 [`00c5899c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58980.md#insn-00c5899c) · [`00c589ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58980.md#insn-00c589ac) · [`00c589b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58980.md#insn-00c589b4)

~~~diff
- 00c5506c ["INT_ADD", "register:40f0:8", ["const:c5506c:8", "const:4:8"]]
- 00c5506c ["CALL", null, ["callee:00c5c898:8"]]
+ 00c5899c ["INT_ADD", "register:40f0:8", ["const:c5899c:8", "const:4:8"]]
+ 00c5899c ["CALL", null, ["callee:00c5c898:8"]]
- 00c5506c bytes bf0f0094
+ 00c5899c bytes bf0f0094
- 00c5507c ["INT_ADD", "register:40f0:8", ["const:c5507c:8", "const:4:8"]]
- 00c5507c ["CALL", null, ["callee:00c58df0:8"]]
+ 00c589ac ["INT_ADD", "register:40f0:8", ["const:c589ac:8", "const:4:8"]]
+ 00c589ac ["CALL", null, ["callee:00c58df0:8"]]
- 00c5507c bytes 11010094
+ 00c589ac bytes 11010094
- 00c55084 ["INT_ADD", "register:40f0:8", ["const:c55084:8", "const:4:8"]]
- 00c55084 ["CALL", null, ["callee:00c59000:8"]]
+ 00c589b4 ["INT_ADD", "register:40f0:8", ["const:c589b4:8", "const:4:8"]]
+ 00c589b4 ["CALL", null, ["callee:00c59000:8"]]
- 00c55084 bytes 93010094
+ 00c589b4 bytes 93010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-707a43fed06b2690be067b4bcd2e3175"></a>

### [`00c55300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55300.md) → [`00c58c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58c30.md) FUN_00c58c30

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) · 呼出先 4件 [`00c554c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c554c0.md) [`00c556e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556e4.md) [`00c556f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556f8.md) [`00c55738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55738.md)
- 新版 呼出元 1件 [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) · 呼出先 4件 [`00c58df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58df0.md) [`00c59014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59014.md) [`00c59028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59028.md) [`00c59068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59068.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c55330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55300.md#insn-00c55330) · [`00c55338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55300.md#insn-00c55338) · [`00c5535c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55300.md#insn-00c5535c)
- 新版 [`00c58c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58c30.md#insn-00c58c60) · [`00c58c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58c30.md#insn-00c58c68) · [`00c58c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58c30.md#insn-00c58c8c)

~~~diff
- 00c55330 ["INT_ADD", "register:40f0:8", ["const:c55330:8", "const:4:8"]]
- 00c55330 ["CALL", null, ["callee:00c58df0:8"]]
+ 00c58c60 ["INT_ADD", "register:40f0:8", ["const:c58c60:8", "const:4:8"]]
+ 00c58c60 ["CALL", null, ["callee:00c58df0:8"]]
- 00c55330 bytes 64000094
+ 00c58c60 bytes 64000094
- 00c55338 ["INT_ADD", "register:40f0:8", ["const:c55338:8", "const:4:8"]]
- 00c55338 ["CALL", null, ["callee:00c59014:8"]]
+ 00c58c68 ["INT_ADD", "register:40f0:8", ["const:c58c68:8", "const:4:8"]]
+ 00c58c68 ["CALL", null, ["callee:00c59014:8"]]
- 00c55338 bytes eb000094
+ 00c58c68 bytes eb000094
- 00c5535c ["COPY", "register:0:8", ["register:4098:8"]]
- 00c5535c ["INT_ADD", "register:40f0:8", ["const:c5535c:8", "const:4:8"]]
- 00c5535c ["CALLIND", null, ["register:0:8"]]
+ 00c58c8c ["COPY", "register:0:8", ["register:4098:8"]]
+ 00c58c8c ["INT_ADD", "register:40f0:8", ["const:c58c8c:8", "const:4:8"]]
+ 00c58c8c ["CALLIND", null, ["register:0:8"]]
- 00c5535c bytes 60023fd6
+ 00c58c8c bytes 60023fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01d475004bf44870dea70f3fc2b4db97"></a>

### [`00c553f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c553f4.md) → [`00c58d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58d24.md) FUN_00c58d24

採用 · 移動量 `+0x3930` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c53c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53c5c.md) · 呼出先 1件 [`00c556f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556f8.md)
- 新版 呼出元 1件 [`00c57598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57598.md) · 呼出先 1件 [`00c59028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59028.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c55408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c553f4.md#insn-00c55408)
- 新版 [`00c58d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58d24.md#insn-00c58d38)

~~~diff
- 00c55408 ["INT_ADD", "register:40f0:8", ["const:c55408:8", "const:4:8"]]
- 00c55408 ["CALL", null, ["callee:00c59028:8"]]
+ 00c58d38 ["INT_ADD", "register:40f0:8", ["const:c58d38:8", "const:4:8"]]
+ 00c58d38 ["CALL", null, ["callee:00c59028:8"]]
- 00c55408 bytes bc000094
+ 00c58d38 bytes bc000094
~~~


<a id="compare-d16bdef7051c93667646b46190d01d70"></a>

### [`00c55428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55428.md) → [`00c58d58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58d58.md) FUN_00c58d58

採用 · 移動量 `+0x3930` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c53c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53c5c.md) · 呼出先 1件 [`00c556f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556f8.md)
- 新版 呼出元 1件 [`00c57598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57598.md) · 呼出先 1件 [`00c59028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59028.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c5543c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55428.md#insn-00c5543c)
- 新版 [`00c58d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58d58.md#insn-00c58d6c)

~~~diff
- 00c5543c ["INT_ADD", "register:40f0:8", ["const:c5543c:8", "const:4:8"]]
- 00c5543c ["CALL", null, ["callee:00c59028:8"]]
+ 00c58d6c ["INT_ADD", "register:40f0:8", ["const:c58d6c:8", "const:4:8"]]
+ 00c58d6c ["CALL", null, ["callee:00c59028:8"]]
- 00c5543c bytes af000094
+ 00c58d6c bytes af000094
~~~


<a id="compare-5369d14847f56e714459c217c4cd9205"></a>

### [`00c55480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55480.md) → [`00c58db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58db0.md) FUN_00c58db0

採用 · 移動量 `+0x3930` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c53c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53c5c.md) · 呼出先 1件 [`00c55568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55568.md)
- 新版 呼出元 1件 [`00c57598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57598.md) · 呼出先 1件 [`00c58e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58e98.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c55498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55480.md#insn-00c55498)
- 新版 [`00c58dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58db0.md#insn-00c58dc8)

~~~diff
- 00c55498 ["INT_ADD", "register:40f0:8", ["const:c55498:8", "const:4:8"]]
- 00c55498 ["CALL", null, ["callee:00c58e98:8"]]
+ 00c58dc8 ["INT_ADD", "register:40f0:8", ["const:c58dc8:8", "const:4:8"]]
+ 00c58dc8 ["CALL", null, ["callee:00c58e98:8"]]
- 00c55498 bytes 34000094
+ 00c58dc8 bytes 34000094
~~~


<a id="compare-33834db48ba67fc952cd3665eb0d6472"></a>

### [`00c55568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55568.md) → [`00c58e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58e98.md) FUN_00c58e98

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00c55050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md) [`00c55148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md) [`00c55480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55480.md) · 呼出先 0件 
- 新版 呼出元 3件 [`00c58980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58980.md) [`00c58a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58a78.md) [`00c58db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58db0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c55590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55568.md#insn-00c55590) · [`00c555a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55568.md#insn-00c555a8)
- 新版 [`00c58ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58e98.md#insn-00c58ec0) · [`00c58ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58e98.md#insn-00c58ed8)

~~~diff
- 00c55590 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c55590 ["INT_ADD", "register:40f0:8", ["const:c55590:8", "const:4:8"]]
- 00c55590 ["CALLIND", null, ["register:0:8"]]
+ 00c58ec0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c58ec0 ["INT_ADD", "register:40f0:8", ["const:c58ec0:8", "const:4:8"]]
+ 00c58ec0 ["CALLIND", null, ["register:0:8"]]
- 00c55590 bytes 00013fd6
+ 00c58ec0 bytes 00013fd6
- 00c555a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c555a8 ["INT_ADD", "register:40f0:8", ["const:c555a8:8", "const:4:8"]]
- 00c555a8 ["CALLIND", null, ["register:0:8"]]
+ 00c58ed8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c58ed8 ["INT_ADD", "register:40f0:8", ["const:c58ed8:8", "const:4:8"]]
+ 00c58ed8 ["CALLIND", null, ["register:0:8"]]
- 00c555a8 bytes 00013fd6
+ 00c58ed8 bytes 00013fd6
~~~


<a id="compare-3cdf49e51a65505dc8800cc6c247ecb5"></a>

### [`00c555e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c555e4.md) → [`00c58f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58f14.md) FUN_00c58f14

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c55478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55478.md) [`00c554b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c554b0.md) · 呼出先 0件 
- 新版 呼出元 2件 [`00c58da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58da8.md) [`00c58de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58de0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c55610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c555e4.md#insn-00c55610) · [`00c5562c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c555e4.md#insn-00c5562c) · [`00c55648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c555e4.md#insn-00c55648)
- 新版 [`00c58f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58f14.md#insn-00c58f40) · [`00c58f5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58f14.md#insn-00c58f5c) · [`00c58f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58f14.md#insn-00c58f78)

~~~diff
- 00c55610 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c55610 ["INT_ADD", "register:40f0:8", ["const:c55610:8", "const:4:8"]]
- 00c55610 ["CALLIND", null, ["register:0:8"]]
+ 00c58f40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c58f40 ["INT_ADD", "register:40f0:8", ["const:c58f40:8", "const:4:8"]]
+ 00c58f40 ["CALLIND", null, ["register:0:8"]]
- 00c55610 bytes 00013fd6
+ 00c58f40 bytes 00013fd6
- 00c5562c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c5562c ["INT_ADD", "register:40f0:8", ["const:c5562c:8", "const:4:8"]]
- 00c5562c ["CALLIND", null, ["register:0:8"]]
+ 00c58f5c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c58f5c ["INT_ADD", "register:40f0:8", ["const:c58f5c:8", "const:4:8"]]
+ 00c58f5c ["CALLIND", null, ["register:0:8"]]
- 00c5562c bytes 00013fd6
+ 00c58f5c bytes 00013fd6
- 00c55648 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c55648 ["INT_ADD", "register:40f0:8", ["const:c55648:8", "const:4:8"]]
- 00c55648 ["CALLIND", null, ["register:0:8"]]
+ 00c58f78 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c58f78 ["INT_ADD", "register:40f0:8", ["const:c58f78:8", "const:4:8"]]
+ 00c58f78 ["CALLIND", null, ["register:0:8"]]
- 00c55648 bytes 00013fd6
+ 00c58f78 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b5b48acecaf2e42acf55a6d3f62967b3"></a>

### [`00c556f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556f8.md) → [`00c59028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59028.md) FUN_00c59028

採用 · 移動量 `+0x3930` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`00c55050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md) [`00c55148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md) [`00c55300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55300.md) [`00c553f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c553f4.md) [`00c55428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55428.md) · 呼出先 0件 
- 新版 呼出元 5件 [`00c58980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58980.md) [`00c58a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58a78.md) [`00c58c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58c30.md) [`00c58d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58d24.md) [`00c58d58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58d58.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c55714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556f8.md#insn-00c55714)
- 新版 [`00c59044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59028.md#insn-00c59044)

~~~diff
- 00c55714 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c55714 ["INT_ADD", "register:40f0:8", ["const:c55714:8", "const:4:8"]]
- 00c55714 ["CALLIND", null, ["register:0:8"]]
+ 00c59044 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c59044 ["INT_ADD", "register:40f0:8", ["const:c59044:8", "const:4:8"]]
+ 00c59044 ["CALLIND", null, ["register:0:8"]]
- 00c55714 bytes 00013fd6
+ 00c59044 bytes 00013fd6
~~~


<a id="compare-d349440088baf91e2e08eb2334cfd027"></a>

### [`00c55738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55738.md) → [`00c59068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59068.md) FUN_00c59068

採用 · 移動量 `+0x3930` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c55148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md) [`00c55300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55300.md) · 呼出先 0件 
- 新版 呼出元 2件 [`00c58a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58a78.md) [`00c58c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58c30.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c5574c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55738.md#insn-00c5574c)
- 新版 [`00c5907c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59068.md#insn-00c5907c)

~~~diff
- 00c5574c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c5574c ["INT_ADD", "register:40f0:8", ["const:c5574c:8", "const:4:8"]]
- 00c5574c ["CALLIND", null, ["register:0:8"]]
+ 00c5907c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c5907c ["INT_ADD", "register:40f0:8", ["const:c5907c:8", "const:4:8"]]
+ 00c5907c ["CALLIND", null, ["register:0:8"]]
- 00c5574c bytes 00013fd6
+ 00c5907c bytes 00013fd6
~~~


<a id="compare-c8b6f64c0a9e6ceb274e51650e5e5369"></a>

### [`00c55e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55e10.md) → [`00c59740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59740.md) FUN_00c59740

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c561d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c561d0.md) [`00c562f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59b00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59b00.md) [`00c59c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59c20.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c55e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55e10.md#insn-00c55e54) · [`00c55e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55e10.md#insn-00c55e60) · [`00c55e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55e10.md#insn-00c55e98)
- 新版 [`00c59784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59740.md#insn-00c59784) · [`00c59790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59740.md#insn-00c59790) · [`00c597c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59740.md#insn-00c597c8)

~~~diff
- 00c55e54 ["INT_ADD", "register:40f0:8", ["const:c55e54:8", "const:4:8"]]
- 00c55e54 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00c59784 ["INT_ADD", "register:40f0:8", ["const:c59784:8", "const:4:8"]]
+ 00c59784 ["CALL", null, ["callee:00c5cce0:8"]]
- 00c55e54 bytes 5b0d0094
+ 00c59784 bytes 570d0094
- 00c55e60 ["INT_ADD", "register:40f0:8", ["const:c55e60:8", "const:4:8"]]
- 00c55e60 ["CALL", null, ["callee:00c59b00:8"]]
+ 00c59790 ["INT_ADD", "register:40f0:8", ["const:c59790:8", "const:4:8"]]
+ 00c59790 ["CALL", null, ["callee:00c59b00:8"]]
- 00c55e60 bytes dc000094
+ 00c59790 bytes dc000094
- 00c55e98 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c55e98 ["INT_ADD", "register:40f0:8", ["const:c55e98:8", "const:4:8"]]
- 00c55e98 ["CALLIND", null, ["register:0:8"]]
+ 00c597c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c597c8 ["INT_ADD", "register:40f0:8", ["const:c597c8:8", "const:4:8"]]
+ 00c597c8 ["CALLIND", null, ["register:0:8"]]
- 00c55e98 bytes 00013fd6
+ 00c597c8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a5236628672cab182f5dbd4050c75a3"></a>

### [`00c5882c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5882c.md) → [`00c5c15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c15c.md) FUN_00c5c15c

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c55f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55f88.md) · 呼出先 1件 [`00c5895c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5895c.md)
- 新版 呼出元 1件 [`00c598b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c598b8.md) · 呼出先 1件 [`00c5c28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c28c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c5893c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5882c.md#insn-00c5893c)
- 新版 [`00c5c26c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c15c.md#insn-00c5c26c)

~~~diff
- 00c5893c ["INT_ADD", "register:40f0:8", ["const:c5893c:8", "const:4:8"]]
- 00c5893c ["CALL", null, ["callee:00c5c28c:8"]]
+ 00c5c26c ["INT_ADD", "register:40f0:8", ["const:c5c26c:8", "const:4:8"]]
+ 00c5c26c ["CALL", null, ["callee:00c5c28c:8"]]
- 00c5893c bytes 08000094
+ 00c5c26c bytes 08000094
~~~


<a id="compare-32d201f77dc0c2070ce6bb762307ebb8"></a>

### [`00c58a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58a7c.md) → [`00c5c3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c3ac.md) FUN_00c5c3ac

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c58558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58558.md) · 呼出先 3件 [`00c558f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c558f0.md) [`00c57640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md) [`00c579cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md)
- 新版 呼出元 1件 [`00c5be88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5be88.md) · 呼出先 3件 [`00c59220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59220.md) [`00c5af70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5af70.md) [`00c5b2fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5b2fc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c58b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58a7c.md#insn-00c58b34) · [`00c58b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58a7c.md#insn-00c58b5c) · [`00c58b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58a7c.md#insn-00c58b7c)
- 新版 [`00c5c464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c3ac.md#insn-00c5c464) · [`00c5c48c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c3ac.md#insn-00c5c48c) · [`00c5c4ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c3ac.md#insn-00c5c4ac)

~~~diff
- 00c58b34 ["INT_ADD", "register:40f0:8", ["const:c58b34:8", "const:4:8"]]
- 00c58b34 ["CALL", null, ["callee:00c59220:8"]]
+ 00c5c464 ["INT_ADD", "register:40f0:8", ["const:c5c464:8", "const:4:8"]]
+ 00c5c464 ["CALL", null, ["callee:00c59220:8"]]
- 00c58b34 bytes 6ff3ff97
+ 00c5c464 bytes 6ff3ff97
- 00c58b5c ["INT_ADD", "register:40f0:8", ["const:c58b5c:8", "const:4:8"]]
- 00c58b5c ["CALL", null, ["callee:00c5af70:8"]]
+ 00c5c48c ["INT_ADD", "register:40f0:8", ["const:c5c48c:8", "const:4:8"]]
+ 00c5c48c ["CALL", null, ["callee:00c5af70:8"]]
- 00c58b5c bytes b9faff97
+ 00c5c48c bytes b9faff97
- 00c58b7c ["INT_ADD", "register:40f0:8", ["const:c58b7c:8", "const:4:8"]]
- 00c58b7c ["CALL", null, ["callee:00c5af70:8"]]
+ 00c5c4ac ["INT_ADD", "register:40f0:8", ["const:c5c4ac:8", "const:4:8"]]
+ 00c5c4ac ["CALL", null, ["callee:00c5af70:8"]]
- 00c58b7c bytes b1faff97
+ 00c5c4ac bytes b1faff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b874714d64d1d6b0b08dce664bd84bfa"></a>

### [`00c58c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58c44.md) → [`00c5c574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c574.md) FUN_00c5c574

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c58558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58558.md) · 呼出先 4件 [`00c55760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55760.md) [`00c57640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md) [`00c5895c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5895c.md) [`00c58dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58dac.md)
- 新版 呼出元 1件 [`00c5be88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5be88.md) · 呼出先 4件 [`00c59090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59090.md) [`00c5af70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5af70.md) [`00c5c28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c28c.md) [`00c5c6dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c6dc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c58c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58c44.md#insn-00c58c8c) · [`00c58ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58c44.md#insn-00c58ca4) · [`00c58ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58c44.md#insn-00c58ce8)
- 新版 [`00c5c5bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c574.md#insn-00c5c5bc) · [`00c5c5d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c574.md#insn-00c5c5d4) · [`00c5c618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c574.md#insn-00c5c618)

~~~diff
- 00c58c8c ["INT_ADD", "register:40f0:8", ["const:c58c8c:8", "const:4:8"]]
- 00c58c8c ["CALL", null, ["callee:00c5c28c:8"]]
+ 00c5c5bc ["INT_ADD", "register:40f0:8", ["const:c5c5bc:8", "const:4:8"]]
+ 00c5c5bc ["CALL", null, ["callee:00c5c28c:8"]]
- 00c58c8c bytes 34ffff97
+ 00c5c5bc bytes 34ffff97
- 00c58ca4 ["INT_ADD", "register:40f0:8", ["const:c58ca4:8", "const:4:8"]]
- 00c58ca4 ["CALL", null, ["callee:00c5c6dc:8"]]
+ 00c5c5d4 ["INT_ADD", "register:40f0:8", ["const:c5c5d4:8", "const:4:8"]]
+ 00c5c5d4 ["CALL", null, ["callee:00c5c6dc:8"]]
- 00c58ca4 bytes 42000094
+ 00c5c5d4 bytes 42000094
- 00c58ce8 ["INT_ADD", "register:40f0:8", ["const:c58ce8:8", "const:4:8"]]
- 00c58ce8 ["CALL", null, ["callee:00c5af70:8"]]
+ 00c5c618 ["INT_ADD", "register:40f0:8", ["const:c5c618:8", "const:4:8"]]
+ 00c5c618 ["CALL", null, ["callee:00c5af70:8"]]
- 00c58ce8 bytes 56faff97
+ 00c5c618 bytes 56faff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


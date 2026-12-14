# v16.0.4 → v16.1.0 · 要調査の変更候補 (20)

[一覧の目次](README.md)

<a id="compare-5222ffab16f97dba41de52c6aca2d3d8"></a>

### [`0086f140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086f/0086f140.md) → [`00871930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00871/00871930.md) FUN_00871930

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0086ea88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086e/0086ea88.md) · 呼出先 2件 [`00464b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00464/00464b0c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00871278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00871/00871278.md) · 呼出先 2件 [`00466d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00466/00466d3c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086f15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086f/0086f140.md#insn-0086f15c)
- 新版 [`0087194c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00871/00871930.md#insn-0087194c)

~~~diff
- 0086f15c ["INT_ADD", "register:40f0:8", ["const:86f15c:8", "const:4:8"]]
- 0086f15c ["CALL", null, ["callee:00466d3c:8"]]
+ 0087194c ["INT_ADD", "register:40f0:8", ["const:87194c:8", "const:4:8"]]
+ 0087194c ["CALL", null, ["callee:00466d3c:8"]]
- 0086f15c bytes 6cd6ef97
+ 0087194c bytes fcd4ef97
~~~


<a id="compare-6071e8ae7994af0d84eb0ac8c9df5e11"></a>

### [`00873d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00873/00873d58.md) → [`00876548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00876/00876548.md) FUN_00876548

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0087390c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00873/0087390c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`008760fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00876/008760fc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00873d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00873/00873d58.md#insn-00873d68)
- 新版 [`00876558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00876/00876548.md#insn-00876558)

~~~diff
- 00873d68 ["INT_ADD", "register:40f0:8", ["const:873d68:8", "const:4:8"]]
- 00873d68 ["CALL", null, ["callee:008760fc:8"]]
+ 00876558 ["INT_ADD", "register:40f0:8", ["const:876558:8", "const:4:8"]]
+ 00876558 ["CALL", null, ["callee:008760fc:8"]]
- 00873d68 bytes e9feff97
+ 00876558 bytes e9feff97
~~~


<a id="compare-d2e5b9f5feeb407c6258dc192701e89d"></a>

### [`008756f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/008756f8.md) → [`00877ee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00877/00877ee0.md) FUN_00877ee0

採用 · 移動量 `+0x27e8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00875714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/008756f8.md#insn-00875714) · [`00875734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/008756f8.md#insn-00875734)
- 新版 [`00877efc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00877/00877ee0.md#insn-00877efc) · [`00877f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00877/00877ee0.md#insn-00877f1c)

~~~diff
- 00875714 ["INT_ADD", "register:40f0:8", ["const:875714:8", "const:4:8"]]
- 00875714 ["CALL", null, ["callee:00c58950:8"]]
+ 00877efc ["INT_ADD", "register:40f0:8", ["const:877efc:8", "const:4:8"]]
+ 00877efc ["CALL", null, ["callee:00c58950:8"]]
- 00875714 bytes 437e0f94
+ 00877efc bytes 95820f94
- 00875734 ["COPY", "register:0:8", ["register:4040:8"]]
- 00875734 ["INT_ADD", "register:40f0:8", ["const:875734:8", "const:4:8"]]
- 00875734 ["CALLIND", null, ["register:0:8"]]
+ 00877f1c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00877f1c ["INT_ADD", "register:40f0:8", ["const:877f1c:8", "const:4:8"]]
+ 00877f1c ["CALLIND", null, ["register:0:8"]]
- 00875734 bytes 00013fd6
+ 00877f1c bytes 00013fd6
~~~


<a id="compare-6bcc4073d256b0c07f30c51a13ec2db1"></a>

### [`00875748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/00875748.md) → [`00877f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00877/00877f30.md) FUN_00877f30

採用 · 移動量 `+0x27e8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00875764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/00875748.md#insn-00875764) · [`00875784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/00875748.md#insn-00875784)
- 新版 [`00877f4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00877/00877f30.md#insn-00877f4c) · [`00877f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00877/00877f30.md#insn-00877f6c)

~~~diff
- 00875764 ["INT_ADD", "register:40f0:8", ["const:875764:8", "const:4:8"]]
- 00875764 ["CALL", null, ["callee:00c58950:8"]]
+ 00877f4c ["INT_ADD", "register:40f0:8", ["const:877f4c:8", "const:4:8"]]
+ 00877f4c ["CALL", null, ["callee:00c58950:8"]]
- 00875764 bytes 2f7e0f94
+ 00877f4c bytes 81820f94
- 00875784 ["COPY", "register:0:8", ["register:4040:8"]]
- 00875784 ["INT_ADD", "register:40f0:8", ["const:875784:8", "const:4:8"]]
- 00875784 ["CALLIND", null, ["register:0:8"]]
+ 00877f6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00877f6c ["INT_ADD", "register:40f0:8", ["const:877f6c:8", "const:4:8"]]
+ 00877f6c ["CALLIND", null, ["register:0:8"]]
- 00875784 bytes 00013fd6
+ 00877f6c bytes 00013fd6
~~~


<a id="compare-afe2ba31aa13075ca5c4cbf17e2b6490"></a>

### [`00875984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/00875984.md) → [`0087816c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/0087816c.md) FUN_0087816c

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00875a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/00875a54.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0087823c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/0087823c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008759c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/00875984.md#insn-008759c8) · [`008759d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/00875984.md#insn-008759d8) · [`00875a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/00875984.md#insn-00875a28)
- 新版 [`008781b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/0087816c.md#insn-008781b0) · [`008781c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/0087816c.md#insn-008781c0) · [`00878210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/0087816c.md#insn-00878210)

~~~diff
- 008759c8 ["INT_ADD", "register:40f0:8", ["const:8759c8:8", "const:4:8"]]
- 008759c8 ["CALL", null, ["callee:0087823c:8"]]
+ 008781b0 ["INT_ADD", "register:40f0:8", ["const:8781b0:8", "const:4:8"]]
+ 008781b0 ["CALL", null, ["callee:0087823c:8"]]
- 008759c8 bytes 23000094
+ 008781b0 bytes 23000094
- 008759d8 ["INT_ADD", "register:40f0:8", ["const:8759d8:8", "const:4:8"]]
- 008759d8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008781c0 ["INT_ADD", "register:40f0:8", ["const:8781c0:8", "const:4:8"]]
+ 008781c0 ["CALL", null, ["callee:00c5cb00:8"]]
- 008759d8 bytes 028e0f94
+ 008781c0 bytes 50920f94
- 00875a28 ["INT_ADD", "register:40f0:8", ["const:875a28:8", "const:4:8"]]
- 00875a28 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00878210 ["INT_ADD", "register:40f0:8", ["const:878210:8", "const:4:8"]]
+ 00878210 ["CALL", null, ["callee:00c5cb30:8"]]
- 00875a28 bytes fa8d0f94
+ 00878210 bytes 48920f94
~~~


<a id="compare-229d2e5e54999539e990c8b9e4b6022c"></a>

### [`00875c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/00875c04.md) → [`008783ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/008783ec.md) FUN_008783ec

採用 · 移動量 `+0x27e8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00875c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/00875c04.md#insn-00875c20) · [`00875c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/00875c04.md#insn-00875c40)
- 新版 [`00878408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/008783ec.md#insn-00878408) · [`00878428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/008783ec.md#insn-00878428)

~~~diff
- 00875c20 ["INT_ADD", "register:40f0:8", ["const:875c20:8", "const:4:8"]]
- 00875c20 ["CALL", null, ["callee:00c58950:8"]]
+ 00878408 ["INT_ADD", "register:40f0:8", ["const:878408:8", "const:4:8"]]
+ 00878408 ["CALL", null, ["callee:00c58950:8"]]
- 00875c20 bytes 007d0f94
+ 00878408 bytes 52810f94
- 00875c40 ["COPY", "register:0:8", ["register:4040:8"]]
- 00875c40 ["INT_ADD", "register:40f0:8", ["const:875c40:8", "const:4:8"]]
- 00875c40 ["CALLIND", null, ["register:0:8"]]
+ 00878428 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00878428 ["INT_ADD", "register:40f0:8", ["const:878428:8", "const:4:8"]]
+ 00878428 ["CALLIND", null, ["register:0:8"]]
- 00875c40 bytes 00013fd6
+ 00878428 bytes 00013fd6
~~~


<a id="compare-b4eb09813132fb0595697e86013e2130"></a>

### [`00875df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/00875df0.md) → [`008785d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/008785d8.md) FUN_008785d8

採用 · 移動量 `+0x27e8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00875a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/00875a54.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0087823c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/0087823c.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00875e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/00875df0.md#insn-00875e10) · [`00875e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/00875df0.md#insn-00875e24) · [`00875e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/00875df0.md#insn-00875e2c)
- 新版 [`008785f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/008785d8.md#insn-008785f8) · [`0087860c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/008785d8.md#insn-0087860c) · [`00878614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/008785d8.md#insn-00878614)

~~~diff
- 00875e10 ["INT_ADD", "register:40f0:8", ["const:875e10:8", "const:4:8"]]
- 00875e10 ["CALL", null, ["callee:00c58950:8"]]
+ 008785f8 ["INT_ADD", "register:40f0:8", ["const:8785f8:8", "const:4:8"]]
+ 008785f8 ["CALL", null, ["callee:00c58950:8"]]
- 00875e10 bytes 847c0f94
+ 008785f8 bytes d6800f94
- 00875e24 ["COPY", "register:0:8", ["register:4040:8"]]
- 00875e24 ["INT_ADD", "register:40f0:8", ["const:875e24:8", "const:4:8"]]
- 00875e24 ["CALLIND", null, ["register:0:8"]]
+ 0087860c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0087860c ["INT_ADD", "register:40f0:8", ["const:87860c:8", "const:4:8"]]
+ 0087860c ["CALLIND", null, ["register:0:8"]]
- 00875e24 bytes 00013fd6
+ 0087860c bytes 00013fd6
- 00875e2c ["INT_ADD", "register:40f0:8", ["const:875e2c:8", "const:4:8"]]
- 00875e2c ["CALL", null, ["callee:00c5cad0:8"]]
+ 00878614 ["INT_ADD", "register:40f0:8", ["const:878614:8", "const:4:8"]]
+ 00878614 ["CALL", null, ["callee:00c5cad0:8"]]
- 00875e2c bytes e18c0f94
+ 00878614 bytes 2f910f94
~~~


<a id="compare-5bfae88ef32876f682436901ccdb8667"></a>

### [`0087649c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/0087649c.md) → [`00878c84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/00878c84.md) FUN_00878c84

採用 · 移動量 `+0x27e8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00875134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/00875134.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00877920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00877/00877920.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008764bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/0087649c.md#insn-008764bc) · [`008764d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/0087649c.md#insn-008764d0) · [`008764d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/0087649c.md#insn-008764d8)
- 新版 [`00878ca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/00878c84.md#insn-00878ca4) · [`00878cb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/00878c84.md#insn-00878cb8) · [`00878cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/00878c84.md#insn-00878cc0)

~~~diff
- 008764bc ["INT_ADD", "register:40f0:8", ["const:8764bc:8", "const:4:8"]]
- 008764bc ["CALL", null, ["callee:00c58950:8"]]
+ 00878ca4 ["INT_ADD", "register:40f0:8", ["const:878ca4:8", "const:4:8"]]
+ 00878ca4 ["CALL", null, ["callee:00c58950:8"]]
- 008764bc bytes d97a0f94
+ 00878ca4 bytes 2b7f0f94
- 008764d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 008764d0 ["INT_ADD", "register:40f0:8", ["const:8764d0:8", "const:4:8"]]
- 008764d0 ["CALLIND", null, ["register:0:8"]]
+ 00878cb8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00878cb8 ["INT_ADD", "register:40f0:8", ["const:878cb8:8", "const:4:8"]]
+ 00878cb8 ["CALLIND", null, ["register:0:8"]]
- 008764d0 bytes 00013fd6
+ 00878cb8 bytes 00013fd6
- 008764d8 ["INT_ADD", "register:40f0:8", ["const:8764d8:8", "const:4:8"]]
- 008764d8 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00878cc0 ["INT_ADD", "register:40f0:8", ["const:878cc0:8", "const:4:8"]]
+ 00878cc0 ["CALL", null, ["callee:00c5cad0:8"]]
- 008764d8 bytes 368b0f94
+ 00878cc0 bytes 848f0f94
~~~


<a id="compare-d345f3ee854af2337b8fa208dd2beba6"></a>

### [`00876938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876938.md) → [`00879120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879120.md) FUN_00879120

採用 · 移動量 `+0x27e8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00876954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876938.md#insn-00876954) · [`00876974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876938.md#insn-00876974)
- 新版 [`0087913c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879120.md#insn-0087913c) · [`0087915c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879120.md#insn-0087915c)

~~~diff
- 00876954 ["INT_ADD", "register:40f0:8", ["const:876954:8", "const:4:8"]]
- 00876954 ["CALL", null, ["callee:00c58950:8"]]
+ 0087913c ["INT_ADD", "register:40f0:8", ["const:87913c:8", "const:4:8"]]
+ 0087913c ["CALL", null, ["callee:00c58950:8"]]
- 00876954 bytes b3790f94
+ 0087913c bytes 057e0f94
- 00876974 ["COPY", "register:0:8", ["register:4040:8"]]
- 00876974 ["INT_ADD", "register:40f0:8", ["const:876974:8", "const:4:8"]]
- 00876974 ["CALLIND", null, ["register:0:8"]]
+ 0087915c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0087915c ["INT_ADD", "register:40f0:8", ["const:87915c:8", "const:4:8"]]
+ 0087915c ["CALLIND", null, ["register:0:8"]]
- 00876974 bytes 00013fd6
+ 0087915c bytes 00013fd6
~~~


<a id="compare-3c1a0fa450291640aafd798bb342f6c4"></a>

### [`00876988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876988.md) → [`00879170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879170.md) FUN_00879170

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00876748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876748.md) · 呼出先 2件 [`00876c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876c24.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00878f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00878/00878f30.md) · 呼出先 2件 [`0087940c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/0087940c.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00876a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876988.md#insn-00876a10) · [`00876a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876988.md#insn-00876a64) · [`00876b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876988.md#insn-00876b00)
- 新版 [`008791f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879170.md#insn-008791f8) · [`0087924c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879170.md#insn-0087924c) · [`008792e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879170.md#insn-008792e8)

~~~diff
- 00876a10 ["INT_ADD", "register:40f0:8", ["const:876a10:8", "const:4:8"]]
- 00876a10 ["CALL", null, ["callee:00c5cca0:8"]]
+ 008791f8 ["INT_ADD", "register:40f0:8", ["const:8791f8:8", "const:4:8"]]
+ 008791f8 ["CALL", null, ["callee:00c5cca0:8"]]
- 00876a10 bytes 5c8a0f94
+ 008791f8 bytes aa8e0f94
- 00876a64 ["INT_ADD", "register:40f0:8", ["const:876a64:8", "const:4:8"]]
- 00876a64 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0087924c ["INT_ADD", "register:40f0:8", ["const:87924c:8", "const:4:8"]]
+ 0087924c ["CALL", null, ["callee:00c5cca0:8"]]
- 00876a64 bytes 478a0f94
+ 0087924c bytes 958e0f94
- 00876b00 ["INT_ADD", "register:40f0:8", ["const:876b00:8", "const:4:8"]]
- 00876b00 ["CALL", null, ["callee:00c5cca0:8"]]
+ 008792e8 ["INT_ADD", "register:40f0:8", ["const:8792e8:8", "const:4:8"]]
+ 008792e8 ["CALL", null, ["callee:00c5cca0:8"]]
- 00876b00 bytes 208a0f94
+ 008792e8 bytes 6e8e0f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-159a36413ffdec3f514e3644522784cc"></a>

### [`00876c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876c24.md) → [`0087940c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/0087940c.md) FUN_0087940c

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00876988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876988.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00879170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879170.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00876ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876c24.md#insn-00876ca8) · [`00876cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876c24.md#insn-00876cd4)
- 新版 [`00879490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/0087940c.md#insn-00879490) · [`008794bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/0087940c.md#insn-008794bc)

~~~diff
- 00876ca8 ["INT_ADD", "register:40f0:8", ["const:876ca8:8", "const:4:8"]]
- 00876ca8 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00879490 ["INT_ADD", "register:40f0:8", ["const:879490:8", "const:4:8"]]
+ 00879490 ["CALL", null, ["callee:00c5cca0:8"]]
- 00876ca8 bytes b6890f94
+ 00879490 bytes 048e0f94
- 00876cd4 ["INT_ADD", "register:40f0:8", ["const:876cd4:8", "const:4:8"]]
- 00876cd4 ["CALL", null, ["callee:00c5cca0:8"]]
+ 008794bc ["INT_ADD", "register:40f0:8", ["const:8794bc:8", "const:4:8"]]
+ 008794bc ["CALL", null, ["callee:00c5cca0:8"]]
- 00876cd4 bytes ab890f94
+ 008794bc bytes f98d0f94
~~~


<a id="compare-86741f9966093eecdf2408063b03ff71"></a>

### [`00876f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876f10.md) → [`008796f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/008796f8.md) FUN_008796f8

採用 · 移動量 `+0x27e8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`008752ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/008752ac.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`00877a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00877/00877a98.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00876f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876f10.md#insn-00876f2c) · [`00876f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876f10.md#insn-00876f4c)
- 新版 [`00879714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/008796f8.md#insn-00879714) · [`00879734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/008796f8.md#insn-00879734)

~~~diff
- 00876f2c ["INT_ADD", "register:40f0:8", ["const:876f2c:8", "const:4:8"]]
- 00876f2c ["CALL", null, ["callee:00c58950:8"]]
+ 00879714 ["INT_ADD", "register:40f0:8", ["const:879714:8", "const:4:8"]]
+ 00879714 ["CALL", null, ["callee:00c58950:8"]]
- 00876f2c bytes 3d780f94
+ 00879714 bytes 8f7c0f94
- 00876f4c ["COPY", "register:0:8", ["register:4040:8"]]
- 00876f4c ["INT_ADD", "register:40f0:8", ["const:876f4c:8", "const:4:8"]]
- 00876f4c ["CALLIND", null, ["register:0:8"]]
+ 00879734 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00879734 ["INT_ADD", "register:40f0:8", ["const:879734:8", "const:4:8"]]
+ 00879734 ["CALLIND", null, ["register:0:8"]]
- 00876f4c bytes 00013fd6
+ 00879734 bytes 00013fd6
~~~


<a id="compare-5ba28dfef56f6f7b0e8dedf2fa0a27c1"></a>

### [`00876f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876f60.md) → [`00879748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879748.md) FUN_00879748

採用 · 移動量 `+0x27e8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`008752ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/008752ac.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00877a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00877/00877a98.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00876f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876f60.md#insn-00876f80) · [`00876f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876f60.md#insn-00876f94) · [`00876f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876f60.md#insn-00876f9c)
- 新版 [`00879768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879748.md#insn-00879768) · [`0087977c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879748.md#insn-0087977c) · [`00879784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879748.md#insn-00879784)

~~~diff
- 00876f80 ["INT_ADD", "register:40f0:8", ["const:876f80:8", "const:4:8"]]
- 00876f80 ["CALL", null, ["callee:00c58950:8"]]
+ 00879768 ["INT_ADD", "register:40f0:8", ["const:879768:8", "const:4:8"]]
+ 00879768 ["CALL", null, ["callee:00c58950:8"]]
- 00876f80 bytes 28780f94
+ 00879768 bytes 7a7c0f94
- 00876f94 ["COPY", "register:0:8", ["register:4040:8"]]
- 00876f94 ["INT_ADD", "register:40f0:8", ["const:876f94:8", "const:4:8"]]
- 00876f94 ["CALLIND", null, ["register:0:8"]]
+ 0087977c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0087977c ["INT_ADD", "register:40f0:8", ["const:87977c:8", "const:4:8"]]
+ 0087977c ["CALLIND", null, ["register:0:8"]]
- 00876f94 bytes 00013fd6
+ 0087977c bytes 00013fd6
- 00876f9c ["INT_ADD", "register:40f0:8", ["const:876f9c:8", "const:4:8"]]
- 00876f9c ["CALL", null, ["callee:00c5cad0:8"]]
+ 00879784 ["INT_ADD", "register:40f0:8", ["const:879784:8", "const:4:8"]]
+ 00879784 ["CALL", null, ["callee:00c5cad0:8"]]
- 00876f9c bytes 85880f94
+ 00879784 bytes d38c0f94
~~~


<a id="compare-d1253e0c77a5dc6f85cdfaa290145d0c"></a>

### [`00877188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/00877188.md) → [`00879970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879970.md) FUN_00879970

採用 · 移動量 `+0x27e8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008771a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/00877188.md#insn-008771a4) · [`008771c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/00877188.md#insn-008771c4)
- 新版 [`0087998c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879970.md#insn-0087998c) · [`008799ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879970.md#insn-008799ac)

~~~diff
- 008771a4 ["INT_ADD", "register:40f0:8", ["const:8771a4:8", "const:4:8"]]
- 008771a4 ["CALL", null, ["callee:00c58950:8"]]
+ 0087998c ["INT_ADD", "register:40f0:8", ["const:87998c:8", "const:4:8"]]
+ 0087998c ["CALL", null, ["callee:00c58950:8"]]
- 008771a4 bytes 9f770f94
+ 0087998c bytes f17b0f94
- 008771c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 008771c4 ["INT_ADD", "register:40f0:8", ["const:8771c4:8", "const:4:8"]]
- 008771c4 ["CALLIND", null, ["register:0:8"]]
+ 008799ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 008799ac ["INT_ADD", "register:40f0:8", ["const:8799ac:8", "const:4:8"]]
+ 008799ac ["CALLIND", null, ["register:0:8"]]
- 008771c4 bytes 00013fd6
+ 008799ac bytes 00013fd6
~~~


<a id="compare-b0468bec2fc0f89b549bca75cd50c31c"></a>

### [`00877324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/00877324.md) → [`00879b0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879b0c.md) FUN_00879b0c

採用 · 移動量 `+0x27e8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00876fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876fe4.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`008797cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/008797cc.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00877340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/00877324.md#insn-00877340) · [`00877360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/00877324.md#insn-00877360)
- 新版 [`00879b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879b0c.md#insn-00879b28) · [`00879b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879b0c.md#insn-00879b48)

~~~diff
- 00877340 ["INT_ADD", "register:40f0:8", ["const:877340:8", "const:4:8"]]
- 00877340 ["CALL", null, ["callee:00c58950:8"]]
+ 00879b28 ["INT_ADD", "register:40f0:8", ["const:879b28:8", "const:4:8"]]
+ 00879b28 ["CALL", null, ["callee:00c58950:8"]]
- 00877340 bytes 38770f94
+ 00879b28 bytes 8a7b0f94
- 00877360 ["COPY", "register:0:8", ["register:4040:8"]]
- 00877360 ["INT_ADD", "register:40f0:8", ["const:877360:8", "const:4:8"]]
- 00877360 ["CALLIND", null, ["register:0:8"]]
+ 00879b48 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00879b48 ["INT_ADD", "register:40f0:8", ["const:879b48:8", "const:4:8"]]
+ 00879b48 ["CALLIND", null, ["register:0:8"]]
- 00877360 bytes 00013fd6
+ 00879b48 bytes 00013fd6
~~~


<a id="compare-3147115a36797fe80d3754f334b6aef4"></a>

### [`00877374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/00877374.md) → [`00879b5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879b5c.md) FUN_00879b5c

採用 · 移動量 `+0x27e8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00876fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00876/00876fe4.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008797cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/008797cc.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00877394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/00877374.md#insn-00877394) · [`008773a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/00877374.md#insn-008773a8) · [`008773b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/00877374.md#insn-008773b0)
- 新版 [`00879b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879b5c.md#insn-00879b7c) · [`00879b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879b5c.md#insn-00879b90) · [`00879b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879b5c.md#insn-00879b98)

~~~diff
- 00877394 ["INT_ADD", "register:40f0:8", ["const:877394:8", "const:4:8"]]
- 00877394 ["CALL", null, ["callee:00c58950:8"]]
+ 00879b7c ["INT_ADD", "register:40f0:8", ["const:879b7c:8", "const:4:8"]]
+ 00879b7c ["CALL", null, ["callee:00c58950:8"]]
- 00877394 bytes 23770f94
+ 00879b7c bytes 757b0f94
- 008773a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 008773a8 ["INT_ADD", "register:40f0:8", ["const:8773a8:8", "const:4:8"]]
- 008773a8 ["CALLIND", null, ["register:0:8"]]
+ 00879b90 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00879b90 ["INT_ADD", "register:40f0:8", ["const:879b90:8", "const:4:8"]]
+ 00879b90 ["CALLIND", null, ["register:0:8"]]
- 008773a8 bytes 00013fd6
+ 00879b90 bytes 00013fd6
- 008773b0 ["INT_ADD", "register:40f0:8", ["const:8773b0:8", "const:4:8"]]
- 008773b0 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00879b98 ["INT_ADD", "register:40f0:8", ["const:879b98:8", "const:4:8"]]
+ 00879b98 ["CALL", null, ["callee:00c5cad0:8"]]
- 008773b0 bytes 80870f94
+ 00879b98 bytes ce8b0f94
~~~


<a id="compare-ab9da5e8e443f5182d4cdec47b37e72d"></a>

### [`008773fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/008773fc.md) → [`00879be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879be4.md) FUN_00879be4

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`008752ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/008752ac.md) [`008773fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/008773fc.md) · 呼出先 2件 [`008773fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/008773fc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00877a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00877/00877a98.md) [`00879be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879be4.md) · 呼出先 2件 [`00879be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879be4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00877418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/008773fc.md#insn-00877418) · [`00877424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/008773fc.md#insn-00877424) · [`00877434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/008773fc.md#insn-00877434)
- 新版 [`00879c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879be4.md#insn-00879c00) · [`00879c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879be4.md#insn-00879c0c) · [`00879c1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00879/00879be4.md#insn-00879c1c)

~~~diff
- 00877418 ["INT_ADD", "register:40f0:8", ["const:877418:8", "const:4:8"]]
- 00877418 ["CALL", null, ["local:b0:8"]]
+ 00879c00 ["INT_ADD", "register:40f0:8", ["const:879c00:8", "const:4:8"]]
+ 00879c00 ["CALL", null, ["local:b0:8"]]
- 00877418 bytes f9ffff97
+ 00879c00 bytes f9ffff97
- 00877424 ["INT_ADD", "register:40f0:8", ["const:877424:8", "const:4:8"]]
- 00877424 ["CALL", null, ["local:b0:8"]]
+ 00879c0c ["INT_ADD", "register:40f0:8", ["const:879c0c:8", "const:4:8"]]
+ 00879c0c ["CALL", null, ["local:b0:8"]]
- 00877424 bytes f6ffff97
+ 00879c0c bytes f6ffff97
- 00877434 ["INT_ADD", "register:40f0:8", ["const:877434:8", "const:4:8"]]
- 00877434 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00879c1c ["INT_ADD", "register:40f0:8", ["const:879c1c:8", "const:4:8"]]
+ 00879c1c ["CALL", null, ["callee:00c5cb00:8"]]
- 00877434 bytes 6b870f94
+ 00879c1c bytes b98b0f94
~~~


<a id="compare-ccd9249016242fc435432f30451301d8"></a>

### [`00878c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00878/00878c2c.md) → [`0087b414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087b414.md) FUN_0087b414

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00878270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00878/00878270.md) · 呼出先 5件 [`00878f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00878/00878f8c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59760.md)
- 新版 呼出元 1件 [`0087aa58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087a/0087aa58.md) · 呼出先 5件 [`0087b774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087b774.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5d080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d080.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00878c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00878/00878c2c.md#insn-00878c48) · [`00878c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00878/00878c2c.md#insn-00878c54) · [`00878c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00878/00878c2c.md#insn-00878c70)
- 新版 [`0087b430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087b414.md#insn-0087b430) · [`0087b43c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087b414.md#insn-0087b43c) · [`0087b458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087b414.md#insn-0087b458)

~~~diff
- 00878c48 ["INT_ADD", "register:40f0:8", ["const:878c48:8", "const:4:8"]]
- 00878c48 ["CALL", null, ["callee:00c5d080:8"]]
+ 0087b430 ["INT_ADD", "register:40f0:8", ["const:87b430:8", "const:4:8"]]
+ 0087b430 ["CALL", null, ["callee:00c5d080:8"]]
- 00878c48 bytes c6820f94
+ 0087b430 bytes 14870f94
- 00878c54 ["INT_ADD", "register:40f0:8", ["const:878c54:8", "const:4:8"]]
- 00878c54 ["CALL", null, ["callee:00c5d080:8"]]
+ 0087b43c ["INT_ADD", "register:40f0:8", ["const:87b43c:8", "const:4:8"]]
+ 0087b43c ["CALL", null, ["callee:00c5d080:8"]]
- 00878c54 bytes c3820f94
+ 0087b43c bytes 11870f94
- 00878c70 ["INT_ADD", "register:40f0:8", ["const:878c70:8", "const:4:8"]]
- 00878c70 ["CALL", null, ["callee:00c58920:8"]]
+ 0087b458 ["INT_ADD", "register:40f0:8", ["const:87b458:8", "const:4:8"]]
+ 0087b458 ["CALL", null, ["callee:00c58920:8"]]
- 00878c70 bytes e0700f94
+ 0087b458 bytes 32750f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d61bd141f2fda53fa068f6cdcd6bdad9"></a>

### [`00878d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00878/00878d7c.md) → [`0087b564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087b564.md) FUN_0087b564

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00878270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00878/00878270.md) · 呼出先 6件 [`00446db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/00446db8.md) [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md) [`00c594a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594a0.md)
- 新版 呼出元 1件 [`0087aa58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087a/0087aa58.md) · 呼出先 6件 [`00448fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00448/00448fe8.md) [`00c5cab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cab0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd20.md) [`00c5cdc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cdc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00878d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00878/00878d7c.md#insn-00878d98) · [`00878da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00878/00878d7c.md#insn-00878da0) · [`00878da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00878/00878d7c.md#insn-00878da8)
- 新版 [`0087b580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087b564.md#insn-0087b580) · [`0087b588`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087b564.md#insn-0087b588) · [`0087b590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087b564.md#insn-0087b590)

~~~diff
- 00878d98 ["INT_ADD", "register:40f0:8", ["const:878d98:8", "const:4:8"]]
- 00878d98 ["CALL", null, ["callee:00448fe8:8"]]
+ 0087b580 ["INT_ADD", "register:40f0:8", ["const:87b580:8", "const:4:8"]]
+ 0087b580 ["CALL", null, ["callee:00448fe8:8"]]
- 00878d98 bytes 0838ef97
+ 0087b580 bytes 9a36ef97
- 00878da0 ["INT_ADD", "register:40f0:8", ["const:878da0:8", "const:4:8"]]
- 00878da0 ["CALL", null, ["callee:00c5cdc0:8"]]
+ 0087b588 ["INT_ADD", "register:40f0:8", ["const:87b588:8", "const:4:8"]]
+ 0087b588 ["CALL", null, ["callee:00c5cdc0:8"]]
- 00878da0 bytes c0810f94
+ 0087b588 bytes 0e860f94
- 00878da8 ["INT_ADD", "register:40f0:8", ["const:878da8:8", "const:4:8"]]
- 00878da8 ["CALL", null, ["callee:00c5cdd0:8"]]
+ 0087b590 ["INT_ADD", "register:40f0:8", ["const:87b590:8", "const:4:8"]]
+ 0087b590 ["CALL", null, ["callee:00c5cdd0:8"]]
- 00878da8 bytes c2810f94
+ 0087b590 bytes 10860f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f6c600bd849aa6b5d6693dae2d202f0b"></a>

### [`008791b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00879/008791b4.md) → [`0087b99c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087b99c.md) FUN_0087b99c

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cda0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008791dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00879/008791b4.md#insn-008791dc) · [`008791e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00879/008791b4.md#insn-008791e4)
- 新版 [`0087b9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087b99c.md#insn-0087b9c4) · [`0087b9cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087b99c.md#insn-0087b9cc)

~~~diff
- 008791dc ["INT_ADD", "register:40f0:8", ["const:8791dc:8", "const:4:8"]]
- 008791dc ["CALL", null, ["callee:00c5cda0:8"]]
+ 0087b9c4 ["INT_ADD", "register:40f0:8", ["const:87b9c4:8", "const:4:8"]]
+ 0087b9c4 ["CALL", null, ["callee:00c5cda0:8"]]
- 008791dc bytes a9800f94
+ 0087b9c4 bytes f7840f94
- 008791e4 ["INT_ADD", "register:40f0:8", ["const:8791e4:8", "const:4:8"]]
- 008791e4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0087b9cc ["INT_ADD", "register:40f0:8", ["const:87b9cc:8", "const:4:8"]]
+ 0087b9cc ["CALL", null, ["callee:00c5cb00:8"]]
- 008791e4 bytes ff7f0f94
+ 0087b9cc bytes 4d840f94
~~~


<a id="compare-e1f10cfdb5319b0f65386d1f4eb7ba44"></a>

### [`00879598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00879/00879598.md) → [`0087bd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087bd80.md) FUN_0087bd80

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`00849834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849834.md) [`00852660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852660.md) [`00855a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00855/00855a48.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc70.md)
- 新版 呼出元 4件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084bf7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084bf7c.md) [`00854dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854dc0.md) [`008581a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00858/008581a0.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f590.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008795a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00879/00879598.md#insn-008795a8) · [`008795b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00879/00879598.md#insn-008795b8)
- 新版 [`0087bd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087bd80.md#insn-0087bd90) · [`0087bda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087bd80.md#insn-0087bda0)

~~~diff
- 008795a8 ["INT_ADD", "register:40f0:8", ["const:8795a8:8", "const:4:8"]]
- 008795a8 ["CALL", null, ["callee:00c5f590:8"]]
+ 0087bd90 ["INT_ADD", "register:40f0:8", ["const:87bd90:8", "const:4:8"]]
+ 0087bd90 ["CALL", null, ["callee:00c5f590:8"]]
- 008795a8 bytes b2890f94
+ 0087bd90 bytes 008e0f94
- 008795b8 ["INT_ADD", "register:40f0:8", ["const:8795b8:8", "const:4:8"]]
- 008795b8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0087bda0 ["INT_ADD", "register:40f0:8", ["const:87bda0:8", "const:4:8"]]
+ 0087bda0 ["CALL", null, ["callee:00c5cb00:8"]]
- 008795b8 bytes 0a7f0f94
+ 0087bda0 bytes 58830f94
~~~


<a id="compare-0dacd6534452c0cb0b68b8af37f17b21"></a>

### [`0087c728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087c/0087c728.md) → [`0087ef10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087e/0087ef10.md) FUN_0087ef10

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 8件 [`0087b0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087b/0087b0f4.md) [`0087bab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087b/0087bab4.md) [`0087bfc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087b/0087bfc4.md) [`00b35724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35724.md) [`00b361b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b36/00b361b8.md) · 呼出先 4件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5bdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdd0.md)
- 新版 呼出元 8件 [`0087d8dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087d/0087d8dc.md) [`0087e29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087e/0087e29c.md) [`0087e7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087e/0087e7ac.md) [`00b39060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b39060.md) [`00b39af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b39af4.md) · 呼出先 4件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md) [`00c5f6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0087c738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087c/0087c728.md#insn-0087c738) · [`0087c750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087c/0087c728.md#insn-0087c750) · [`0087c764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087c/0087c728.md#insn-0087c764)
- 新版 [`0087ef20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087e/0087ef10.md#insn-0087ef20) · [`0087ef38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087e/0087ef10.md#insn-0087ef38) · [`0087ef4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087e/0087ef10.md#insn-0087ef4c)

~~~diff
- 0087c738 ["INT_ADD", "register:40f0:8", ["const:87c738:8", "const:4:8"]]
- 0087c738 ["CALL", null, ["callee:00c5f650:8"]]
+ 0087ef20 ["INT_ADD", "register:40f0:8", ["const:87ef20:8", "const:4:8"]]
+ 0087ef20 ["CALL", null, ["callee:00c5f650:8"]]
- 0087c738 bytes 7e7d0f94
+ 0087ef20 bytes cc810f94
- 0087c750 ["COPY", "register:0:8", ["register:4040:8"]]
- 0087c750 ["INT_ADD", "register:40f0:8", ["const:87c750:8", "const:4:8"]]
- 0087c750 ["CALLIND", null, ["register:0:8"]]
+ 0087ef38 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0087ef38 ["INT_ADD", "register:40f0:8", ["const:87ef38:8", "const:4:8"]]
+ 0087ef38 ["CALLIND", null, ["register:0:8"]]
- 0087c750 bytes 00013fd6
+ 0087ef38 bytes 00013fd6
- 0087c764 ["COPY", "register:0:8", ["register:4040:8"]]
- 0087c764 ["INT_ADD", "register:40f0:8", ["const:87c764:8", "const:4:8"]]
- 0087c764 ["CALLIND", null, ["register:0:8"]]
+ 0087ef4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0087ef4c ["INT_ADD", "register:40f0:8", ["const:87ef4c:8", "const:4:8"]]
+ 0087ef4c ["CALLIND", null, ["register:0:8"]]
- 0087c764 bytes 00013fd6
+ 0087ef4c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d38c6d81053e3ff81a6ec1ae0fb5792b"></a>

### [`0087cae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087c/0087cae4.md) → [`0087f2cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087f/0087f2cc.md) FUN_0087f2cc

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0087b674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087b/0087b674.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0087de5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087d/0087de5c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0087cb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087c/0087cae4.md#insn-0087cb20)
- 新版 [`0087f308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087f/0087f2cc.md#insn-0087f308)

~~~diff
- 0087cb20 ["COPY", "register:0:8", ["register:4040:8"]]
- 0087cb20 ["INT_ADD", "register:40f0:8", ["const:87cb20:8", "const:4:8"]]
- 0087cb20 ["CALLIND", null, ["register:0:8"]]
+ 0087f308 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0087f308 ["INT_ADD", "register:40f0:8", ["const:87f308:8", "const:4:8"]]
+ 0087f308 ["CALLIND", null, ["register:0:8"]]
- 0087cb20 bytes 00013fd6
+ 0087f308 bytes 00013fd6
~~~


<a id="compare-dd62c9f20d4609fe1e778f5e36927852"></a>

### [`0087cb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087c/0087cb34.md) → [`0087f31c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087f/0087f31c.md) FUN_0087f31c

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0087cb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087c/0087cb34.md#insn-0087cb50)
- 新版 [`0087f338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087f/0087f31c.md#insn-0087f338)

~~~diff
- 0087cb50 ["INT_ADD", "register:40f0:8", ["const:87cb50:8", "const:4:8"]]
- 0087cb50 ["CALL", null, ["callee:0045c314:8"]]
+ 0087f338 ["INT_ADD", "register:40f0:8", ["const:87f338:8", "const:4:8"]]
+ 0087f338 ["CALL", null, ["callee:0045c314:8"]]
- 0087cb50 bytes 6575ef97
+ 0087f338 bytes f773ef97
~~~


<a id="compare-f78235e765c8084b3408a9bfb9428a0b"></a>

### [`0087d4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087d/0087d4e4.md) → [`0087fccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087f/0087fccc.md) FUN_0087fccc

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0087bd7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087b/0087bd7c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0087e564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087e/0087e564.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0087d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087d/0087d4e4.md#insn-0087d520)
- 新版 [`0087fd08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087f/0087fccc.md#insn-0087fd08)

~~~diff
- 0087d520 ["COPY", "register:0:8", ["register:4040:8"]]
- 0087d520 ["INT_ADD", "register:40f0:8", ["const:87d520:8", "const:4:8"]]
- 0087d520 ["CALLIND", null, ["register:0:8"]]
+ 0087fd08 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0087fd08 ["INT_ADD", "register:40f0:8", ["const:87fd08:8", "const:4:8"]]
+ 0087fd08 ["CALLIND", null, ["register:0:8"]]
- 0087d520 bytes 00013fd6
+ 0087fd08 bytes 00013fd6
~~~


<a id="compare-9514f7a0383ab168a2c5b8c8c5a90ee8"></a>

### [`0087d534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087d/0087d534.md) → [`0087fd1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087f/0087fd1c.md) FUN_0087fd1c

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0087d550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087d/0087d534.md#insn-0087d550)
- 新版 [`0087fd38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087f/0087fd1c.md#insn-0087fd38)

~~~diff
- 0087d550 ["INT_ADD", "register:40f0:8", ["const:87d550:8", "const:4:8"]]
- 0087d550 ["CALL", null, ["callee:0045c314:8"]]
+ 0087fd38 ["INT_ADD", "register:40f0:8", ["const:87fd38:8", "const:4:8"]]
+ 0087fd38 ["CALL", null, ["callee:0045c314:8"]]
- 0087d550 bytes e572ef97
+ 0087fd38 bytes 7771ef97
~~~


<a id="compare-313e7ecee4e3fb3606a662a92598827b"></a>

### [`0087db9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087d/0087db9c.md) → [`00880384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00880/00880384.md) FUN_00880384

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0087dbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087d/0087db9c.md#insn-0087dbb8)
- 新版 [`008803a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00880/00880384.md#insn-008803a0)

~~~diff
- 0087dbb8 ["INT_ADD", "register:40f0:8", ["const:87dbb8:8", "const:4:8"]]
- 0087dbb8 ["CALL", null, ["callee:0045c314:8"]]
+ 008803a0 ["INT_ADD", "register:40f0:8", ["const:8803a0:8", "const:4:8"]]
+ 008803a0 ["CALL", null, ["callee:0045c314:8"]]
- 0087dbb8 bytes 4b71ef97
+ 008803a0 bytes dd6fef97
~~~


<a id="compare-afb291b7144ec38b47acaf4ca0de741e"></a>

### [`0087e5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087e/0087e5e8.md) → [`00880dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00880/00880dd0.md) FUN_00880dd0

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bdf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdf0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f710.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0087e5f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087e/0087e5e8.md#insn-0087e5f8)
- 新版 [`00880de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00880/00880dd0.md#insn-00880de0)

~~~diff
- 0087e5f8 ["INT_ADD", "register:40f0:8", ["const:87e5f8:8", "const:4:8"]]
- 0087e5f8 ["CALL", null, ["callee:00c5f710:8"]]
+ 00880de0 ["INT_ADD", "register:40f0:8", ["const:880de0:8", "const:4:8"]]
+ 00880de0 ["CALL", null, ["callee:00c5f710:8"]]
- 0087e5f8 bytes fe750f94
+ 00880de0 bytes 4c7a0f94
~~~


<a id="compare-bc084d6a4c07ac8184144308508caebf"></a>

### [`00881f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00881/00881f58.md) → [`00884740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00884/00884740.md) FUN_00884740

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00881f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00881/00881f58.md#insn-00881f94) · [`00881fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00881/00881f58.md#insn-00881fa8) · [`00881fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00881/00881f58.md#insn-00881fc8)
- 新版 [`0088477c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00884/00884740.md#insn-0088477c) · [`00884790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00884/00884740.md#insn-00884790) · [`008847b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00884/00884740.md#insn-008847b0)

~~~diff
- 00881f94 ["COPY", "register:0:8", ["register:4040:8"]]
- 00881f94 ["INT_ADD", "register:40f0:8", ["const:881f94:8", "const:4:8"]]
- 00881f94 ["CALLIND", null, ["register:0:8"]]
+ 0088477c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088477c ["INT_ADD", "register:40f0:8", ["const:88477c:8", "const:4:8"]]
+ 0088477c ["CALLIND", null, ["register:0:8"]]
- 00881f94 bytes 00013fd6
+ 0088477c bytes 00013fd6
- 00881fa8 ["INT_ADD", "register:40f0:8", ["const:881fa8:8", "const:4:8"]]
- 00881fa8 ["CALL", null, ["callee:00c58950:8"]]
+ 00884790 ["INT_ADD", "register:40f0:8", ["const:884790:8", "const:4:8"]]
+ 00884790 ["CALL", null, ["callee:00c58950:8"]]
- 00881fa8 bytes 1e4c0f94
+ 00884790 bytes 70500f94
- 00881fc8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00881fc8 ["INT_ADD", "register:40f0:8", ["const:881fc8:8", "const:4:8"]]
- 00881fc8 ["CALLIND", null, ["register:0:8"]]
+ 008847b0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008847b0 ["INT_ADD", "register:40f0:8", ["const:8847b0:8", "const:4:8"]]
+ 008847b0 ["CALLIND", null, ["register:0:8"]]
- 00881fc8 bytes 00013fd6
+ 008847b0 bytes 00013fd6
~~~


<a id="compare-4d071b1b81e69f239bcbd22b55018a04"></a>

### [`00882f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00882/00882f98.md) → [`00885780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00885/00885780.md) FUN_00885780

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00882fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00882/00882f98.md#insn-00882fb4) · [`00882fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00882/00882f98.md#insn-00882fd4)
- 新版 [`0088579c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00885/00885780.md#insn-0088579c) · [`008857bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00885/00885780.md#insn-008857bc)

~~~diff
- 00882fb4 ["INT_ADD", "register:40f0:8", ["const:882fb4:8", "const:4:8"]]
- 00882fb4 ["CALL", null, ["callee:00c58950:8"]]
+ 0088579c ["INT_ADD", "register:40f0:8", ["const:88579c:8", "const:4:8"]]
+ 0088579c ["CALL", null, ["callee:00c58950:8"]]
- 00882fb4 bytes 1b480f94
+ 0088579c bytes 6d4c0f94
- 00882fd4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00882fd4 ["INT_ADD", "register:40f0:8", ["const:882fd4:8", "const:4:8"]]
- 00882fd4 ["CALLIND", null, ["register:0:8"]]
+ 008857bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 008857bc ["INT_ADD", "register:40f0:8", ["const:8857bc:8", "const:4:8"]]
+ 008857bc ["CALLIND", null, ["register:0:8"]]
- 00882fd4 bytes 00013fd6
+ 008857bc bytes 00013fd6
~~~


<a id="compare-d7ac718a072725f889d2b16926fe23f3"></a>

### [`00883980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00883/00883980.md) → [`00886168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00886/00886168.md) FUN_00886168

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`008814f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00881/008814f8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00883ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00883/00883ce0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008839bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00883/00883980.md#insn-008839bc)
- 新版 [`008861a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00886/00886168.md#insn-008861a4)

~~~diff
- 008839bc ["COPY", "register:0:8", ["register:4040:8"]]
- 008839bc ["INT_ADD", "register:40f0:8", ["const:8839bc:8", "const:4:8"]]
- 008839bc ["CALLIND", null, ["register:0:8"]]
+ 008861a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008861a4 ["INT_ADD", "register:40f0:8", ["const:8861a4:8", "const:4:8"]]
+ 008861a4 ["CALLIND", null, ["register:0:8"]]
- 008839bc bytes 00013fd6
+ 008861a4 bytes 00013fd6
~~~


<a id="compare-eefabe1df0a5a44bb84c75632ae7fb87"></a>

### [`00884d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00884/00884d3c.md) → [`00887524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887524.md) FUN_00887524

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00884d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00884/00884d3c.md#insn-00884d78) · [`00884d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00884/00884d3c.md#insn-00884d8c) · [`00884dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00884/00884d3c.md#insn-00884dac)
- 新版 [`00887560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887524.md#insn-00887560) · [`00887574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887524.md#insn-00887574) · [`00887594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887524.md#insn-00887594)

~~~diff
- 00884d78 ["COPY", "register:0:8", ["register:4040:8"]]
- 00884d78 ["INT_ADD", "register:40f0:8", ["const:884d78:8", "const:4:8"]]
- 00884d78 ["CALLIND", null, ["register:0:8"]]
+ 00887560 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00887560 ["INT_ADD", "register:40f0:8", ["const:887560:8", "const:4:8"]]
+ 00887560 ["CALLIND", null, ["register:0:8"]]
- 00884d78 bytes 00013fd6
+ 00887560 bytes 00013fd6
- 00884d8c ["INT_ADD", "register:40f0:8", ["const:884d8c:8", "const:4:8"]]
- 00884d8c ["CALL", null, ["callee:00c58950:8"]]
+ 00887574 ["INT_ADD", "register:40f0:8", ["const:887574:8", "const:4:8"]]
+ 00887574 ["CALL", null, ["callee:00c58950:8"]]
- 00884d8c bytes a5400f94
+ 00887574 bytes f7440f94
- 00884dac ["COPY", "register:0:8", ["register:4040:8"]]
- 00884dac ["INT_ADD", "register:40f0:8", ["const:884dac:8", "const:4:8"]]
- 00884dac ["CALLIND", null, ["register:0:8"]]
+ 00887594 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00887594 ["INT_ADD", "register:40f0:8", ["const:887594:8", "const:4:8"]]
+ 00887594 ["CALLIND", null, ["register:0:8"]]
- 00884dac bytes 00013fd6
+ 00887594 bytes 00013fd6
~~~


<a id="compare-c9f8284a4adb65ca0071955a27d9e84a"></a>

### [`00884dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00884/00884dc0.md) → [`008875a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/008875a8.md) FUN_008875a8

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00881a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00881/00881a14.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008841fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00884/008841fc.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00884dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00884/00884dc0.md#insn-00884dfc) · [`00884e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00884/00884dc0.md#insn-00884e10) · [`00884e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00884/00884dc0.md#insn-00884e24)
- 新版 [`008875e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/008875a8.md#insn-008875e4) · [`008875f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/008875a8.md#insn-008875f8) · [`0088760c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/008875a8.md#insn-0088760c)

~~~diff
- 00884dfc ["COPY", "register:0:8", ["register:4040:8"]]
- 00884dfc ["INT_ADD", "register:40f0:8", ["const:884dfc:8", "const:4:8"]]
- 00884dfc ["CALLIND", null, ["register:0:8"]]
+ 008875e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008875e4 ["INT_ADD", "register:40f0:8", ["const:8875e4:8", "const:4:8"]]
+ 008875e4 ["CALLIND", null, ["register:0:8"]]
- 00884dfc bytes 00013fd6
+ 008875e4 bytes 00013fd6
- 00884e10 ["INT_ADD", "register:40f0:8", ["const:884e10:8", "const:4:8"]]
- 00884e10 ["CALL", null, ["callee:00c58950:8"]]
+ 008875f8 ["INT_ADD", "register:40f0:8", ["const:8875f8:8", "const:4:8"]]
+ 008875f8 ["CALL", null, ["callee:00c58950:8"]]
- 00884e10 bytes 84400f94
+ 008875f8 bytes d6440f94
- 00884e24 ["COPY", "register:0:8", ["register:4040:8"]]
- 00884e24 ["INT_ADD", "register:40f0:8", ["const:884e24:8", "const:4:8"]]
- 00884e24 ["CALLIND", null, ["register:0:8"]]
+ 0088760c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088760c ["INT_ADD", "register:40f0:8", ["const:88760c:8", "const:4:8"]]
+ 0088760c ["CALLIND", null, ["register:0:8"]]
- 00884e24 bytes 00013fd6
+ 0088760c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-568159c4604e6304359be4e1320fe862"></a>

### [`00885310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885310.md) → [`00887af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887af8.md) FUN_00887af8

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0088534c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885310.md#insn-0088534c) · [`00885360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885310.md#insn-00885360) · [`00885380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885310.md#insn-00885380)
- 新版 [`00887b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887af8.md#insn-00887b34) · [`00887b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887af8.md#insn-00887b48) · [`00887b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887af8.md#insn-00887b68)

~~~diff
- 0088534c ["COPY", "register:0:8", ["register:4040:8"]]
- 0088534c ["INT_ADD", "register:40f0:8", ["const:88534c:8", "const:4:8"]]
- 0088534c ["CALLIND", null, ["register:0:8"]]
+ 00887b34 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00887b34 ["INT_ADD", "register:40f0:8", ["const:887b34:8", "const:4:8"]]
+ 00887b34 ["CALLIND", null, ["register:0:8"]]
- 0088534c bytes 00013fd6
+ 00887b34 bytes 00013fd6
- 00885360 ["INT_ADD", "register:40f0:8", ["const:885360:8", "const:4:8"]]
- 00885360 ["CALL", null, ["callee:00c58950:8"]]
+ 00887b48 ["INT_ADD", "register:40f0:8", ["const:887b48:8", "const:4:8"]]
+ 00887b48 ["CALL", null, ["callee:00c58950:8"]]
- 00885360 bytes 303f0f94
+ 00887b48 bytes 82430f94
- 00885380 ["COPY", "register:0:8", ["register:4040:8"]]
- 00885380 ["INT_ADD", "register:40f0:8", ["const:885380:8", "const:4:8"]]
- 00885380 ["CALLIND", null, ["register:0:8"]]
+ 00887b68 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00887b68 ["INT_ADD", "register:40f0:8", ["const:887b68:8", "const:4:8"]]
+ 00887b68 ["CALLIND", null, ["register:0:8"]]
- 00885380 bytes 00013fd6
+ 00887b68 bytes 00013fd6
~~~


<a id="compare-172d142198fde0207f2b26b076f55777"></a>

### [`00885394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885394.md) → [`00887b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887b7c.md) FUN_00887b7c

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008853d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885394.md#insn-008853d0) · [`008853e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885394.md#insn-008853e4) · [`00885404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885394.md#insn-00885404)
- 新版 [`00887bb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887b7c.md#insn-00887bb8) · [`00887bcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887b7c.md#insn-00887bcc) · [`00887bec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887b7c.md#insn-00887bec)

~~~diff
- 008853d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 008853d0 ["INT_ADD", "register:40f0:8", ["const:8853d0:8", "const:4:8"]]
- 008853d0 ["CALLIND", null, ["register:0:8"]]
+ 00887bb8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00887bb8 ["INT_ADD", "register:40f0:8", ["const:887bb8:8", "const:4:8"]]
+ 00887bb8 ["CALLIND", null, ["register:0:8"]]
- 008853d0 bytes 00013fd6
+ 00887bb8 bytes 00013fd6
- 008853e4 ["INT_ADD", "register:40f0:8", ["const:8853e4:8", "const:4:8"]]
- 008853e4 ["CALL", null, ["callee:00c58950:8"]]
+ 00887bcc ["INT_ADD", "register:40f0:8", ["const:887bcc:8", "const:4:8"]]
+ 00887bcc ["CALL", null, ["callee:00c58950:8"]]
- 008853e4 bytes 0f3f0f94
+ 00887bcc bytes 61430f94
- 00885404 ["COPY", "register:0:8", ["register:4040:8"]]
- 00885404 ["INT_ADD", "register:40f0:8", ["const:885404:8", "const:4:8"]]
- 00885404 ["CALLIND", null, ["register:0:8"]]
+ 00887bec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00887bec ["INT_ADD", "register:40f0:8", ["const:887bec:8", "const:4:8"]]
+ 00887bec ["CALLIND", null, ["register:0:8"]]
- 00885404 bytes 00013fd6
+ 00887bec bytes 00013fd6
~~~


<a id="compare-5d86867e335ea35540795550d7e66b51"></a>

### [`00885684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885684.md) → [`00887e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887e6c.md) FUN_00887e6c

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008856c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885684.md#insn-008856c0) · [`008856d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885684.md#insn-008856d4) · [`008856f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885684.md#insn-008856f4)
- 新版 [`00887ea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887e6c.md#insn-00887ea8) · [`00887ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887e6c.md#insn-00887ebc) · [`00887edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887e6c.md#insn-00887edc)

~~~diff
- 008856c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 008856c0 ["INT_ADD", "register:40f0:8", ["const:8856c0:8", "const:4:8"]]
- 008856c0 ["CALLIND", null, ["register:0:8"]]
+ 00887ea8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00887ea8 ["INT_ADD", "register:40f0:8", ["const:887ea8:8", "const:4:8"]]
+ 00887ea8 ["CALLIND", null, ["register:0:8"]]
- 008856c0 bytes 00013fd6
+ 00887ea8 bytes 00013fd6
- 008856d4 ["INT_ADD", "register:40f0:8", ["const:8856d4:8", "const:4:8"]]
- 008856d4 ["CALL", null, ["callee:00c58950:8"]]
+ 00887ebc ["INT_ADD", "register:40f0:8", ["const:887ebc:8", "const:4:8"]]
+ 00887ebc ["CALL", null, ["callee:00c58950:8"]]
- 008856d4 bytes 533e0f94
+ 00887ebc bytes a5420f94
- 008856f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 008856f4 ["INT_ADD", "register:40f0:8", ["const:8856f4:8", "const:4:8"]]
- 008856f4 ["CALLIND", null, ["register:0:8"]]
+ 00887edc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00887edc ["INT_ADD", "register:40f0:8", ["const:887edc:8", "const:4:8"]]
+ 00887edc ["CALLIND", null, ["register:0:8"]]
- 008856f4 bytes 00013fd6
+ 00887edc bytes 00013fd6
~~~


<a id="compare-f556cd680bec27ff197847f806921950"></a>

### [`00885708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885708.md) → [`00887ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887ef0.md) FUN_00887ef0

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00884e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00884/00884e40.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00887628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887628.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00885744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885708.md#insn-00885744) · [`00885758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885708.md#insn-00885758) · [`0088576c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885708.md#insn-0088576c)
- 新版 [`00887f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887ef0.md#insn-00887f2c) · [`00887f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887ef0.md#insn-00887f40) · [`00887f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887ef0.md#insn-00887f54)

~~~diff
- 00885744 ["COPY", "register:0:8", ["register:4040:8"]]
- 00885744 ["INT_ADD", "register:40f0:8", ["const:885744:8", "const:4:8"]]
- 00885744 ["CALLIND", null, ["register:0:8"]]
+ 00887f2c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00887f2c ["INT_ADD", "register:40f0:8", ["const:887f2c:8", "const:4:8"]]
+ 00887f2c ["CALLIND", null, ["register:0:8"]]
- 00885744 bytes 00013fd6
+ 00887f2c bytes 00013fd6
- 00885758 ["INT_ADD", "register:40f0:8", ["const:885758:8", "const:4:8"]]
- 00885758 ["CALL", null, ["callee:00c58950:8"]]
+ 00887f40 ["INT_ADD", "register:40f0:8", ["const:887f40:8", "const:4:8"]]
+ 00887f40 ["CALL", null, ["callee:00c58950:8"]]
- 00885758 bytes 323e0f94
+ 00887f40 bytes 84420f94
- 0088576c ["COPY", "register:0:8", ["register:4040:8"]]
- 0088576c ["INT_ADD", "register:40f0:8", ["const:88576c:8", "const:4:8"]]
- 0088576c ["CALLIND", null, ["register:0:8"]]
+ 00887f54 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00887f54 ["INT_ADD", "register:40f0:8", ["const:887f54:8", "const:4:8"]]
+ 00887f54 ["CALLIND", null, ["register:0:8"]]
- 0088576c bytes 00013fd6
+ 00887f54 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3dab96033449fe88380c697e125cc8c5"></a>

### [`00885a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885a30.md) → [`00888218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888218.md) FUN_00888218

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00885a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885a30.md#insn-00885a6c) · [`00885a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885a30.md#insn-00885a80) · [`00885aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885a30.md#insn-00885aa0)
- 新版 [`00888254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888218.md#insn-00888254) · [`00888268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888218.md#insn-00888268) · [`00888288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888218.md#insn-00888288)

~~~diff
- 00885a6c ["COPY", "register:0:8", ["register:4040:8"]]
- 00885a6c ["INT_ADD", "register:40f0:8", ["const:885a6c:8", "const:4:8"]]
- 00885a6c ["CALLIND", null, ["register:0:8"]]
+ 00888254 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00888254 ["INT_ADD", "register:40f0:8", ["const:888254:8", "const:4:8"]]
+ 00888254 ["CALLIND", null, ["register:0:8"]]
- 00885a6c bytes 00013fd6
+ 00888254 bytes 00013fd6
- 00885a80 ["INT_ADD", "register:40f0:8", ["const:885a80:8", "const:4:8"]]
- 00885a80 ["CALL", null, ["callee:00c58950:8"]]
+ 00888268 ["INT_ADD", "register:40f0:8", ["const:888268:8", "const:4:8"]]
+ 00888268 ["CALL", null, ["callee:00c58950:8"]]
- 00885a80 bytes 683d0f94
+ 00888268 bytes ba410f94
- 00885aa0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00885aa0 ["INT_ADD", "register:40f0:8", ["const:885aa0:8", "const:4:8"]]
- 00885aa0 ["CALLIND", null, ["register:0:8"]]
+ 00888288 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00888288 ["INT_ADD", "register:40f0:8", ["const:888288:8", "const:4:8"]]
+ 00888288 ["CALLIND", null, ["register:0:8"]]
- 00885aa0 bytes 00013fd6
+ 00888288 bytes 00013fd6
~~~


<a id="compare-6c58c2affe5a1f3de0bcb40abfe0afe3"></a>

### [`00885e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885e60.md) → [`00888648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888648.md) FUN_00888648

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00881a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00881/00881a14.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008841fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00884/008841fc.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00885e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885e60.md#insn-00885e9c) · [`00885eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885e60.md#insn-00885eb0) · [`00885ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885e60.md#insn-00885ec4)
- 新版 [`00888684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888648.md#insn-00888684) · [`00888698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888648.md#insn-00888698) · [`008886ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888648.md#insn-008886ac)

~~~diff
- 00885e9c ["COPY", "register:0:8", ["register:4040:8"]]
- 00885e9c ["INT_ADD", "register:40f0:8", ["const:885e9c:8", "const:4:8"]]
- 00885e9c ["CALLIND", null, ["register:0:8"]]
+ 00888684 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00888684 ["INT_ADD", "register:40f0:8", ["const:888684:8", "const:4:8"]]
+ 00888684 ["CALLIND", null, ["register:0:8"]]
- 00885e9c bytes 00013fd6
+ 00888684 bytes 00013fd6
- 00885eb0 ["INT_ADD", "register:40f0:8", ["const:885eb0:8", "const:4:8"]]
- 00885eb0 ["CALL", null, ["callee:00c58950:8"]]
+ 00888698 ["INT_ADD", "register:40f0:8", ["const:888698:8", "const:4:8"]]
+ 00888698 ["CALL", null, ["callee:00c58950:8"]]
- 00885eb0 bytes 5c3c0f94
+ 00888698 bytes ae400f94
- 00885ec4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00885ec4 ["INT_ADD", "register:40f0:8", ["const:885ec4:8", "const:4:8"]]
- 00885ec4 ["CALLIND", null, ["register:0:8"]]
+ 008886ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 008886ac ["INT_ADD", "register:40f0:8", ["const:8886ac:8", "const:4:8"]]
+ 008886ac ["CALLIND", null, ["register:0:8"]]
- 00885ec4 bytes 00013fd6
+ 008886ac bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2b777a33578ec569b893012ae4faa02"></a>

### [`008874a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/008874a8.md) → [`00889c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889c90.md) FUN_00889c90

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008874e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/008874a8.md#insn-008874e4)
- 新版 [`00889ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889c90.md#insn-00889ccc)

~~~diff
- 008874e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 008874e4 ["INT_ADD", "register:40f0:8", ["const:8874e4:8", "const:4:8"]]
- 008874e4 ["CALLIND", null, ["register:0:8"]]
+ 00889ccc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00889ccc ["INT_ADD", "register:40f0:8", ["const:889ccc:8", "const:4:8"]]
+ 00889ccc ["CALLIND", null, ["register:0:8"]]
- 008874e4 bytes 00013fd6
+ 00889ccc bytes 00013fd6
~~~


<a id="compare-1ab2ba9f345715d97bc35050cccdb1cb"></a>

### [`00887a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887a14.md) → [`0088a1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a1fc.md) FUN_0088a1fc

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0088756c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/0088756c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00889d54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889d54.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00887a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887a14.md#insn-00887a50)
- 新版 [`0088a238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a1fc.md#insn-0088a238)

~~~diff
- 00887a50 ["COPY", "register:0:8", ["register:4040:8"]]
- 00887a50 ["INT_ADD", "register:40f0:8", ["const:887a50:8", "const:4:8"]]
- 00887a50 ["CALLIND", null, ["register:0:8"]]
+ 0088a238 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088a238 ["INT_ADD", "register:40f0:8", ["const:88a238:8", "const:4:8"]]
+ 0088a238 ["CALLIND", null, ["register:0:8"]]
- 00887a50 bytes 00013fd6
+ 0088a238 bytes 00013fd6
~~~


<a id="compare-26f2b5dc8f4403b6f2e45ac921cf499e"></a>

### [`00887a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887a64.md) → [`0088a24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a24c.md) FUN_0088a24c

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00887b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887a64.md#insn-00887b04) · [`00887b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887a64.md#insn-00887b2c) · [`00887b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887a64.md#insn-00887b44)
- 新版 [`0088a2ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a24c.md#insn-0088a2ec) · [`0088a314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a24c.md#insn-0088a314) · [`0088a32c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a24c.md#insn-0088a32c)

~~~diff
- 00887b04 ["INT_ADD", "register:40f0:8", ["const:887b04:8", "const:4:8"]]
- 00887b04 ["CALL", null, ["callee:0043e0c0:8"]]
+ 0088a2ec ["INT_ADD", "register:40f0:8", ["const:88a2ec:8", "const:4:8"]]
+ 0088a2ec ["CALL", null, ["callee:0043e0c0:8"]]
- 00887b04 bytes e3d0ee97
+ 0088a2ec bytes 75cfee97
- 00887b2c ["COPY", "register:0:8", ["register:4040:8"]]
- 00887b2c ["INT_ADD", "register:40f0:8", ["const:887b2c:8", "const:4:8"]]
- 00887b2c ["CALLIND", null, ["register:0:8"]]
+ 0088a314 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088a314 ["INT_ADD", "register:40f0:8", ["const:88a314:8", "const:4:8"]]
+ 0088a314 ["CALLIND", null, ["register:0:8"]]
- 00887b2c bytes 00013fd6
+ 0088a314 bytes 00013fd6
- 00887b44 ["INT_ADD", "register:40f0:8", ["const:887b44:8", "const:4:8"]]
- 00887b44 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0088a32c ["INT_ADD", "register:40f0:8", ["const:88a32c:8", "const:4:8"]]
+ 0088a32c ["CALL", null, ["callee:00c5cb00:8"]]
- 00887b44 bytes a7450f94
+ 0088a32c bytes f5490f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f15ac45a3b70afc691a85ed9588c1498"></a>

### [`00887d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887d70.md) → [`0088a558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a558.md) FUN_0088a558

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00882ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00882/00882ac4.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`008852ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00885/008852ac.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00887d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887d70.md#insn-00887d8c) · [`00887dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887d70.md#insn-00887dac)
- 新版 [`0088a574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a558.md#insn-0088a574) · [`0088a594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a558.md#insn-0088a594)

~~~diff
- 00887d8c ["INT_ADD", "register:40f0:8", ["const:887d8c:8", "const:4:8"]]
- 00887d8c ["CALL", null, ["callee:00c58950:8"]]
+ 0088a574 ["INT_ADD", "register:40f0:8", ["const:88a574:8", "const:4:8"]]
+ 0088a574 ["CALL", null, ["callee:00c58950:8"]]
- 00887d8c bytes a5340f94
+ 0088a574 bytes f7380f94
- 00887dac ["COPY", "register:0:8", ["register:4040:8"]]
- 00887dac ["INT_ADD", "register:40f0:8", ["const:887dac:8", "const:4:8"]]
- 00887dac ["CALLIND", null, ["register:0:8"]]
+ 0088a594 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088a594 ["INT_ADD", "register:40f0:8", ["const:88a594:8", "const:4:8"]]
+ 0088a594 ["CALLIND", null, ["register:0:8"]]
- 00887dac bytes 00013fd6
+ 0088a594 bytes 00013fd6
~~~


<a id="compare-d43e1051e6ed0ae18aec3b20bba3f1ee"></a>

### [`00887dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887dc0.md) → [`0088a5a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a5a8.md) FUN_0088a5a8

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00882ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00882/00882ac4.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008852ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00885/008852ac.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00887de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887dc0.md#insn-00887de0) · [`00887df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887dc0.md#insn-00887df4) · [`00887dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887dc0.md#insn-00887dfc)
- 新版 [`0088a5c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a5a8.md#insn-0088a5c8) · [`0088a5dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a5a8.md#insn-0088a5dc) · [`0088a5e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a5a8.md#insn-0088a5e4)

~~~diff
- 00887de0 ["INT_ADD", "register:40f0:8", ["const:887de0:8", "const:4:8"]]
- 00887de0 ["CALL", null, ["callee:00c58950:8"]]
+ 0088a5c8 ["INT_ADD", "register:40f0:8", ["const:88a5c8:8", "const:4:8"]]
+ 0088a5c8 ["CALL", null, ["callee:00c58950:8"]]
- 00887de0 bytes 90340f94
+ 0088a5c8 bytes e2380f94
- 00887df4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00887df4 ["INT_ADD", "register:40f0:8", ["const:887df4:8", "const:4:8"]]
- 00887df4 ["CALLIND", null, ["register:0:8"]]
+ 0088a5dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088a5dc ["INT_ADD", "register:40f0:8", ["const:88a5dc:8", "const:4:8"]]
+ 0088a5dc ["CALLIND", null, ["register:0:8"]]
- 00887df4 bytes 00013fd6
+ 0088a5dc bytes 00013fd6
- 00887dfc ["INT_ADD", "register:40f0:8", ["const:887dfc:8", "const:4:8"]]
- 00887dfc ["CALL", null, ["callee:00c5cad0:8"]]
+ 0088a5e4 ["INT_ADD", "register:40f0:8", ["const:88a5e4:8", "const:4:8"]]
+ 0088a5e4 ["CALL", null, ["callee:00c5cad0:8"]]
- 00887dfc bytes ed440f94
+ 0088a5e4 bytes 3b490f94
~~~


<a id="compare-77325cdde380da0ce4f9b37d8d7545f2"></a>

### [`0088827c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/0088827c.md) → [`0088aa64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088aa64.md) FUN_0088aa64

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00887e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887e10.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0088a5f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a5f8.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0088829c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/0088827c.md#insn-0088829c)
- 新版 [`0088aa84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088aa64.md#insn-0088aa84)

~~~diff
- 0088829c ["INT_ADD", "register:40f0:8", ["const:88829c:8", "const:4:8"]]
- 0088829c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0088aa84 ["INT_ADD", "register:40f0:8", ["const:88aa84:8", "const:4:8"]]
+ 0088aa84 ["CALL", null, ["callee:00c5cb00:8"]]
- 0088829c bytes d1430f94
+ 0088aa84 bytes 1f480f94
~~~


<a id="compare-8592514717c8c840fdbee2c19d95cec3"></a>

### [`00888a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888a90.md) → [`0088b278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b278.md) FUN_0088b278

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`008498ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008498ac.md) [`00852660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852660.md) [`00855a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00855/00855a48.md) · 呼出先 4件 [`006a2f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2f90.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084bff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084bff4.md) [`00854dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854dc0.md) [`008581a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00858/008581a0.md) · 呼出先 4件 [`006a4fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4fc8.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00888ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888a90.md#insn-00888ab8) · [`00888acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888a90.md#insn-00888acc) · [`00888ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888a90.md#insn-00888ae8)
- 新版 [`0088b2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b278.md#insn-0088b2a0) · [`0088b2b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b278.md#insn-0088b2b4) · [`0088b2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b278.md#insn-0088b2d0)

~~~diff
- 00888ab8 ["INT_ADD", "register:40f0:8", ["const:888ab8:8", "const:4:8"]]
- 00888ab8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0088b2a0 ["INT_ADD", "register:40f0:8", ["const:88b2a0:8", "const:4:8"]]
+ 0088b2a0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00888ab8 bytes ca410f94
+ 0088b2a0 bytes 18460f94
- 00888acc ["INT_ADD", "register:40f0:8", ["const:888acc:8", "const:4:8"]]
- 00888acc ["CALL", null, ["callee:006a4fc8:8"]]
+ 0088b2b4 ["INT_ADD", "register:40f0:8", ["const:88b2b4:8", "const:4:8"]]
+ 0088b2b4 ["CALL", null, ["callee:006a4fc8:8"]]
- 00888acc bytes 3169f897
+ 0088b2b4 bytes 4567f897
- 00888ae8 ["INT_ADD", "register:40f0:8", ["const:888ae8:8", "const:4:8"]]
- 00888ae8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0088b2d0 ["INT_ADD", "register:40f0:8", ["const:88b2d0:8", "const:4:8"]]
+ 0088b2d0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00888ae8 bytes be410f94
+ 0088b2d0 bytes 0c460f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e9cb44a8dc8c993ed316181afa292c9"></a>

### [`00889398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889398.md) → [`0088bb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bb80.md) FUN_0088bb80

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00888c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888c44.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0088b42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b42c.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008893b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889398.md#insn-008893b4) · [`008893d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889398.md#insn-008893d4)
- 新版 [`0088bb9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bb80.md#insn-0088bb9c) · [`0088bbbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bb80.md#insn-0088bbbc)

~~~diff
- 008893b4 ["INT_ADD", "register:40f0:8", ["const:8893b4:8", "const:4:8"]]
- 008893b4 ["CALL", null, ["callee:00c58950:8"]]
+ 0088bb9c ["INT_ADD", "register:40f0:8", ["const:88bb9c:8", "const:4:8"]]
+ 0088bb9c ["CALL", null, ["callee:00c58950:8"]]
- 008893b4 bytes 1b2f0f94
+ 0088bb9c bytes 6d330f94
- 008893d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 008893d4 ["INT_ADD", "register:40f0:8", ["const:8893d4:8", "const:4:8"]]
- 008893d4 ["CALLIND", null, ["register:0:8"]]
+ 0088bbbc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088bbbc ["INT_ADD", "register:40f0:8", ["const:88bbbc:8", "const:4:8"]]
+ 0088bbbc ["CALLIND", null, ["register:0:8"]]
- 008893d4 bytes 00013fd6
+ 0088bbbc bytes 00013fd6
~~~


<a id="compare-56f42d2f13301221bc21b46c0b0b48c6"></a>

### [`008893e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/008893e8.md) → [`0088bbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bbd0.md) FUN_0088bbd0

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00889404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/008893e8.md#insn-00889404) · [`00889424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/008893e8.md#insn-00889424)
- 新版 [`0088bbec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bbd0.md#insn-0088bbec) · [`0088bc0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bbd0.md#insn-0088bc0c)

~~~diff
- 00889404 ["INT_ADD", "register:40f0:8", ["const:889404:8", "const:4:8"]]
- 00889404 ["CALL", null, ["callee:00c58950:8"]]
+ 0088bbec ["INT_ADD", "register:40f0:8", ["const:88bbec:8", "const:4:8"]]
+ 0088bbec ["CALL", null, ["callee:00c58950:8"]]
- 00889404 bytes 072f0f94
+ 0088bbec bytes 59330f94
- 00889424 ["COPY", "register:0:8", ["register:4040:8"]]
- 00889424 ["INT_ADD", "register:40f0:8", ["const:889424:8", "const:4:8"]]
- 00889424 ["CALLIND", null, ["register:0:8"]]
+ 0088bc0c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088bc0c ["INT_ADD", "register:40f0:8", ["const:88bc0c:8", "const:4:8"]]
+ 0088bc0c ["CALLIND", null, ["register:0:8"]]
- 00889424 bytes 00013fd6
+ 0088bc0c bytes 00013fd6
~~~


<a id="compare-b677c9096d2b4d8223d03472c2ed6064"></a>

### [`00889438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889438.md) → [`0088bc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bc20.md) FUN_0088bc20

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00889454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889438.md#insn-00889454) · [`00889474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889438.md#insn-00889474)
- 新版 [`0088bc3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bc20.md#insn-0088bc3c) · [`0088bc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bc20.md#insn-0088bc5c)

~~~diff
- 00889454 ["INT_ADD", "register:40f0:8", ["const:889454:8", "const:4:8"]]
- 00889454 ["CALL", null, ["callee:00c58950:8"]]
+ 0088bc3c ["INT_ADD", "register:40f0:8", ["const:88bc3c:8", "const:4:8"]]
+ 0088bc3c ["CALL", null, ["callee:00c58950:8"]]
- 00889454 bytes f32e0f94
+ 0088bc3c bytes 45330f94
- 00889474 ["COPY", "register:0:8", ["register:4040:8"]]
- 00889474 ["INT_ADD", "register:40f0:8", ["const:889474:8", "const:4:8"]]
- 00889474 ["CALLIND", null, ["register:0:8"]]
+ 0088bc5c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088bc5c ["INT_ADD", "register:40f0:8", ["const:88bc5c:8", "const:4:8"]]
+ 0088bc5c ["CALLIND", null, ["register:0:8"]]
- 00889474 bytes 00013fd6
+ 0088bc5c bytes 00013fd6
~~~


<a id="compare-33879330405ec9974e78545a4f28218b"></a>

### [`00889488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889488.md) → [`0088bc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bc70.md) FUN_0088bc70

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008894a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889488.md#insn-008894a4) · [`008894c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889488.md#insn-008894c4)
- 新版 [`0088bc8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bc70.md#insn-0088bc8c) · [`0088bcac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bc70.md#insn-0088bcac)

~~~diff
- 008894a4 ["INT_ADD", "register:40f0:8", ["const:8894a4:8", "const:4:8"]]
- 008894a4 ["CALL", null, ["callee:00c58950:8"]]
+ 0088bc8c ["INT_ADD", "register:40f0:8", ["const:88bc8c:8", "const:4:8"]]
+ 0088bc8c ["CALL", null, ["callee:00c58950:8"]]
- 008894a4 bytes df2e0f94
+ 0088bc8c bytes 31330f94
- 008894c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 008894c4 ["INT_ADD", "register:40f0:8", ["const:8894c4:8", "const:4:8"]]
- 008894c4 ["CALLIND", null, ["register:0:8"]]
+ 0088bcac ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088bcac ["INT_ADD", "register:40f0:8", ["const:88bcac:8", "const:4:8"]]
+ 0088bcac ["CALLIND", null, ["register:0:8"]]
- 008894c4 bytes 00013fd6
+ 0088bcac bytes 00013fd6
~~~


<a id="compare-9f863b969808f656dacdf0c2cfa49eb7"></a>

### [`008894d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/008894d8.md) → [`0088bcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bcc0.md) FUN_0088bcc0

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008894f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/008894d8.md#insn-008894f4) · [`00889514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/008894d8.md#insn-00889514)
- 新版 [`0088bcdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bcc0.md#insn-0088bcdc) · [`0088bcfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bcc0.md#insn-0088bcfc)

~~~diff
- 008894f4 ["INT_ADD", "register:40f0:8", ["const:8894f4:8", "const:4:8"]]
- 008894f4 ["CALL", null, ["callee:00c58950:8"]]
+ 0088bcdc ["INT_ADD", "register:40f0:8", ["const:88bcdc:8", "const:4:8"]]
+ 0088bcdc ["CALL", null, ["callee:00c58950:8"]]
- 008894f4 bytes cb2e0f94
+ 0088bcdc bytes 1d330f94
- 00889514 ["COPY", "register:0:8", ["register:4040:8"]]
- 00889514 ["INT_ADD", "register:40f0:8", ["const:889514:8", "const:4:8"]]
- 00889514 ["CALLIND", null, ["register:0:8"]]
+ 0088bcfc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088bcfc ["INT_ADD", "register:40f0:8", ["const:88bcfc:8", "const:4:8"]]
+ 0088bcfc ["CALLIND", null, ["register:0:8"]]
- 00889514 bytes 00013fd6
+ 0088bcfc bytes 00013fd6
~~~


<a id="compare-5db770277685d1d7cc41e17ebde2492d"></a>

### [`00889528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889528.md) → [`0088bd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bd10.md) FUN_0088bd10

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00888c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888c44.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0088b42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b42c.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00889544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889528.md#insn-00889544) · [`00889564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889528.md#insn-00889564)
- 新版 [`0088bd2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bd10.md#insn-0088bd2c) · [`0088bd4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bd10.md#insn-0088bd4c)

~~~diff
- 00889544 ["INT_ADD", "register:40f0:8", ["const:889544:8", "const:4:8"]]
- 00889544 ["CALL", null, ["callee:00c58950:8"]]
+ 0088bd2c ["INT_ADD", "register:40f0:8", ["const:88bd2c:8", "const:4:8"]]
+ 0088bd2c ["CALL", null, ["callee:00c58950:8"]]
- 00889544 bytes b72e0f94
+ 0088bd2c bytes 09330f94
- 00889564 ["COPY", "register:0:8", ["register:4040:8"]]
- 00889564 ["INT_ADD", "register:40f0:8", ["const:889564:8", "const:4:8"]]
- 00889564 ["CALLIND", null, ["register:0:8"]]
+ 0088bd4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088bd4c ["INT_ADD", "register:40f0:8", ["const:88bd4c:8", "const:4:8"]]
+ 0088bd4c ["CALLIND", null, ["register:0:8"]]
- 00889564 bytes 00013fd6
+ 0088bd4c bytes 00013fd6
~~~


<a id="compare-efbb3b6285391d8c1e3e9ae270b0d0ab"></a>

### [`0088b6f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b6f4.md) → [`0088dedc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088dedc.md) FUN_0088dedc

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00b38e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b38/00b38e9c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00b3c7d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3c/00b3c7d8.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0088b724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b6f4.md#insn-0088b724) · [`0088b750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b6f4.md#insn-0088b750) · [`0088b780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b6f4.md#insn-0088b780)
- 新版 [`0088df0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088dedc.md#insn-0088df0c) · [`0088df38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088dedc.md#insn-0088df38) · [`0088df68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088dedc.md#insn-0088df68)

~~~diff
- 0088b724 ["INT_ADD", "register:40f0:8", ["const:88b724:8", "const:4:8"]]
- 0088b724 ["CALL", null, ["callee:00b3c7d8:8"]]
+ 0088df0c ["INT_ADD", "register:40f0:8", ["const:88df0c:8", "const:4:8"]]
+ 0088df0c ["CALL", null, ["callee:00b3c7d8:8"]]
- 0088b724 bytes deb50a94
+ 0088df0c bytes 33ba0a94
- 0088b750 ["COPY", "register:0:8", ["register:4040:8"]]
- 0088b750 ["INT_ADD", "register:40f0:8", ["const:88b750:8", "const:4:8"]]
- 0088b750 ["CALLIND", null, ["register:0:8"]]
+ 0088df38 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088df38 ["INT_ADD", "register:40f0:8", ["const:88df38:8", "const:4:8"]]
+ 0088df38 ["CALLIND", null, ["register:0:8"]]
- 0088b750 bytes 00013fd6
+ 0088df38 bytes 00013fd6
- 0088b780 ["COPY", "register:0:8", ["register:4040:8"]]
- 0088b780 ["INT_ADD", "register:40f0:8", ["const:88b780:8", "const:4:8"]]
- 0088b780 ["CALLIND", null, ["register:0:8"]]
+ 0088df68 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088df68 ["INT_ADD", "register:40f0:8", ["const:88df68:8", "const:4:8"]]
+ 0088df68 ["CALLIND", null, ["register:0:8"]]
- 0088b780 bytes 00013fd6
+ 0088df68 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-efa2a1b086f31dbe87d53c461434d0d6"></a>

### [`0088ceb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088ceb4.md) → [`0088f69c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f69c.md) FUN_0088f69c

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0088ced8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088ceb4.md#insn-0088ced8)
- 新版 [`0088f6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f69c.md#insn-0088f6c0)

~~~diff
- 0088ced8 ["INT_ADD", "register:40f0:8", ["const:88ced8:8", "const:4:8"]]
- 0088ced8 ["CALL", null, ["callee:0045c314:8"]]
+ 0088f6c0 ["INT_ADD", "register:40f0:8", ["const:88f6c0:8", "const:4:8"]]
+ 0088f6c0 ["CALL", null, ["callee:0045c314:8"]]
- 0088ced8 bytes 8334ef97
+ 0088f6c0 bytes 1533ef97
~~~


<a id="compare-4df182003c34b0c71ae7f7c2a0d52b16"></a>

### [`008acbc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ac/008acbc8.md) → [`008af3a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008af/008af3a8.md) FUN_008af3a8

採用 · 移動量 `+0x27e0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008acbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ac/008acbc8.md#insn-008acbe0)
- 新版 [`008af3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008af/008af3a8.md#insn-008af3c0)

~~~diff
- 008acbe0 ["INT_ADD", "register:40f0:8", ["const:8acbe0:8", "const:4:8"]]
- 008acbe0 ["CALL", null, ["callee:005c3dc8:8"]]
+ 008af3c0 ["INT_ADD", "register:40f0:8", ["const:8af3c0:8", "const:4:8"]]
+ 008af3c0 ["CALL", null, ["callee:005c3dc8:8"]]
- 008acbe0 bytes ef53f497
+ 008af3c0 bytes 8252f497
~~~


<a id="compare-6b370ed07226573794f2e1eeeddbcf2a"></a>

### [`008b1d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b1/008b1d94.md) → [`008b4574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008b4/008b4574.md) FUN_008b4574

採用 · 移動量 `+0x27e0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`008b1d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b1/008b1d44.md) [`008b1d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b1/008b1d94.md) · 呼出先 2件 [`008b1d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b1/008b1d94.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`008b4524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008b4/008b4524.md) [`008b4574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008b4/008b4574.md) · 呼出先 2件 [`008b4574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008b4/008b4574.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008b1db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b1/008b1d94.md#insn-008b1db4) · [`008b1dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b1/008b1d94.md#insn-008b1dc0)
- 新版 [`008b4594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008b4/008b4574.md#insn-008b4594) · [`008b45a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008b4/008b4574.md#insn-008b45a0)

~~~diff
- 008b1db4 ["INT_ADD", "register:40f0:8", ["const:8b1db4:8", "const:4:8"]]
- 008b1db4 ["CALL", null, ["local:b0:8"]]
+ 008b4594 ["INT_ADD", "register:40f0:8", ["const:8b4594:8", "const:4:8"]]
+ 008b4594 ["CALL", null, ["local:b0:8"]]
- 008b1db4 bytes f8ffff97
+ 008b4594 bytes f8ffff97
- 008b1dc0 ["INT_ADD", "register:40f0:8", ["const:8b1dc0:8", "const:4:8"]]
- 008b1dc0 ["CALL", null, ["local:b0:8"]]
+ 008b45a0 ["INT_ADD", "register:40f0:8", ["const:8b45a0:8", "const:4:8"]]
+ 008b45a0 ["CALL", null, ["local:b0:8"]]
- 008b1dc0 bytes f5ffff97
+ 008b45a0 bytes f5ffff97
~~~


<a id="compare-065cdb1810c0b132d38e00aa62e242e1"></a>

### [`008b8230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8230.md) → [`008baa10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008baa10.md) FUN_008baa10

採用 · 移動量 `+0x27e0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00787114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00787/00787114.md) · 呼出先 1件 [`008150d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00815/008150d4.md)
- 新版 呼出元 1件 [`0078936c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00789/0078936c.md) · 呼出先 1件 [`0081779c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00817/0081779c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008b8268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8230.md#insn-008b8268)
- 新版 [`008baa48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008baa10.md#insn-008baa48)

~~~diff
- 008b8268 ["INT_ADD", "register:40f0:8", ["const:8b8268:8", "const:4:8"]]
- 008b8268 ["CALL", null, ["callee:0081779c:8"]]
+ 008baa48 ["INT_ADD", "register:40f0:8", ["const:8baa48:8", "const:4:8"]]
+ 008baa48 ["CALL", null, ["callee:0081779c:8"]]
- 008b8268 bytes 9b73fd97
+ 008baa48 bytes 5573fd97
~~~


<a id="compare-ffff9fb8cfa27d3d43bc142a3c6fff28"></a>

### [`008b8d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d00.md) → [`008bb4e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bb/008bb4e0.md) FUN_008bb4e0

採用 · 移動量 `+0x27e0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 13件 [`0067ebf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0067e/0067ebf8.md) [`006b3c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3c24.md) [`006b3fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3fbc.md) [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) · 呼出先 1件 [`0086ade0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086ade0.md)
- 新版 呼出元 14件 [`00680c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00680/00680c40.md) [`006b5c5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b5/006b5c5c.md) [`006b5fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b5/006b5fec.md) [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) [`007c19e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c19e0.md) · 呼出先 1件 [`0086d5d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086d5d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "008bb4f4",
      "incomplete_value": true,
      "site": "008bb4f8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4000:8"
              ],
              [
                "leaf",
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 2
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`008b8d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d00.md#insn-008b8d18)
- 新版 [`008bb4f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bb/008bb4e0.md#insn-008bb4f8)

~~~diff
- 008b8d18 ["INT_ADD", "register:40f0:8", ["const:8b8d18:8", "const:4:8"]]
- 008b8d18 ["CALL", null, ["callee:0086d5d0:8"]]
+ 008bb4f8 ["INT_ADD", "register:40f0:8", ["const:8bb4f8:8", "const:4:8"]]
+ 008bb4f8 ["CALL", null, ["callee:0086d5d0:8"]]
- 008b8d18 bytes 32c8fe97
+ 008bb4f8 bytes 36c8fe97
~~~


<a id="compare-f58c308d5f08bb19ad71a5092c022327"></a>

### [`008ba44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba44c.md) → [`008bcc2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bcc2c.md) FUN_008bcc2c

採用 · 移動量 `+0x27e0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008ba498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba44c.md#insn-008ba498) · [`008ba4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba44c.md#insn-008ba4ac) · [`008ba4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba44c.md#insn-008ba4b4)
- 新版 [`008bcc78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bcc2c.md#insn-008bcc78) · [`008bcc8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bcc2c.md#insn-008bcc8c) · [`008bcc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bcc2c.md#insn-008bcc94)

~~~diff
- 008ba498 ["INT_ADD", "register:40f0:8", ["const:8ba498:8", "const:4:8"]]
- 008ba498 ["CALL", null, ["callee:00c58950:8"]]
+ 008bcc78 ["INT_ADD", "register:40f0:8", ["const:8bcc78:8", "const:4:8"]]
+ 008bcc78 ["CALL", null, ["callee:00c58950:8"]]
- 008ba498 bytes e26a0e94
+ 008bcc78 bytes 366f0e94
- 008ba4ac ["COPY", "register:0:8", ["register:4040:8"]]
- 008ba4ac ["INT_ADD", "register:40f0:8", ["const:8ba4ac:8", "const:4:8"]]
- 008ba4ac ["CALLIND", null, ["register:0:8"]]
+ 008bcc8c ["COPY", "register:0:8", ["register:4040:8"]]
+ 008bcc8c ["INT_ADD", "register:40f0:8", ["const:8bcc8c:8", "const:4:8"]]
+ 008bcc8c ["CALLIND", null, ["register:0:8"]]
- 008ba4ac bytes 00013fd6
+ 008bcc8c bytes 00013fd6
- 008ba4b4 ["INT_ADD", "register:40f0:8", ["const:8ba4b4:8", "const:4:8"]]
- 008ba4b4 ["CALL", null, ["callee:00c5cad0:8"]]
+ 008bcc94 ["INT_ADD", "register:40f0:8", ["const:8bcc94:8", "const:4:8"]]
+ 008bcc94 ["CALL", null, ["callee:00c5cad0:8"]]
- 008ba4b4 bytes 3f7b0e94
+ 008bcc94 bytes 8f7f0e94
~~~


<a id="compare-bde4d839cd3b95928f4a552c7414d397"></a>

### [`008ba604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba604.md) → [`008bcde4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bcde4.md) FUN_008bcde4

採用 · 移動量 `+0x27e0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 54件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`006280b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00628/006280b4.md) [`0068eb6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0068e/0068eb6c.md) [`0068f198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0068f/0068f198.md) [`0068f9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0068f/0068f9f0.md) · 呼出先 2件 [`0046de64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046de64.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 54件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`0062a0fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0062a/0062a0fc.md) [`00690ba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00690/00690ba4.md) [`006911d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00691/006911d0.md) [`00691a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00691/00691a28.md) · 呼出先 2件 [`00470094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470094.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008ba62c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba604.md#insn-008ba62c) · [`008ba654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba604.md#insn-008ba654)
- 新版 [`008bce0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bcde4.md#insn-008bce0c) · [`008bce34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bcde4.md#insn-008bce34)

~~~diff
- 008ba62c ["INT_ADD", "register:40f0:8", ["const:8ba62c:8", "const:4:8"]]
- 008ba62c ["CALL", null, ["callee:00470094:8"]]
+ 008bce0c ["INT_ADD", "register:40f0:8", ["const:8bce0c:8", "const:4:8"]]
+ 008bce0c ["CALL", null, ["callee:00470094:8"]]
- 008ba62c bytes 0eceee97
+ 008bce0c bytes a2ccee97
- 008ba654 ["INT_ADD", "register:40f0:8", ["const:8ba654:8", "const:4:8"]]
- 008ba654 ["CALL", null, ["callee:00c5cb30:8"]]
+ 008bce34 ["INT_ADD", "register:40f0:8", ["const:8bce34:8", "const:4:8"]]
+ 008bce34 ["CALL", null, ["callee:00c5cb30:8"]]
- 008ba654 bytes ef7a0e94
+ 008bce34 bytes 3f7f0e94
~~~


<a id="compare-4229830a43ab82149a6cc64c6c0e2c93"></a>

### [`008baa10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008baa10.md) → [`008bd1f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bd/008bd1f0.md) FUN_008bd1f0

採用 · 移動量 `+0x27e0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 38件 [`0060e4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e4c4.md) [`00634e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00634/00634e64.md) [`00670374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00670/00670374.md) [`0068eb6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0068e/0068eb6c.md) [`0068f198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0068f/0068f198.md) · 呼出先 2件 [`008bd714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008bd/008bd714.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 38件 [`00610514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00610/00610514.md) [`00636eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00636/00636eac.md) [`006723b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00672/006723b8.md) [`00690ba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00690/00690ba4.md) [`006911d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00691/006911d0.md) · 呼出先 2件 [`008bfef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bf/008bfef4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008baa50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008baa10.md#insn-008baa50) · [`008baa7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008baa10.md#insn-008baa7c) · [`008baa8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008baa10.md#insn-008baa8c)
- 新版 [`008bd230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bd/008bd1f0.md#insn-008bd230) · [`008bd25c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bd/008bd1f0.md#insn-008bd25c) · [`008bd26c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bd/008bd1f0.md#insn-008bd26c)

~~~diff
- 008baa50 ["COPY", "register:0:8", ["register:4048:8"]]
- 008baa50 ["INT_ADD", "register:40f0:8", ["const:8baa50:8", "const:4:8"]]
- 008baa50 ["CALLIND", null, ["register:0:8"]]
+ 008bd230 ["COPY", "register:0:8", ["register:4048:8"]]
+ 008bd230 ["INT_ADD", "register:40f0:8", ["const:8bd230:8", "const:4:8"]]
+ 008bd230 ["CALLIND", null, ["register:0:8"]]
- 008baa50 bytes 20013fd6
+ 008bd230 bytes 20013fd6
- 008baa7c ["COPY", "register:0:8", ["register:4040:8"]]
- 008baa7c ["INT_ADD", "register:40f0:8", ["const:8baa7c:8", "const:4:8"]]
- 008baa7c ["CALLIND", null, ["register:0:8"]]
+ 008bd25c ["COPY", "register:0:8", ["register:4040:8"]]
+ 008bd25c ["INT_ADD", "register:40f0:8", ["const:8bd25c:8", "const:4:8"]]
+ 008bd25c ["CALLIND", null, ["register:0:8"]]
- 008baa7c bytes 00013fd6
+ 008bd25c bytes 00013fd6
- 008baa8c ["INT_ADD", "register:40f0:8", ["const:8baa8c:8", "const:4:8"]]
- 008baa8c ["CALL", null, ["callee:008bfef4:8"]]
+ 008bd26c ["INT_ADD", "register:40f0:8", ["const:8bd26c:8", "const:4:8"]]
+ 008bd26c ["CALL", null, ["callee:008bfef4:8"]]
- 008baa8c bytes 220b0094
+ 008bd26c bytes 220b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-70bf57a75dc0a8e67480237e5bb8a947"></a>

### [`008bd4b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008bd/008bd4b8.md) → [`008bfc98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bf/008bfc98.md) FUN_008bfc98

採用 · 移動量 `+0x27e0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008bd52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008bd/008bd4b8.md#insn-008bd52c) · [`008bd540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008bd/008bd4b8.md#insn-008bd540) · [`008bd548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008bd/008bd4b8.md#insn-008bd548)
- 新版 [`008bfd0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bf/008bfc98.md#insn-008bfd0c) · [`008bfd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bf/008bfc98.md#insn-008bfd20) · [`008bfd28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bf/008bfc98.md#insn-008bfd28)

~~~diff
- 008bd52c ["INT_ADD", "register:40f0:8", ["const:8bd52c:8", "const:4:8"]]
- 008bd52c ["CALL", null, ["callee:00c58950:8"]]
+ 008bfd0c ["INT_ADD", "register:40f0:8", ["const:8bfd0c:8", "const:4:8"]]
+ 008bfd0c ["CALL", null, ["callee:00c58950:8"]]
- 008bd52c bytes bd5e0e94
+ 008bfd0c bytes 11630e94
- 008bd540 ["COPY", "register:0:8", ["register:4040:8"]]
- 008bd540 ["INT_ADD", "register:40f0:8", ["const:8bd540:8", "const:4:8"]]
- 008bd540 ["CALLIND", null, ["register:0:8"]]
+ 008bfd20 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008bfd20 ["INT_ADD", "register:40f0:8", ["const:8bfd20:8", "const:4:8"]]
+ 008bfd20 ["CALLIND", null, ["register:0:8"]]
- 008bd540 bytes 00013fd6
+ 008bfd20 bytes 00013fd6
- 008bd548 ["INT_ADD", "register:40f0:8", ["const:8bd548:8", "const:4:8"]]
- 008bd548 ["CALL", null, ["callee:00c5cad0:8"]]
+ 008bfd28 ["INT_ADD", "register:40f0:8", ["const:8bfd28:8", "const:4:8"]]
+ 008bfd28 ["CALL", null, ["callee:00c5cad0:8"]]
- 008bd548 bytes 1a6f0e94
+ 008bfd28 bytes 6a730e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c210ecc8f866f095f8ca26a0a80c4d3"></a>

### [`008ce12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce12c.md) → [`008d0910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d0910.md) FUN_008d0910

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008ce184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce12c.md#insn-008ce184) · [`008ce198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce12c.md#insn-008ce198) · [`008ce1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce12c.md#insn-008ce1a0)
- 新版 [`008d0968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d0910.md#insn-008d0968) · [`008d097c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d0910.md#insn-008d097c) · [`008d0984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d0910.md#insn-008d0984)

~~~diff
- 008ce184 ["INT_ADD", "register:40f0:8", ["const:8ce184:8", "const:4:8"]]
- 008ce184 ["CALL", null, ["callee:00c58950:8"]]
+ 008d0968 ["INT_ADD", "register:40f0:8", ["const:8d0968:8", "const:4:8"]]
+ 008d0968 ["CALL", null, ["callee:00c58950:8"]]
- 008ce184 bytes a71b0e94
+ 008d0968 bytes fa1f0e94
- 008ce198 ["COPY", "register:0:8", ["register:4040:8"]]
- 008ce198 ["INT_ADD", "register:40f0:8", ["const:8ce198:8", "const:4:8"]]
- 008ce198 ["CALLIND", null, ["register:0:8"]]
+ 008d097c ["COPY", "register:0:8", ["register:4040:8"]]
+ 008d097c ["INT_ADD", "register:40f0:8", ["const:8d097c:8", "const:4:8"]]
+ 008d097c ["CALLIND", null, ["register:0:8"]]
- 008ce198 bytes 00013fd6
+ 008d097c bytes 00013fd6
- 008ce1a0 ["INT_ADD", "register:40f0:8", ["const:8ce1a0:8", "const:4:8"]]
- 008ce1a0 ["CALL", null, ["callee:00c5cad0:8"]]
+ 008d0984 ["INT_ADD", "register:40f0:8", ["const:8d0984:8", "const:4:8"]]
+ 008d0984 ["CALL", null, ["callee:00c5cad0:8"]]
- 008ce1a0 bytes 042c0e94
+ 008d0984 bytes 53300e94
~~~


<a id="compare-71c1ed895c9178b49883f35464e256be"></a>

### [`008d1158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1158.md) → [`008d393c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d393c.md) FUN_008d393c

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008c710c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c7/008c710c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008c98f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008c9/008c98f0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008d1178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1158.md#insn-008d1178)
- 新版 [`008d395c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d393c.md#insn-008d395c)

~~~diff
- 008d1178 ["INT_ADD", "register:40f0:8", ["const:8d1178:8", "const:4:8"]]
- 008d1178 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008d395c ["INT_ADD", "register:40f0:8", ["const:8d395c:8", "const:4:8"]]
+ 008d395c ["CALL", null, ["callee:00c5cb00:8"]]
- 008d1178 bytes 1a200e94
+ 008d395c bytes 69240e94
~~~


<a id="compare-4620784aa35001996f88b1ccef858fdf"></a>

### [`008d31dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d3/008d31dc.md) → [`008d59c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d5/008d59c0.md) FUN_008d59c0

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) · 呼出先 3件 [`0048d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md) [`00a36f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a36f48.md) [`00a39f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a39f9c.md)
- 新版 呼出元 1件 [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) · 呼出先 3件 [`0048f424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f424.md) [`00a3a0f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3a/00a3a0f4.md) [`00a3d144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3d/00a3d144.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008d31ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d3/008d31dc.md#insn-008d31ec) · [`008d31f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d3/008d31dc.md#insn-008d31f4) · [`008d3200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d3/008d31dc.md#insn-008d3200)
- 新版 [`008d59d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d5/008d59c0.md#insn-008d59d0) · [`008d59d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d5/008d59c0.md#insn-008d59d8) · [`008d59e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d5/008d59c0.md#insn-008d59e4)

~~~diff
- 008d31ec ["INT_ADD", "register:40f0:8", ["const:8d31ec:8", "const:4:8"]]
- 008d31ec ["CALL", null, ["callee:00a3a0f4:8"]]
+ 008d59d0 ["INT_ADD", "register:40f0:8", ["const:8d59d0:8", "const:4:8"]]
+ 008d59d0 ["CALL", null, ["callee:00a3a0f4:8"]]
- 008d31ec bytes 578f0594
+ 008d59d0 bytes c9910594
- 008d31f4 ["INT_ADD", "register:40f0:8", ["const:8d31f4:8", "const:4:8"]]
- 008d31f4 ["CALL", null, ["callee:0048f424:8"]]
+ 008d59d8 ["INT_ADD", "register:40f0:8", ["const:8d59d8:8", "const:4:8"]]
+ 008d59d8 ["CALL", null, ["callee:0048f424:8"]]
- 008d31f4 bytes 00e8ee97
+ 008d59d8 bytes 93e6ee97
- 008d3200 ["INT_ADD", "register:40f0:8", ["const:8d3200:8", "const:4:8"]]
- 008d3200 ["CALL", null, ["callee:00a3d144:8"]]
+ 008d59e4 ["INT_ADD", "register:40f0:8", ["const:8d59e4:8", "const:4:8"]]
+ 008d59e4 ["CALL", null, ["callee:00a3d144:8"]]
- 008d3200 bytes 679b0594
+ 008d59e4 bytes d89d0594
~~~


<a id="compare-f32b35f65c52c360edf5813af94ee8d5"></a>

### [`008d7ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d7/008d7ff8.md) → [`008da7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008da/008da7dc.md) FUN_008da7dc

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008d8014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d7/008d7ff8.md#insn-008d8014) · [`008d8034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d7/008d7ff8.md#insn-008d8034)
- 新版 [`008da7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008da/008da7dc.md#insn-008da7f8) · [`008da818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008da/008da7dc.md#insn-008da818)

~~~diff
- 008d8014 ["INT_ADD", "register:40f0:8", ["const:8d8014:8", "const:4:8"]]
- 008d8014 ["CALL", null, ["callee:00c58950:8"]]
+ 008da7f8 ["INT_ADD", "register:40f0:8", ["const:8da7f8:8", "const:4:8"]]
+ 008da7f8 ["CALL", null, ["callee:00c58950:8"]]
- 008d8014 bytes 03f40d94
+ 008da7f8 bytes 56f80d94
- 008d8034 ["COPY", "register:0:8", ["register:4040:8"]]
- 008d8034 ["INT_ADD", "register:40f0:8", ["const:8d8034:8", "const:4:8"]]
- 008d8034 ["CALLIND", null, ["register:0:8"]]
+ 008da818 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008da818 ["INT_ADD", "register:40f0:8", ["const:8da818:8", "const:4:8"]]
+ 008da818 ["CALLIND", null, ["register:0:8"]]
- 008d8034 bytes 00013fd6
+ 008da818 bytes 00013fd6
~~~


<a id="compare-f51f285792c92eed2302b14687398875"></a>

### [`008d94bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d94bc.md) → [`008dbca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbca0.md) FUN_008dbca0

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`008d9244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9244.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`008dba28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dba28.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008d94cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d94bc.md#insn-008d94cc)
- 新版 [`008dbcb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbca0.md#insn-008dbcb0)

~~~diff
- 008d94cc ["INT_ADD", "register:40f0:8", ["const:8d94cc:8", "const:4:8"]]
- 008d94cc ["CALL", null, ["callee:008dba28:8"]]
+ 008dbcb0 ["INT_ADD", "register:40f0:8", ["const:8dbcb0:8", "const:4:8"]]
+ 008dbcb0 ["CALL", null, ["callee:008dba28:8"]]
- 008d94cc bytes 5effff97
+ 008dbcb0 bytes 5effff97
~~~


<a id="compare-5f9d6f4db65caaaebd3c22dd57ca98b5"></a>

### [`008d95b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d95b4.md) → [`008dbd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd98.md) FUN_008dbd98

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008d855c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d855c.md) · 呼出先 5件 [`008d95a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d95a0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`008dad40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008da/008dad40.md) · 呼出先 5件 [`008dbd84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd84.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008d9608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d95b4.md#insn-008d9608) · [`008d966c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d95b4.md#insn-008d966c) · [`008d9694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d95b4.md#insn-008d9694)
- 新版 [`008dbdec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd98.md#insn-008dbdec) · [`008dbe50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd98.md#insn-008dbe50) · [`008dbe78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd98.md#insn-008dbe78)

~~~diff
- 008d9608 ["INT_ADD", "register:40f0:8", ["const:8d9608:8", "const:4:8"]]
- 008d9608 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008dbdec ["INT_ADD", "register:40f0:8", ["const:8dbdec:8", "const:4:8"]]
+ 008dbdec ["CALL", null, ["callee:00c5cb00:8"]]
- 008d9608 bytes f6fe0d94
+ 008dbdec bytes 45030e94
- 008d966c ["INT_ADD", "register:40f0:8", ["const:8d966c:8", "const:4:8"]]
- 008d966c ["CALL", null, ["callee:00c5cae0:8"]]
+ 008dbe50 ["INT_ADD", "register:40f0:8", ["const:8dbe50:8", "const:4:8"]]
+ 008dbe50 ["CALL", null, ["callee:00c5cae0:8"]]
- 008d966c bytes d5fe0d94
+ 008dbe50 bytes 24030e94
- 008d9694 ["INT_ADD", "register:40f0:8", ["const:8d9694:8", "const:4:8"]]
- 008d9694 ["CALL", null, ["callee:00c5cc50:8"]]
+ 008dbe78 ["INT_ADD", "register:40f0:8", ["const:8dbe78:8", "const:4:8"]]
+ 008dbe78 ["CALL", null, ["callee:00c5cc50:8"]]
- 008d9694 bytes 27ff0d94
+ 008dbe78 bytes 76030e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-417fa165128c93fd77c94aa0ef3065b8"></a>

### [`008dad74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dad74.md) → [`008dd558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd558.md) FUN_008dd558

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008d3ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d3/008d3ea0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008d6684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d6/008d6684.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008dad94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dad74.md#insn-008dad94)
- 新版 [`008dd578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd558.md#insn-008dd578)

~~~diff
- 008dad94 ["INT_ADD", "register:40f0:8", ["const:8dad94:8", "const:4:8"]]
- 008dad94 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008dd578 ["INT_ADD", "register:40f0:8", ["const:8dd578:8", "const:4:8"]]
+ 008dd578 ["CALL", null, ["callee:00c5cb00:8"]]
- 008dad94 bytes 13f90d94
+ 008dd578 bytes 62fd0d94
~~~


<a id="compare-7a6d73a0fa9224f53560cbfab0dbbddb"></a>

### [`008dbabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008dbabc.md) → [`008de2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de2a0.md) FUN_008de2a0

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`008d67f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d67f4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008d8fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d8/008d8fd8.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008dbaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008dbabc.md#insn-008dbaf8)
- 新版 [`008de2dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de2a0.md#insn-008de2dc)

~~~diff
- 008dbaf8 ["COPY", "register:0:8", ["register:4040:8"]]
- 008dbaf8 ["INT_ADD", "register:40f0:8", ["const:8dbaf8:8", "const:4:8"]]
- 008dbaf8 ["CALLIND", null, ["register:0:8"]]
+ 008de2dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 008de2dc ["INT_ADD", "register:40f0:8", ["const:8de2dc:8", "const:4:8"]]
+ 008de2dc ["CALLIND", null, ["register:0:8"]]
- 008dbaf8 bytes 00013fd6
+ 008de2dc bytes 00013fd6
~~~


<a id="compare-c9899550ad6d584dbbfd00229f08edc5"></a>

### [`008dc1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc1c0.md) → [`008de9a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de9a4.md) FUN_008de9a4

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`008d8048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8048.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008da82c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008da/008da82c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008dc1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc1c0.md#insn-008dc1fc)
- 新版 [`008de9e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de9a4.md#insn-008de9e0)

~~~diff
- 008dc1fc ["COPY", "register:0:8", ["register:4040:8"]]
- 008dc1fc ["INT_ADD", "register:40f0:8", ["const:8dc1fc:8", "const:4:8"]]
- 008dc1fc ["CALLIND", null, ["register:0:8"]]
+ 008de9e0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008de9e0 ["INT_ADD", "register:40f0:8", ["const:8de9e0:8", "const:4:8"]]
+ 008de9e0 ["CALLIND", null, ["register:0:8"]]
- 008dc1fc bytes 00013fd6
+ 008de9e0 bytes 00013fd6
~~~


<a id="compare-758a0320e2f61d7c289025f698e2a99c"></a>

### [`008e195c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e195c.md) → [`008e4138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e4138.md) FUN_008e4138

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008de45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008de/008de45c.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0086b31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b31c.md) [`008e1afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e1afc.md) [`008e1d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e1d94.md) [`008e1da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e1da8.md)
- 新版 呼出元 1件 [`008e0c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e0/008e0c40.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0086db0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086db0c.md) [`008e42d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e42d8.md) [`008e4570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e4570.md) [`008e4584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e4584.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e19e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e195c.md#insn-008e19e0) · [`008e1a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e195c.md#insn-008e1a04) · [`008e1a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e195c.md#insn-008e1a34)
- 新版 [`008e41bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e4138.md#insn-008e41bc) · [`008e41e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e4138.md#insn-008e41e0) · [`008e4210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e4138.md#insn-008e4210)

~~~diff
- 008e19e0 ["INT_ADD", "register:40f0:8", ["const:8e19e0:8", "const:4:8"]]
- 008e19e0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008e41bc ["INT_ADD", "register:40f0:8", ["const:8e41bc:8", "const:4:8"]]
+ 008e41bc ["CALL", null, ["callee:00c5cae0:8"]]
- 008e19e0 bytes f8dd0d94
+ 008e41bc bytes 49e20d94
- 008e1a04 ["INT_ADD", "register:40f0:8", ["const:8e1a04:8", "const:4:8"]]
- 008e1a04 ["CALL", null, ["callee:008e42d8:8"]]
+ 008e41e0 ["INT_ADD", "register:40f0:8", ["const:8e41e0:8", "const:4:8"]]
+ 008e41e0 ["CALL", null, ["callee:008e42d8:8"]]
- 008e1a04 bytes 3e000094
+ 008e41e0 bytes 3e000094
- 008e1a34 ["INT_ADD", "register:40f0:8", ["const:8e1a34:8", "const:4:8"]]
- 008e1a34 ["CALL", null, ["callee:008e4584:8"]]
+ 008e4210 ["INT_ADD", "register:40f0:8", ["const:8e4210:8", "const:4:8"]]
+ 008e4210 ["CALL", null, ["callee:008e4584:8"]]
- 008e1a34 bytes dd000094
+ 008e4210 bytes dd000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7157eae4643cbe0f164a6b83efc74211"></a>

### [`008e1afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e1afc.md) → [`008e42d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e42d8.md) FUN_008e42d8

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`008de45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008de/008de45c.md) [`008e195c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e195c.md) · 呼出先 2件 [`006d62b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d62b8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 2件 [`008e0c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e0/008e0c40.md) [`008e4138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e4138.md) · 呼出先 2件 [`006d839c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d8/006d839c.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e1b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e1afc.md#insn-008e1b2c) · [`008e1b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e1afc.md#insn-008e1b60) · [`008e1b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e1afc.md#insn-008e1b84)
- 新版 [`008e4308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e42d8.md#insn-008e4308) · [`008e433c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e42d8.md#insn-008e433c) · [`008e4360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e42d8.md#insn-008e4360)

~~~diff
- 008e1b2c ["INT_ADD", "register:40f0:8", ["const:8e1b2c:8", "const:4:8"]]
- 008e1b2c ["CALL", null, ["callee:00c58920:8"]]
+ 008e4308 ["INT_ADD", "register:40f0:8", ["const:8e4308:8", "const:4:8"]]
+ 008e4308 ["CALL", null, ["callee:00c58920:8"]]
- 008e1b2c bytes 31cd0d94
+ 008e4308 bytes 86d10d94
- 008e1b60 ["INT_ADD", "register:40f0:8", ["const:8e1b60:8", "const:4:8"]]
- 008e1b60 ["CALL", null, ["callee:006d839c:8"]]
+ 008e433c ["INT_ADD", "register:40f0:8", ["const:8e433c:8", "const:4:8"]]
+ 008e433c ["CALL", null, ["callee:006d839c:8"]]
- 008e1b60 bytes d6d1f797
+ 008e433c bytes 18d0f797
- 008e1b84 ["INT_ADD", "register:40f0:8", ["const:8e1b84:8", "const:4:8"]]
- 008e1b84 ["CALL", null, ["callee:006d839c:8"]]
+ 008e4360 ["INT_ADD", "register:40f0:8", ["const:8e4360:8", "const:4:8"]]
+ 008e4360 ["CALL", null, ["callee:006d839c:8"]]
- 008e1b84 bytes cdd1f797
+ 008e4360 bytes 0fd0f797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2aeae3dcab3aa327a51cff06c383cea4"></a>

### [`008e1d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e1d40.md) → [`008e451c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e451c.md) FUN_008e451c

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0086b31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b31c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0086db0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086db0c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e1d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e1d40.md#insn-008e1d64)
- 新版 [`008e4540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e451c.md#insn-008e4540)

~~~diff
- 008e1d64 ["INT_ADD", "register:40f0:8", ["const:8e1d64:8", "const:4:8"]]
- 008e1d64 ["CALL", null, ["callee:0086db0c:8"]]
+ 008e4540 ["INT_ADD", "register:40f0:8", ["const:8e4540:8", "const:4:8"]]
+ 008e4540 ["CALL", null, ["callee:0086db0c:8"]]
- 008e1d64 bytes 6e25fe97
+ 008e4540 bytes 7325fe97
~~~


<a id="compare-6ef1061ab68e67f364bbfc27e711b72e"></a>

### [`008e3390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e3390.md) → [`008e5b6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e5/008e5b6c.md) FUN_008e5b6c

採用 · 移動量 `+0x27dc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008e5d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e5d08.md) · 呼出先 8件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0046db20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046db20.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`008e84e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e84e4.md) · 呼出先 8件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0046fd50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fd50.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e34d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e3390.md#insn-008e34d4) · [`008e3508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e3390.md#insn-008e3508) · [`008e3558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e3390.md#insn-008e3558)
- 新版 [`008e5cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e5/008e5b6c.md#insn-008e5cb0) · [`008e5ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e5/008e5b6c.md#insn-008e5ce4) · [`008e5d34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e5/008e5b6c.md#insn-008e5d34)

~~~diff
- 008e34d4 ["INT_ADD", "register:40f0:8", ["const:8e34d4:8", "const:4:8"]]
- 008e34d4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008e5cb0 ["INT_ADD", "register:40f0:8", ["const:8e5cb0:8", "const:4:8"]]
+ 008e5cb0 ["CALL", null, ["callee:00c5cae0:8"]]
- 008e34d4 bytes 3bd70d94
+ 008e5cb0 bytes 8cdb0d94
- 008e3508 ["INT_ADD", "register:40f0:8", ["const:8e3508:8", "const:4:8"]]
- 008e3508 ["CALL", null, ["callee:0043e144:8"]]
+ 008e5ce4 ["INT_ADD", "register:40f0:8", ["const:8e5ce4:8", "const:4:8"]]
+ 008e5ce4 ["CALL", null, ["callee:0043e144:8"]]
- 008e3508 bytes 8362ed97
+ 008e5ce4 bytes 1861ed97
- 008e3558 ["INT_ADD", "register:40f0:8", ["const:8e3558:8", "const:4:8"]]
- 008e3558 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008e5d34 ["INT_ADD", "register:40f0:8", ["const:8e5d34:8", "const:4:8"]]
+ 008e5d34 ["CALL", null, ["callee:00c5cae0:8"]]
- 008e3558 bytes 1ad70d94
+ 008e5d34 bytes 6bdb0d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-686a5edfc9a9ff2d5fff7f0a2256a34b"></a>

### [`008e3b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e3b54.md) → [`008e6330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6330.md) FUN_008e6330

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008e5d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e5d08.md) · 呼出先 3件 [`0046db20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046db20.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008e84e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e84e4.md) · 呼出先 3件 [`0046fd50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fd50.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e3b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e3b54.md#insn-008e3b78) · [`008e3bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e3b54.md#insn-008e3bb4) · [`008e3bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e3b54.md#insn-008e3bd0)
- 新版 [`008e6354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6330.md#insn-008e6354) · [`008e6390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6330.md#insn-008e6390) · [`008e63ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6330.md#insn-008e63ac)

~~~diff
- 008e3b78 ["INT_ADD", "register:40f0:8", ["const:8e3b78:8", "const:4:8"]]
- 008e3b78 ["CALL", null, ["callee:0046fd50:8"]]
+ 008e6354 ["INT_ADD", "register:40f0:8", ["const:8e6354:8", "const:4:8"]]
+ 008e6354 ["CALL", null, ["callee:0046fd50:8"]]
- 008e3b78 bytes ea27ee97
+ 008e6354 bytes 7f26ee97
- 008e3bb4 ["INT_ADD", "register:40f0:8", ["const:8e3bb4:8", "const:4:8"]]
- 008e3bb4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008e6390 ["INT_ADD", "register:40f0:8", ["const:8e6390:8", "const:4:8"]]
+ 008e6390 ["CALL", null, ["callee:00c5cae0:8"]]
- 008e3bb4 bytes 83d50d94
+ 008e6390 bytes d4d90d94
- 008e3bd0 ["INT_ADD", "register:40f0:8", ["const:8e3bd0:8", "const:4:8"]]
- 008e3bd0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008e63ac ["INT_ADD", "register:40f0:8", ["const:8e63ac:8", "const:4:8"]]
+ 008e63ac ["CALL", null, ["callee:00c5cae0:8"]]
- 008e3bd0 bytes 7cd50d94
+ 008e63ac bytes cdd90d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7cc01becb469dfe17cee8ee13a926908"></a>

### [`008e467c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e4/008e467c.md) → [`008e6e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6e58.md) FUN_008e6e58

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008e3c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e3c24.md) · 呼出先 1件 [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md)
- 新版 呼出元 1件 [`008e6400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6400.md) · 呼出先 1件 [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e46a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e4/008e467c.md#insn-008e46a0) · [`008e46b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e4/008e467c.md#insn-008e46b0) · [`008e46c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e4/008e467c.md#insn-008e46c0)
- 新版 [`008e6e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6e58.md#insn-008e6e7c) · [`008e6e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6e58.md#insn-008e6e8c) · [`008e6e9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6e58.md#insn-008e6e9c)

~~~diff
- 008e46a0 ["INT_ADD", "register:40f0:8", ["const:8e46a0:8", "const:4:8"]]
- 008e46a0 ["CALL", null, ["callee:00489edc:8"]]
+ 008e6e7c ["INT_ADD", "register:40f0:8", ["const:8e6e7c:8", "const:4:8"]]
+ 008e6e7c ["CALL", null, ["callee:00489edc:8"]]
- 008e46a0 bytes 838dee97
+ 008e6e7c bytes 188cee97
- 008e46b0 ["INT_ADD", "register:40f0:8", ["const:8e46b0:8", "const:4:8"]]
- 008e46b0 ["CALL", null, ["callee:00489edc:8"]]
+ 008e6e8c ["INT_ADD", "register:40f0:8", ["const:8e6e8c:8", "const:4:8"]]
+ 008e6e8c ["CALL", null, ["callee:00489edc:8"]]
- 008e46b0 bytes 7f8dee97
+ 008e6e8c bytes 148cee97
- 008e46c0 ["INT_ADD", "register:40f0:8", ["const:8e46c0:8", "const:4:8"]]
- 008e46c0 ["CALL", null, ["callee:00489edc:8"]]
+ 008e6e9c ["INT_ADD", "register:40f0:8", ["const:8e6e9c:8", "const:4:8"]]
+ 008e6e9c ["CALL", null, ["callee:00489edc:8"]]
- 008e46c0 bytes 7b8dee97
+ 008e6e9c bytes 108cee97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb9456e2ab4cc79bb21bd2fb7c2a7179"></a>

### [`008e5784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e5784.md) → [`008e7f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e7/008e7f60.md) FUN_008e7f60

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008409e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00840/008409e0.md) · 呼出先 2件 [`0046eb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eb34.md) [`0046f268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f268.md)
- 新版 呼出元 1件 [`0084311c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00843/0084311c.md) · 呼出先 2件 [`00470d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d64.md) [`00471498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/00471498.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e57e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e5784.md#insn-008e57e8) · [`008e57f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e5784.md#insn-008e57f0) · [`008e57fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e5784.md#insn-008e57fc)
- 新版 [`008e7fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e7/008e7f60.md#insn-008e7fc4) · [`008e7fcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e7/008e7f60.md#insn-008e7fcc) · [`008e7fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e7/008e7f60.md#insn-008e7fd8)

~~~diff
- 008e57e8 ["INT_ADD", "register:40f0:8", ["const:8e57e8:8", "const:4:8"]]
- 008e57e8 ["CALL", null, ["callee:00471498:8"]]
+ 008e7fc4 ["INT_ADD", "register:40f0:8", ["const:8e7fc4:8", "const:4:8"]]
+ 008e7fc4 ["CALL", null, ["callee:00471498:8"]]
- 008e57e8 bytes a026ee97
+ 008e7fc4 bytes 3525ee97
- 008e57f0 ["INT_ADD", "register:40f0:8", ["const:8e57f0:8", "const:4:8"]]
- 008e57f0 ["CALL", null, ["callee:00470d64:8"]]
+ 008e7fcc ["INT_ADD", "register:40f0:8", ["const:8e7fcc:8", "const:4:8"]]
+ 008e7fcc ["CALL", null, ["callee:00470d64:8"]]
- 008e57f0 bytes d124ee97
+ 008e7fcc bytes 6623ee97
- 008e57fc ["INT_ADD", "register:40f0:8", ["const:8e57fc:8", "const:4:8"]]
- 008e57fc ["CALL", null, ["callee:00470d64:8"]]
+ 008e7fd8 ["INT_ADD", "register:40f0:8", ["const:8e7fd8:8", "const:4:8"]]
+ 008e7fd8 ["CALL", null, ["callee:00470d64:8"]]
- 008e57fc bytes ce24ee97
+ 008e7fd8 bytes 6323ee97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d6280b53a06b6c7c2ff898efda8f6b8a"></a>

### [`008e58c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e58c8.md) → [`008e80a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e80a4.md) FUN_008e80a4

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00869f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869f8c.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`0086c77c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c77c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e58e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e58c8.md#insn-008e58e0)
- 新版 [`008e80bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e80a4.md#insn-008e80bc)

~~~diff
- 008e58e0 ["INT_ADD", "register:40f0:8", ["const:8e58e0:8", "const:4:8"]]
- 008e58e0 ["CALL", null, ["callee:0086c77c:8"]]
+ 008e80bc ["INT_ADD", "register:40f0:8", ["const:8e80bc:8", "const:4:8"]]
+ 008e80bc ["CALL", null, ["callee:0086c77c:8"]]
- 008e58e0 bytes ab11fe97
+ 008e80bc bytes b011fe97
~~~


<a id="compare-440c6cc555828871718b9fbe55b3a05a"></a>

### [`008e58f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e58f8.md) → [`008e80d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e80d4.md) FUN_008e80d4

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`008e50b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e50b8.md) [`008ea928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea928.md) · 呼出先 12件 [`008e9658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9658.md) [`008e96d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e96d0.md) [`008e991c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e991c.md) [`008e99a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e99a4.md) [`008e99b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e99b8.md)
- 新版 呼出元 2件 [`008e7894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e7/008e7894.md) [`008ed104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed104.md) · 呼出先 12件 [`008ebe34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008ebe34.md) [`008ebeac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008ebeac.md) [`008ec0f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec0f8.md) [`008ec180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec180.md) [`008ec194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec194.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e5944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e58f8.md#insn-008e5944) · [`008e5998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e58f8.md#insn-008e5998) · [`008e59bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e58f8.md#insn-008e59bc)
- 新版 [`008e8120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e80d4.md#insn-008e8120) · [`008e8174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e80d4.md#insn-008e8174) · [`008e8198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e80d4.md#insn-008e8198)

~~~diff
- 008e5944 ["INT_ADD", "register:40f0:8", ["const:8e5944:8", "const:4:8"]]
- 008e5944 ["CALL", null, ["callee:008ebeac:8"]]
+ 008e8120 ["INT_ADD", "register:40f0:8", ["const:8e8120:8", "const:4:8"]]
+ 008e8120 ["CALL", null, ["callee:008ebeac:8"]]
- 008e5944 bytes 630f0094
+ 008e8120 bytes 630f0094
- 008e5998 ["INT_ADD", "register:40f0:8", ["const:8e5998:8", "const:4:8"]]
- 008e5998 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008e8174 ["INT_ADD", "register:40f0:8", ["const:8e8174:8", "const:4:8"]]
+ 008e8174 ["CALL", null, ["callee:00c5cae0:8"]]
- 008e5998 bytes 0ace0d94
+ 008e8174 bytes 5bd20d94
- 008e59bc ["INT_ADD", "register:40f0:8", ["const:8e59bc:8", "const:4:8"]]
- 008e59bc ["CALL", null, ["callee:008ec194:8"]]
+ 008e8198 ["INT_ADD", "register:40f0:8", ["const:8e8198:8", "const:4:8"]]
+ 008e8198 ["CALL", null, ["callee:008ec194:8"]]
- 008e59bc bytes ff0f0094
+ 008e8198 bytes ff0f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f77dc94cc5863ea9504cee849c18f296"></a>

### [`008e95e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e95e0.md) → [`008ebdbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008ebdbc.md) FUN_008ebdbc

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e9628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e95e0.md#insn-008e9628)
- 新版 [`008ebe04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008ebdbc.md#insn-008ebe04)

~~~diff
- 008e9628 ["INT_ADD", "register:40f0:8", ["const:8e9628:8", "const:4:8"]]
- 008e9628 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008ebe04 ["INT_ADD", "register:40f0:8", ["const:8ebe04:8", "const:4:8"]]
+ 008ebe04 ["CALL", null, ["callee:00c5cb00:8"]]
- 008e9628 bytes eebe0d94
+ 008ebe04 bytes 3fc30d94
~~~


<a id="compare-1618c821d597a61e4bc23d86a81a59c5"></a>

### [`008e9658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9658.md) → [`008ebe34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008ebe34.md) FUN_008ebe34

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008e58f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e58f8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008e80d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e80d4.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e96a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9658.md#insn-008e96a0)
- 新版 [`008ebe7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008ebe34.md#insn-008ebe7c)

~~~diff
- 008e96a0 ["INT_ADD", "register:40f0:8", ["const:8e96a0:8", "const:4:8"]]
- 008e96a0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008ebe7c ["INT_ADD", "register:40f0:8", ["const:8ebe7c:8", "const:4:8"]]
+ 008ebe7c ["CALL", null, ["callee:00c5cb00:8"]]
- 008e96a0 bytes d0be0d94
+ 008ebe7c bytes 21c30d94
~~~


<a id="compare-a85ec3a6139da6e58f43d308e39ad0c3"></a>

### [`008e96d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e96d0.md) → [`008ebeac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008ebeac.md) FUN_008ebeac

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008e58f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e58f8.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`008e982c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e982c.md) [`008e98b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e98b4.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`008e80d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e80d4.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`008ec008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec008.md) [`008ec090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec090.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e971c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e96d0.md#insn-008e971c) · [`008e979c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e96d0.md#insn-008e979c) · [`008e97ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e96d0.md#insn-008e97ec)
- 新版 [`008ebef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008ebeac.md#insn-008ebef8) · [`008ebf78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008ebeac.md#insn-008ebf78) · [`008ebfc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008ebeac.md#insn-008ebfc8)

~~~diff
- 008e971c ["INT_ADD", "register:40f0:8", ["const:8e971c:8", "const:4:8"]]
- 008e971c ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ebef8 ["INT_ADD", "register:40f0:8", ["const:8ebef8:8", "const:4:8"]]
+ 008ebef8 ["CALL", null, ["callee:00c5cae0:8"]]
- 008e971c bytes a9be0d94
+ 008ebef8 bytes fac20d94
- 008e979c ["INT_ADD", "register:40f0:8", ["const:8e979c:8", "const:4:8"]]
- 008e979c ["CALL", null, ["callee:0043e0c0:8"]]
+ 008ebf78 ["INT_ADD", "register:40f0:8", ["const:8ebf78:8", "const:4:8"]]
+ 008ebf78 ["CALL", null, ["callee:0043e0c0:8"]]
- 008e979c bytes bd49ed97
+ 008ebf78 bytes 5248ed97
- 008e97ec ["INT_ADD", "register:40f0:8", ["const:8e97ec:8", "const:4:8"]]
- 008e97ec ["CALL", null, ["callee:008ec090:8"]]
+ 008ebfc8 ["INT_ADD", "register:40f0:8", ["const:8ebfc8:8", "const:4:8"]]
+ 008ebfc8 ["CALL", null, ["callee:008ec090:8"]]
- 008e97ec bytes 32000094
+ 008ebfc8 bytes 32000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-27a5f40828c0aca11115165add1f0f98"></a>

### [`008e982c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e982c.md) → [`008ec008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec008.md) FUN_008ec008

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008e96d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e96d0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008ebeac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008ebeac.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e9890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e982c.md#insn-008e9890)
- 新版 [`008ec06c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec008.md#insn-008ec06c)

~~~diff
- 008e9890 ["INT_ADD", "register:40f0:8", ["const:8e9890:8", "const:4:8"]]
- 008e9890 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008ec06c ["INT_ADD", "register:40f0:8", ["const:8ec06c:8", "const:4:8"]]
+ 008ec06c ["CALL", null, ["callee:00c5cb00:8"]]
- 008e9890 bytes 54be0d94
+ 008ec06c bytes a5c20d94
~~~


<a id="compare-01dc46950fd24b943e4928011707b646"></a>

### [`008e98c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e98c8.md) → [`008ec0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec0a4.md) FUN_008ec0a4

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e9908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e98c8.md#insn-008e9908)
- 新版 [`008ec0e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec0a4.md#insn-008ec0e4)

~~~diff
- 008e9908 ["INT_ADD", "register:40f0:8", ["const:8e9908:8", "const:4:8"]]
- 008e9908 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008ec0e4 ["INT_ADD", "register:40f0:8", ["const:8ec0e4:8", "const:4:8"]]
+ 008ec0e4 ["CALL", null, ["callee:00c5cb00:8"]]
- 008e9908 bytes 36be0d94
+ 008ec0e4 bytes 87c20d94
~~~


<a id="compare-679035eef0601f3347c04af7d08f1c6c"></a>

### [`008e991c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e991c.md) → [`008ec0f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec0f8.md) FUN_008ec0f8

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008e58f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e58f8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008e80d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e80d4.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e9980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e991c.md#insn-008e9980)
- 新版 [`008ec15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec0f8.md#insn-008ec15c)

~~~diff
- 008e9980 ["INT_ADD", "register:40f0:8", ["const:8e9980:8", "const:4:8"]]
- 008e9980 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008ec15c ["INT_ADD", "register:40f0:8", ["const:8ec15c:8", "const:4:8"]]
+ 008ec15c ["CALL", null, ["callee:00c5cb00:8"]]
- 008e9980 bytes 18be0d94
+ 008ec15c bytes 69c20d94
~~~


<a id="compare-a31e02f7374a778116516f00b9488783"></a>

### [`008e99b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e99b8.md) → [`008ec194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec194.md) FUN_008ec194

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008e58f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e58f8.md) · 呼出先 7件 [`008e95cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e95cc.md) [`008e9b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9b20.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008e80d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e80d4.md) · 呼出先 7件 [`008ebda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008ebda8.md) [`008ec2fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec2fc.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e9a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e99b8.md#insn-008e9a74) · [`008e9a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e99b8.md#insn-008e9a8c) · [`008e9ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e99b8.md#insn-008e9ae0)
- 新版 [`008ec250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec194.md#insn-008ec250) · [`008ec268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec194.md#insn-008ec268) · [`008ec2bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec194.md#insn-008ec2bc)

~~~diff
- 008e9a74 ["INT_ADD", "register:40f0:8", ["const:8e9a74:8", "const:4:8"]]
- 008e9a74 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ec250 ["INT_ADD", "register:40f0:8", ["const:8ec250:8", "const:4:8"]]
+ 008ec250 ["CALL", null, ["callee:00c5cae0:8"]]
- 008e9a74 bytes d3bd0d94
+ 008ec250 bytes 24c20d94
- 008e9a8c ["INT_ADD", "register:40f0:8", ["const:8e9a8c:8", "const:4:8"]]
- 008e9a8c ["CALL", null, ["callee:00c5cc50:8"]]
+ 008ec268 ["INT_ADD", "register:40f0:8", ["const:8ec268:8", "const:4:8"]]
+ 008ec268 ["CALL", null, ["callee:00c5cc50:8"]]
- 008e9a8c bytes 29be0d94
+ 008ec268 bytes 7ac20d94
- 008e9ae0 ["INT_ADD", "register:40f0:8", ["const:8e9ae0:8", "const:4:8"]]
- 008e9ae0 ["CALL", null, ["callee:008ebda8:8"]]
+ 008ec2bc ["INT_ADD", "register:40f0:8", ["const:8ec2bc:8", "const:4:8"]]
+ 008ec2bc ["CALL", null, ["callee:008ebda8:8"]]
- 008e9ae0 bytes bbfeff97
+ 008ec2bc bytes bbfeff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1cc7eab4c645fa664a52c35241bead73"></a>

### [`008e9b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9b20.md) → [`008ec2fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec2fc.md) FUN_008ec2fc

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008e99b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e99b8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008ec194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec194.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e9b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9b20.md#insn-008e9b60)
- 新版 [`008ec33c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec2fc.md#insn-008ec33c)

~~~diff
- 008e9b60 ["INT_ADD", "register:40f0:8", ["const:8e9b60:8", "const:4:8"]]
- 008e9b60 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008ec33c ["INT_ADD", "register:40f0:8", ["const:8ec33c:8", "const:4:8"]]
+ 008ec33c ["CALL", null, ["callee:00c5cb00:8"]]
- 008e9b60 bytes a0bd0d94
+ 008ec33c bytes f1c10d94
~~~


<a id="compare-b86eb8f405b4a521d03c07b2e53f3c27"></a>

### [`008e9b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9b88.md) → [`008ec364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec364.md) FUN_008ec364

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008e58f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e58f8.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`008e9ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9ce4.md) [`008e9d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9d6c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`008e80d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e80d4.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`008ec4c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec4c0.md) [`008ec548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec548.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e9bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9b88.md#insn-008e9bd4) · [`008e9c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9b88.md#insn-008e9c54) · [`008e9ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9b88.md#insn-008e9ca4)
- 新版 [`008ec3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec364.md#insn-008ec3b0) · [`008ec430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec364.md#insn-008ec430) · [`008ec480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec364.md#insn-008ec480)

~~~diff
- 008e9bd4 ["INT_ADD", "register:40f0:8", ["const:8e9bd4:8", "const:4:8"]]
- 008e9bd4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ec3b0 ["INT_ADD", "register:40f0:8", ["const:8ec3b0:8", "const:4:8"]]
+ 008ec3b0 ["CALL", null, ["callee:00c5cae0:8"]]
- 008e9bd4 bytes 7bbd0d94
+ 008ec3b0 bytes ccc10d94
- 008e9c54 ["INT_ADD", "register:40f0:8", ["const:8e9c54:8", "const:4:8"]]
- 008e9c54 ["CALL", null, ["callee:0043e0c0:8"]]
+ 008ec430 ["INT_ADD", "register:40f0:8", ["const:8ec430:8", "const:4:8"]]
+ 008ec430 ["CALL", null, ["callee:0043e0c0:8"]]
- 008e9c54 bytes 8f48ed97
+ 008ec430 bytes 2447ed97
- 008e9ca4 ["INT_ADD", "register:40f0:8", ["const:8e9ca4:8", "const:4:8"]]
- 008e9ca4 ["CALL", null, ["callee:008ec548:8"]]
+ 008ec480 ["INT_ADD", "register:40f0:8", ["const:8ec480:8", "const:4:8"]]
+ 008ec480 ["CALL", null, ["callee:008ec548:8"]]
- 008e9ca4 bytes 32000094
+ 008ec480 bytes 32000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c3124f58910d84f9c8dca2df4ff866e"></a>

### [`008e9ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9ce4.md) → [`008ec4c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec4c0.md) FUN_008ec4c0

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008e9b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9b88.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008ec364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec364.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e9d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9ce4.md#insn-008e9d48)
- 新版 [`008ec524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec4c0.md#insn-008ec524)

~~~diff
- 008e9d48 ["INT_ADD", "register:40f0:8", ["const:8e9d48:8", "const:4:8"]]
- 008e9d48 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008ec524 ["INT_ADD", "register:40f0:8", ["const:8ec524:8", "const:4:8"]]
+ 008ec524 ["CALL", null, ["callee:00c5cb00:8"]]
- 008e9d48 bytes 26bd0d94
+ 008ec524 bytes 77c10d94
~~~


<a id="compare-b6eb585a948d1a219b766ea1952705b2"></a>

### [`008e9d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9d80.md) → [`008ec55c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec55c.md) FUN_008ec55c

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e9dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9d80.md#insn-008e9dc0)
- 新版 [`008ec59c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec55c.md#insn-008ec59c)

~~~diff
- 008e9dc0 ["INT_ADD", "register:40f0:8", ["const:8e9dc0:8", "const:4:8"]]
- 008e9dc0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008ec59c ["INT_ADD", "register:40f0:8", ["const:8ec59c:8", "const:4:8"]]
+ 008ec59c ["CALL", null, ["callee:00c5cb00:8"]]
- 008e9dc0 bytes 08bd0d94
+ 008ec59c bytes 59c10d94
~~~


<a id="compare-6890a89acd1fabe98eb1b6173708374e"></a>

### [`008e9dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9dd4.md) → [`008ec5b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec5b0.md) FUN_008ec5b0

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008e58f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e58f8.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`008e9f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9f30.md) [`008e9fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9fb8.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`008e80d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e80d4.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`008ec70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec70c.md) [`008ec794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec794.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e9e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9dd4.md#insn-008e9e20) · [`008e9ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9dd4.md#insn-008e9ea0) · [`008e9ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9dd4.md#insn-008e9ef0)
- 新版 [`008ec5fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec5b0.md#insn-008ec5fc) · [`008ec67c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec5b0.md#insn-008ec67c) · [`008ec6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec5b0.md#insn-008ec6cc)

~~~diff
- 008e9e20 ["INT_ADD", "register:40f0:8", ["const:8e9e20:8", "const:4:8"]]
- 008e9e20 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ec5fc ["INT_ADD", "register:40f0:8", ["const:8ec5fc:8", "const:4:8"]]
+ 008ec5fc ["CALL", null, ["callee:00c5cae0:8"]]
- 008e9e20 bytes e8bc0d94
+ 008ec5fc bytes 39c10d94
- 008e9ea0 ["INT_ADD", "register:40f0:8", ["const:8e9ea0:8", "const:4:8"]]
- 008e9ea0 ["CALL", null, ["callee:0043e0c0:8"]]
+ 008ec67c ["INT_ADD", "register:40f0:8", ["const:8ec67c:8", "const:4:8"]]
+ 008ec67c ["CALL", null, ["callee:0043e0c0:8"]]
- 008e9ea0 bytes fc47ed97
+ 008ec67c bytes 9146ed97
- 008e9ef0 ["INT_ADD", "register:40f0:8", ["const:8e9ef0:8", "const:4:8"]]
- 008e9ef0 ["CALL", null, ["callee:008ec794:8"]]
+ 008ec6cc ["INT_ADD", "register:40f0:8", ["const:8ec6cc:8", "const:4:8"]]
+ 008ec6cc ["CALL", null, ["callee:008ec794:8"]]
- 008e9ef0 bytes 32000094
+ 008ec6cc bytes 32000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1007b20a1fd3771c46d5e8739c55ff6d"></a>

### [`008e9f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9f30.md) → [`008ec70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec70c.md) FUN_008ec70c

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008e9dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9dd4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008ec5b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec5b0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e9f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9f30.md#insn-008e9f94)
- 新版 [`008ec770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec70c.md#insn-008ec770)

~~~diff
- 008e9f94 ["INT_ADD", "register:40f0:8", ["const:8e9f94:8", "const:4:8"]]
- 008e9f94 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008ec770 ["INT_ADD", "register:40f0:8", ["const:8ec770:8", "const:4:8"]]
+ 008ec770 ["CALL", null, ["callee:00c5cb00:8"]]
- 008e9f94 bytes 93bc0d94
+ 008ec770 bytes e4c00d94
~~~


<a id="compare-5902250dac65756d72d5b5e359df4376"></a>

### [`008e9fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9fcc.md) → [`008ec7a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec7a8.md) FUN_008ec7a8

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008ea00c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9fcc.md#insn-008ea00c)
- 新版 [`008ec7e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec7a8.md#insn-008ec7e8)

~~~diff
- 008ea00c ["INT_ADD", "register:40f0:8", ["const:8ea00c:8", "const:4:8"]]
- 008ea00c ["CALL", null, ["callee:00c5cb00:8"]]
+ 008ec7e8 ["INT_ADD", "register:40f0:8", ["const:8ec7e8:8", "const:4:8"]]
+ 008ec7e8 ["CALL", null, ["callee:00c5cb00:8"]]
- 008ea00c bytes 75bc0d94
+ 008ec7e8 bytes c6c00d94
~~~


<a id="compare-1eb8d91240d99a1b2ebba69e8e8e8a12"></a>

### [`008ea438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea438.md) → [`008ecc14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ecc14.md) FUN_008ecc14

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008ea488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea438.md#insn-008ea488)
- 新版 [`008ecc64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ecc14.md#insn-008ecc64)

~~~diff
- 008ea488 ["INT_ADD", "register:40f0:8", ["const:8ea488:8", "const:4:8"]]
- 008ea488 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008ecc64 ["INT_ADD", "register:40f0:8", ["const:8ecc64:8", "const:4:8"]]
+ 008ecc64 ["CALL", null, ["callee:00c5cb00:8"]]
- 008ea488 bytes 56bb0d94
+ 008ecc64 bytes a7bf0d94
~~~


<a id="compare-ac7cbd02fa7dfccd37a0cbc773f53e44"></a>

### [`008ea5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea5e8.md) → [`008ecdc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ecdc4.md) FUN_008ecdc4

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008ea638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea5e8.md#insn-008ea638)
- 新版 [`008ece14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ecdc4.md#insn-008ece14)

~~~diff
- 008ea638 ["INT_ADD", "register:40f0:8", ["const:8ea638:8", "const:4:8"]]
- 008ea638 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008ece14 ["INT_ADD", "register:40f0:8", ["const:8ece14:8", "const:4:8"]]
+ 008ece14 ["CALL", null, ["callee:00c5cb00:8"]]
- 008ea638 bytes eaba0d94
+ 008ece14 bytes 3bbf0d94
~~~


<a id="compare-3a2b92524a45c6f07a5666ecbbf03e15"></a>

### [`008eb704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb704.md) → [`008edee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edee0.md) FUN_008edee0

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008e654c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e6/008e654c.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`008e9fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9fb8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008e8d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e8d28.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`008ec794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec794.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008eb788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb704.md#insn-008eb788) · [`008eb7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb704.md#insn-008eb7d8) · [`008eb854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb704.md#insn-008eb854)
- 新版 [`008edf64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edee0.md#insn-008edf64) · [`008edfb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edee0.md#insn-008edfb4) · [`008ee030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edee0.md#insn-008ee030)

~~~diff
- 008eb788 ["INT_ADD", "register:40f0:8", ["const:8eb788:8", "const:4:8"]]
- 008eb788 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008edf64 ["INT_ADD", "register:40f0:8", ["const:8edf64:8", "const:4:8"]]
+ 008edf64 ["CALL", null, ["callee:00c5cae0:8"]]
- 008eb788 bytes 8eb60d94
+ 008edf64 bytes dfba0d94
- 008eb7d8 ["INT_ADD", "register:40f0:8", ["const:8eb7d8:8", "const:4:8"]]
- 008eb7d8 ["CALL", null, ["callee:0043e0c0:8"]]
+ 008edfb4 ["INT_ADD", "register:40f0:8", ["const:8edfb4:8", "const:4:8"]]
+ 008edfb4 ["CALL", null, ["callee:0043e0c0:8"]]
- 008eb7d8 bytes ae41ed97
+ 008edfb4 bytes 4340ed97
- 008eb854 ["INT_ADD", "register:40f0:8", ["const:8eb854:8", "const:4:8"]]
- 008eb854 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008ee030 ["INT_ADD", "register:40f0:8", ["const:8ee030:8", "const:4:8"]]
+ 008ee030 ["CALL", null, ["callee:00c5cb00:8"]]
- 008eb854 bytes 63b60d94
+ 008ee030 bytes b4ba0d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2893b13cf4b3deae9baaec79cee6504"></a>

### [`008eb900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb900.md) → [`008ee0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee0dc.md) FUN_008ee0dc

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008e654c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e6/008e654c.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`008e9d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9d6c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008e8d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e8d28.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`008ec548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec548.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008eb984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb900.md#insn-008eb984) · [`008eb9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb900.md#insn-008eb9d4) · [`008eba4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb900.md#insn-008eba4c)
- 新版 [`008ee160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee0dc.md#insn-008ee160) · [`008ee1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee0dc.md#insn-008ee1b0) · [`008ee228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee0dc.md#insn-008ee228)

~~~diff
- 008eb984 ["INT_ADD", "register:40f0:8", ["const:8eb984:8", "const:4:8"]]
- 008eb984 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ee160 ["INT_ADD", "register:40f0:8", ["const:8ee160:8", "const:4:8"]]
+ 008ee160 ["CALL", null, ["callee:00c5cae0:8"]]
- 008eb984 bytes 0fb60d94
+ 008ee160 bytes 60ba0d94
- 008eb9d4 ["INT_ADD", "register:40f0:8", ["const:8eb9d4:8", "const:4:8"]]
- 008eb9d4 ["CALL", null, ["callee:0043e0c0:8"]]
+ 008ee1b0 ["INT_ADD", "register:40f0:8", ["const:8ee1b0:8", "const:4:8"]]
+ 008ee1b0 ["CALL", null, ["callee:0043e0c0:8"]]
- 008eb9d4 bytes 2f41ed97
+ 008ee1b0 bytes c43fed97
- 008eba4c ["INT_ADD", "register:40f0:8", ["const:8eba4c:8", "const:4:8"]]
- 008eba4c ["CALL", null, ["callee:00c5cb00:8"]]
+ 008ee228 ["INT_ADD", "register:40f0:8", ["const:8ee228:8", "const:4:8"]]
+ 008ee228 ["CALL", null, ["callee:00c5cb00:8"]]
- 008eba4c bytes e5b50d94
+ 008ee228 bytes 36ba0d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2005f50a4ab56ba947d55c2d664715cb"></a>

### [`008ed534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ed/008ed534.md) → [`008efd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008efd10.md) FUN_008efd10

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`008f7e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f7/008f7e50.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`008fa61c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fa/008fa61c.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008ed564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ed/008ed534.md#insn-008ed564) · [`008ed578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ed/008ed534.md#insn-008ed578) · [`008ed580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ed/008ed534.md#insn-008ed580)
- 新版 [`008efd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008efd10.md#insn-008efd40) · [`008efd54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008efd10.md#insn-008efd54) · [`008efd5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008efd10.md#insn-008efd5c)

~~~diff
- 008ed564 ["INT_ADD", "register:40f0:8", ["const:8ed564:8", "const:4:8"]]
- 008ed564 ["CALL", null, ["callee:00c58950:8"]]
+ 008efd40 ["INT_ADD", "register:40f0:8", ["const:8efd40:8", "const:4:8"]]
+ 008efd40 ["CALL", null, ["callee:00c58950:8"]]
- 008ed564 bytes af9e0d94
+ 008efd40 bytes 04a30d94
- 008ed578 ["COPY", "register:0:8", ["register:4040:8"]]
- 008ed578 ["INT_ADD", "register:40f0:8", ["const:8ed578:8", "const:4:8"]]
- 008ed578 ["CALLIND", null, ["register:0:8"]]
+ 008efd54 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008efd54 ["INT_ADD", "register:40f0:8", ["const:8efd54:8", "const:4:8"]]
+ 008efd54 ["CALLIND", null, ["register:0:8"]]
- 008ed578 bytes 00013fd6
+ 008efd54 bytes 00013fd6
- 008ed580 ["INT_ADD", "register:40f0:8", ["const:8ed580:8", "const:4:8"]]
- 008ed580 ["CALL", null, ["callee:00c5cad0:8"]]
+ 008efd5c ["INT_ADD", "register:40f0:8", ["const:8efd5c:8", "const:4:8"]]
+ 008efd5c ["CALL", null, ["callee:00c5cad0:8"]]
- 008ed580 bytes 0caf0d94
+ 008efd5c bytes 5db30d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2d4c57a88bae02a1aa6fa58303f00a7"></a>

### [`008f6de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f6/008f6de8.md) → [`008f95bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f9/008f95bc.md) FUN_008f95bc

採用 · 移動量 `+0x27d4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`008f6718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f6/008f6718.md) · 呼出先 4件 [`006d8308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d8/006d8308.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`008f8ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f8/008f8ef0.md) · 呼出先 4件 [`006da3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006da/006da3ec.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008f6e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f6/008f6de8.md#insn-008f6e14) · [`008f6e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f6/008f6de8.md#insn-008f6e2c) · [`008f6e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f6/008f6de8.md#insn-008f6e40)
- 新版 [`008f95e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f9/008f95bc.md#insn-008f95e8) · [`008f9600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f9/008f95bc.md#insn-008f9600) · [`008f9614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f9/008f95bc.md#insn-008f9614)

~~~diff
- 008f6e14 ["INT_ADD", "register:40f0:8", ["const:8f6e14:8", "const:4:8"]]
- 008f6e14 ["CALL", null, ["callee:00c58920:8"]]
+ 008f95e8 ["INT_ADD", "register:40f0:8", ["const:8f95e8:8", "const:4:8"]]
+ 008f95e8 ["CALL", null, ["callee:00c58920:8"]]
- 008f6e14 bytes 77780d94
+ 008f95e8 bytes ce7c0d94
- 008f6e2c ["INT_ADD", "register:40f0:8", ["const:8f6e2c:8", "const:4:8"]]
- 008f6e2c ["CALL", null, ["callee:00c58950:8"]]
+ 008f9600 ["INT_ADD", "register:40f0:8", ["const:8f9600:8", "const:4:8"]]
+ 008f9600 ["CALL", null, ["callee:00c58950:8"]]
- 008f6e2c bytes 7d780d94
+ 008f9600 bytes d47c0d94
- 008f6e40 ["COPY", "register:0:8", ["register:4040:8"]]
- 008f6e40 ["INT_ADD", "register:40f0:8", ["const:8f6e40:8", "const:4:8"]]
- 008f6e40 ["CALLIND", null, ["register:0:8"]]
+ 008f9614 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008f9614 ["INT_ADD", "register:40f0:8", ["const:8f9614:8", "const:4:8"]]
+ 008f9614 ["CALLIND", null, ["register:0:8"]]
- 008f6e40 bytes 00013fd6
+ 008f9614 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


# v16.0.4 → v16.1.0 · 要調査の変更候補 (13)

[一覧の目次](README.md)

<a id="compare-4599a61f623f522f2e7b532a6fa2db98"></a>

### [`0056db44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056db44.md) → [`0056fd74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056fd74.md) FUN_0056fd74

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) [`0056dcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056dcec.md) [`0056f2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f2c0.md) [`0056f514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f514.md) · 呼出先 1件 [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md)
- 新版 呼出元 4件 [`00567ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567ff8.md) [`0056ff1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056ff1c.md) [`005714f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/005714f0.md) [`00571744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/00571744.md) · 呼出先 1件 [`0056f60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f60c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056db80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056db44.md#insn-0056db80)
- 新版 [`0056fdb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056fd74.md#insn-0056fdb0)

~~~diff
- 0056db80 ["INT_ADD", "register:40f0:8", ["const:56db80:8", "const:4:8"]]
- 0056db80 ["CALL", null, ["callee:0056f60c:8"]]
+ 0056fdb0 ["INT_ADD", "register:40f0:8", ["const:56fdb0:8", "const:4:8"]]
+ 0056fdb0 ["CALL", null, ["callee:0056f60c:8"]]
- 0056db80 bytes 17feff97
+ 0056fdb0 bytes 17feff97
~~~


<a id="compare-f536d3ac32fb60ce6687c937185e50ee"></a>

### [`0056dcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056dcec.md) → [`0056ff1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056ff1c.md) FUN_0056ff1c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) · 呼出先 6件 [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md) [`0056db44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056db44.md) [`0056f2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f2c0.md) [`0056f514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f514.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00567ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567ff8.md) · 呼出先 6件 [`0056f60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f60c.md) [`0056fd74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056fd74.md) [`005714f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/005714f0.md) [`00571744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/00571744.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056de70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056dcec.md#insn-0056de70) · [`0056dfec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056dcec.md#insn-0056dfec) · [`0056e160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056dcec.md#insn-0056e160)
- 新版 [`005700a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056ff1c.md#insn-005700a0) · [`0057021c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056ff1c.md#insn-0057021c) · [`00570390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056ff1c.md#insn-00570390)

~~~diff
- 0056de70 ["INT_ADD", "register:40f0:8", ["const:56de70:8", "const:4:8"]]
- 0056de70 ["CALL", null, ["callee:00c5cce0:8"]]
+ 005700a0 ["INT_ADD", "register:40f0:8", ["const:5700a0:8", "const:4:8"]]
+ 005700a0 ["CALL", null, ["callee:00c5cce0:8"]]
- 0056de70 bytes 54ad1b94
+ 005700a0 bytes 10b31b94
- 0056dfec ["INT_ADD", "register:40f0:8", ["const:56dfec:8", "const:4:8"]]
- 0056dfec ["CALL", null, ["callee:00571744:8"]]
+ 0057021c ["INT_ADD", "register:40f0:8", ["const:57021c:8", "const:4:8"]]
+ 0057021c ["CALL", null, ["callee:00571744:8"]]
- 0056dfec bytes 4a050094
+ 0057021c bytes 4a050094
- 0056e160 ["INT_ADD", "register:40f0:8", ["const:56e160:8", "const:4:8"]]
- 0056e160 ["CALL", null, ["callee:00571744:8"]]
+ 00570390 ["INT_ADD", "register:40f0:8", ["const:570390:8", "const:4:8"]]
+ 00570390 ["CALL", null, ["callee:00571744:8"]]
- 0056e160 bytes ed040094
+ 00570390 bytes ed040094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11102257e46c8805cbb1d4378381760c"></a>

### [`0056f2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f2c0.md) → [`005714f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/005714f0.md) FUN_005714f0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0056dcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056dcec.md) · 呼出先 2件 [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md) [`0056db44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056db44.md)
- 新版 呼出元 1件 [`0056ff1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056ff1c.md) · 呼出先 2件 [`0056f60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f60c.md) [`0056fd74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056fd74.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056f35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f2c0.md#insn-0056f35c) · [`0056f3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f2c0.md#insn-0056f3cc)
- 新版 [`0057158c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/005714f0.md#insn-0057158c) · [`005715fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/005714f0.md#insn-005715fc)

~~~diff
- 0056f35c ["INT_ADD", "register:40f0:8", ["const:56f35c:8", "const:4:8"]]
- 0056f35c ["CALL", null, ["callee:0056f60c:8"]]
+ 0057158c ["INT_ADD", "register:40f0:8", ["const:57158c:8", "const:4:8"]]
+ 0057158c ["CALL", null, ["callee:0056f60c:8"]]
- 0056f35c bytes 20f8ff97
+ 0057158c bytes 20f8ff97
- 0056f3cc ["INT_ADD", "register:40f0:8", ["const:56f3cc:8", "const:4:8"]]
- 0056f3cc ["CALL", null, ["callee:0056fd74:8"]]
+ 005715fc ["INT_ADD", "register:40f0:8", ["const:5715fc:8", "const:4:8"]]
+ 005715fc ["CALL", null, ["callee:0056fd74:8"]]
- 0056f3cc bytes def9ff97
+ 005715fc bytes def9ff97
~~~


<a id="compare-b0d2c8d2ca9cc71b49720ffca9fee3b7"></a>

### [`0056f514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f514.md) → [`00571744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/00571744.md) FUN_00571744

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0056dcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056dcec.md) · 呼出先 2件 [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md) [`0056db44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056db44.md)
- 新版 呼出元 1件 [`0056ff1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056ff1c.md) · 呼出先 2件 [`0056f60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f60c.md) [`0056fd74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056fd74.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056f558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f514.md#insn-0056f558) · [`0056f5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f514.md#insn-0056f5d8)
- 新版 [`00571788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/00571744.md#insn-00571788) · [`00571808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/00571744.md#insn-00571808)

~~~diff
- 0056f558 ["INT_ADD", "register:40f0:8", ["const:56f558:8", "const:4:8"]]
- 0056f558 ["CALL", null, ["callee:0056f60c:8"]]
+ 00571788 ["INT_ADD", "register:40f0:8", ["const:571788:8", "const:4:8"]]
+ 00571788 ["CALL", null, ["callee:0056f60c:8"]]
- 0056f558 bytes a1f7ff97
+ 00571788 bytes a1f7ff97
- 0056f5d8 ["INT_ADD", "register:40f0:8", ["const:56f5d8:8", "const:4:8"]]
- 0056f5d8 ["CALL", null, ["callee:0056fd74:8"]]
+ 00571808 ["INT_ADD", "register:40f0:8", ["const:571808:8", "const:4:8"]]
+ 00571808 ["CALL", null, ["callee:0056fd74:8"]]
- 0056f5d8 bytes 5bf9ff97
+ 00571808 bytes 5bf9ff97
~~~


<a id="compare-072067fa48d570cd93211dca3dd2be28"></a>

### [`0056f8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f8a8.md) → [`00571ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/00571ad8.md) FUN_00571ad8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 1件 [`0056d650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md)
- 新版 呼出元 1件 [`005691a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md) · 呼出先 1件 [`0056f880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f880.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056f8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f8a8.md#insn-0056f8c8)
- 新版 [`00571af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/00571ad8.md#insn-00571af8)

~~~diff
- 0056f8c8 ["INT_ADD", "register:40f0:8", ["const:56f8c8:8", "const:4:8"]]
- 0056f8c8 ["CALL", null, ["callee:0056f880:8"]]
+ 00571af8 ["INT_ADD", "register:40f0:8", ["const:571af8:8", "const:4:8"]]
+ 00571af8 ["CALL", null, ["callee:0056f880:8"]]
- 0056f8c8 bytes 62f7ff97
+ 00571af8 bytes 62f7ff97
~~~


<a id="compare-192d04627175a0e8cdfcdbd2b3f02d94"></a>

### [`0056f908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f908.md) → [`00571b38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/00571b38.md) FUN_00571b38

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 1件 [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md)
- 新版 呼出元 1件 [`005691a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md) · 呼出先 1件 [`0056f60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f60c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056f918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f908.md#insn-0056f918) · [`0056f928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f908.md#insn-0056f928) · [`0056f938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f908.md#insn-0056f938)
- 新版 [`00571b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/00571b38.md#insn-00571b48) · [`00571b58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/00571b38.md#insn-00571b58) · [`00571b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/00571b38.md#insn-00571b68)

~~~diff
- 0056f918 ["INT_ADD", "register:40f0:8", ["const:56f918:8", "const:4:8"]]
- 0056f918 ["CALL", null, ["callee:0056f60c:8"]]
+ 00571b48 ["INT_ADD", "register:40f0:8", ["const:571b48:8", "const:4:8"]]
+ 00571b48 ["CALL", null, ["callee:0056f60c:8"]]
- 0056f918 bytes b1f6ff97
+ 00571b48 bytes b1f6ff97
- 0056f928 ["INT_ADD", "register:40f0:8", ["const:56f928:8", "const:4:8"]]
- 0056f928 ["CALL", null, ["callee:0056f60c:8"]]
+ 00571b58 ["INT_ADD", "register:40f0:8", ["const:571b58:8", "const:4:8"]]
+ 00571b58 ["CALL", null, ["callee:0056f60c:8"]]
- 0056f928 bytes adf6ff97
+ 00571b58 bytes adf6ff97
- 0056f938 ["INT_ADD", "register:40f0:8", ["const:56f938:8", "const:4:8"]]
- 0056f938 ["CALL", null, ["callee:0056f60c:8"]]
+ 00571b68 ["INT_ADD", "register:40f0:8", ["const:571b68:8", "const:4:8"]]
+ 00571b68 ["CALL", null, ["callee:0056f60c:8"]]
- 0056f938 bytes a9f6ff97
+ 00571b68 bytes a9f6ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8733d25e94c59542446653ad27444151"></a>

### [`0056f9b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f9b4.md) → [`00571be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/00571be4.md) FUN_00571be4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 2件 [`00c5b380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b380.md) [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md)
- 新版 呼出元 1件 [`005691a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md) · 呼出先 2件 [`00c5eca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eca0.md) [`00c5ecb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056fa00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f9b4.md#insn-0056fa00)
- 新版 [`00571c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00571/00571be4.md#insn-00571c30)

~~~diff
- 0056fa00 ["INT_ADD", "register:40f0:8", ["const:56fa00:8", "const:4:8"]]
- 0056fa00 ["CALL", null, ["callee:00c5eca0:8"]]
+ 00571c30 ["INT_ADD", "register:40f0:8", ["const:571c30:8", "const:4:8"]]
+ 00571c30 ["CALL", null, ["callee:00c5eca0:8"]]
- 0056fa00 bytes 60ae1b94
+ 00571c30 bytes 1cb41b94
~~~


<a id="compare-405ad7c57fd63a2aa0c794522145b8d3"></a>

### [`0056ff6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056ff6c.md) → [`0057219c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00572/0057219c.md) FUN_0057219c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 1件 [`005691a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md) · 呼出先 1件 [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056ff8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056ff6c.md#insn-0056ff8c)
- 新版 [`005721bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00572/0057219c.md#insn-005721bc)

~~~diff
- 0056ff8c ["INT_ADD", "register:40f0:8", ["const:56ff8c:8", "const:4:8"]]
- 0056ff8c ["CALL", null, ["callee:00c5cce0:8"]]
+ 005721bc ["INT_ADD", "register:40f0:8", ["const:5721bc:8", "const:4:8"]]
+ 005721bc ["CALL", null, ["callee:00c5cce0:8"]]
- 0056ff8c bytes 0da51b94
+ 005721bc bytes c9aa1b94
~~~


<a id="compare-f992cc54a7b11c2e8e24dc742a4c8b37"></a>

### [`00570038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570038.md) → [`00572268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00572/00572268.md) FUN_00572268

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 3件 [`00c59770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59770.md) [`00c5b310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b310.md) [`00c5b440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b440.md)
- 新版 呼出元 1件 [`005691a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md) · 呼出先 3件 [`00c5d090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d090.md) [`00c5ec30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec30.md) [`00c5ed60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ed60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057005c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570038.md#insn-0057005c) · [`00570068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570038.md#insn-00570068) · [`00570090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570038.md#insn-00570090)
- 新版 [`0057228c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00572/00572268.md#insn-0057228c) · [`00572298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00572/00572268.md#insn-00572298) · [`005722c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00572/00572268.md#insn-005722c0)

~~~diff
- 0057005c ["INT_ADD", "register:40f0:8", ["const:57005c:8", "const:4:8"]]
- 0057005c ["CALL", null, ["callee:00c5ec30:8"]]
+ 0057228c ["INT_ADD", "register:40f0:8", ["const:57228c:8", "const:4:8"]]
+ 0057228c ["CALL", null, ["callee:00c5ec30:8"]]
- 0057005c bytes adac1b94
+ 0057228c bytes 69b21b94
- 00570068 ["INT_ADD", "register:40f0:8", ["const:570068:8", "const:4:8"]]
- 00570068 ["CALL", null, ["callee:00c5ed60:8"]]
+ 00572298 ["INT_ADD", "register:40f0:8", ["const:572298:8", "const:4:8"]]
+ 00572298 ["CALL", null, ["callee:00c5ed60:8"]]
- 00570068 bytes f6ac1b94
+ 00572298 bytes b2b21b94
- 00570090 ["INT_ADD", "register:40f0:8", ["const:570090:8", "const:4:8"]]
- 00570090 ["CALL", null, ["callee:00c5d090:8"]]
+ 005722c0 ["INT_ADD", "register:40f0:8", ["const:5722c0:8", "const:4:8"]]
+ 005722c0 ["CALL", null, ["callee:00c5d090:8"]]
- 00570090 bytes b8a51b94
+ 005722c0 bytes 74ab1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0fe09e1b3e98ef2ae1b049429f442c51"></a>

### [`00570cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570cb8.md) → [`00572ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00572/00572ee8.md) FUN_00572ee8

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) · 呼出先 6件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b340.md) [`00c5b380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b380.md) [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md) [`00c5b3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3b0.md)
- 新版 呼出元 1件 [`0056af1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056a/0056af1c.md) · 呼出先 6件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5ec60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec60.md) [`00c5eca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eca0.md) [`00c5ecb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecb0.md) [`00c5ecd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00570d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570cb8.md#insn-00570d10) · [`00570d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570cb8.md#insn-00570d60) · [`00570df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570cb8.md#insn-00570df4)
- 新版 [`00572f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00572/00572ee8.md#insn-00572f40) · [`00572f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00572/00572ee8.md#insn-00572f90) · [`00573024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00572/00572ee8.md#insn-00573024)

~~~diff
- 00570d10 ["INT_ADD", "register:40f0:8", ["const:570d10:8", "const:4:8"]]
- 00570d10 ["CALL", null, ["callee:00c5eca0:8"]]
+ 00572f40 ["INT_ADD", "register:40f0:8", ["const:572f40:8", "const:4:8"]]
+ 00572f40 ["CALL", null, ["callee:00c5eca0:8"]]
- 00570d10 bytes 9ca91b94
+ 00572f40 bytes 58af1b94
- 00570d60 ["INT_ADD", "register:40f0:8", ["const:570d60:8", "const:4:8"]]
- 00570d60 ["CALL", null, ["callee:00c5ecd0:8"]]
+ 00572f90 ["INT_ADD", "register:40f0:8", ["const:572f90:8", "const:4:8"]]
+ 00572f90 ["CALL", null, ["callee:00c5ecd0:8"]]
- 00570d60 bytes 94a91b94
+ 00572f90 bytes 50af1b94
- 00570df4 ["INT_ADD", "register:40f0:8", ["const:570df4:8", "const:4:8"]]
- 00570df4 ["CALL", null, ["callee:00c5ed80:8"]]
+ 00573024 ["INT_ADD", "register:40f0:8", ["const:573024:8", "const:4:8"]]
+ 00573024 ["CALL", null, ["callee:00c5ed80:8"]]
- 00570df4 bytes 9ba91b94
+ 00573024 bytes 57af1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9221159feb811878546f724db6a59ddd"></a>

### [`005711b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005711b4.md) → [`005733e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005733e4.md) FUN_005733e4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0056aed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056aed8.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00571310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571310.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0056d108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d108.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00573540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573540.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00571220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005711b4.md#insn-00571220) · [`0057124c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005711b4.md#insn-0057124c) · [`005712ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005711b4.md#insn-005712ac)
- 新版 [`00573450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005733e4.md#insn-00573450) · [`0057347c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005733e4.md#insn-0057347c) · [`005734dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005733e4.md#insn-005734dc)

~~~diff
- 00571220 ["INT_ADD", "register:40f0:8", ["const:571220:8", "const:4:8"]]
- 00571220 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00573450 ["INT_ADD", "register:40f0:8", ["const:573450:8", "const:4:8"]]
+ 00573450 ["CALL", null, ["callee:00c5cae0:8"]]
- 00571220 bytes e89f1b94
+ 00573450 bytes a4a51b94
- 0057124c ["INT_ADD", "register:40f0:8", ["const:57124c:8", "const:4:8"]]
- 0057124c ["CALL", null, ["callee:00c58920:8"]]
+ 0057347c ["INT_ADD", "register:40f0:8", ["const:57347c:8", "const:4:8"]]
+ 0057347c ["CALL", null, ["callee:00c58920:8"]]
- 0057124c bytes 698f1b94
+ 0057347c bytes 29951b94
- 005712ac ["INT_ADD", "register:40f0:8", ["const:5712ac:8", "const:4:8"]]
- 005712ac ["CALL", null, ["callee:00c58950:8"]]
+ 005734dc ["INT_ADD", "register:40f0:8", ["const:5734dc:8", "const:4:8"]]
+ 005734dc ["CALL", null, ["callee:00c58950:8"]]
- 005712ac bytes 5d8f1b94
+ 005734dc bytes 1d951b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-728c213cb32f1619f996d90695f5b996"></a>

### [`005713e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005713e4.md) → [`00573614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573614.md) FUN_00573614

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0056ba40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056ba40.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0056dc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dc70.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005713f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005713e4.md#insn-005713f8) · [`0057140c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005713e4.md#insn-0057140c) · [`0057142c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005713e4.md#insn-0057142c)
- 新版 [`00573628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573614.md#insn-00573628) · [`0057363c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573614.md#insn-0057363c) · [`0057365c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573614.md#insn-0057365c)

~~~diff
- 005713f8 ["INT_ADD", "register:40f0:8", ["const:5713f8:8", "const:4:8"]]
- 005713f8 ["CALL", null, ["callee:0056dc70:8"]]
+ 00573628 ["INT_ADD", "register:40f0:8", ["const:573628:8", "const:4:8"]]
+ 00573628 ["CALL", null, ["callee:0056dc70:8"]]
- 005713f8 bytes 92e9ff97
+ 00573628 bytes 92e9ff97
- 0057140c ["INT_ADD", "register:40f0:8", ["const:57140c:8", "const:4:8"]]
- 0057140c ["CALL", null, ["callee:00c58950:8"]]
+ 0057363c ["INT_ADD", "register:40f0:8", ["const:57363c:8", "const:4:8"]]
+ 0057363c ["CALL", null, ["callee:00c58950:8"]]
- 0057140c bytes 058f1b94
+ 0057363c bytes c5941b94
- 0057142c ["COPY", "register:0:8", ["register:4040:8"]]
- 0057142c ["INT_ADD", "register:40f0:8", ["const:57142c:8", "const:4:8"]]
- 0057142c ["CALLIND", null, ["register:0:8"]]
+ 0057365c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057365c ["INT_ADD", "register:40f0:8", ["const:57365c:8", "const:4:8"]]
+ 0057365c ["CALLIND", null, ["register:0:8"]]
- 0057142c bytes 00013fd6
+ 0057365c bytes 00013fd6
~~~


<a id="compare-0aa15955889fd2b42426569cc6461dc9"></a>

### [`00571524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571524.md) → [`00573754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573754.md) FUN_00573754

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0056ba40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056ba40.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0056dc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dc70.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00571538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571524.md#insn-00571538) · [`0057154c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571524.md#insn-0057154c) · [`0057156c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571524.md#insn-0057156c)
- 新版 [`00573768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573754.md#insn-00573768) · [`0057377c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573754.md#insn-0057377c) · [`0057379c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573754.md#insn-0057379c)

~~~diff
- 00571538 ["INT_ADD", "register:40f0:8", ["const:571538:8", "const:4:8"]]
- 00571538 ["CALL", null, ["callee:0056dc70:8"]]
+ 00573768 ["INT_ADD", "register:40f0:8", ["const:573768:8", "const:4:8"]]
+ 00573768 ["CALL", null, ["callee:0056dc70:8"]]
- 00571538 bytes 42e9ff97
+ 00573768 bytes 42e9ff97
- 0057154c ["INT_ADD", "register:40f0:8", ["const:57154c:8", "const:4:8"]]
- 0057154c ["CALL", null, ["callee:00c58950:8"]]
+ 0057377c ["INT_ADD", "register:40f0:8", ["const:57377c:8", "const:4:8"]]
+ 0057377c ["CALL", null, ["callee:00c58950:8"]]
- 0057154c bytes b58e1b94
+ 0057377c bytes 75941b94
- 0057156c ["COPY", "register:0:8", ["register:4040:8"]]
- 0057156c ["INT_ADD", "register:40f0:8", ["const:57156c:8", "const:4:8"]]
- 0057156c ["CALLIND", null, ["register:0:8"]]
+ 0057379c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057379c ["INT_ADD", "register:40f0:8", ["const:57379c:8", "const:4:8"]]
+ 0057379c ["CALLIND", null, ["register:0:8"]]
- 0057156c bytes 00013fd6
+ 0057379c bytes 00013fd6
~~~


<a id="compare-87202276bf89931d3244a270ad2c25fd"></a>

### [`00571b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b70.md) → [`00573da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573da0.md) FUN_00573da0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550cfc.md) · 呼出先 8件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`00552f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f2c.md) · 呼出先 8件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00571b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b70.md#insn-00571b90) · [`00571b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b70.md#insn-00571b98) · [`00571bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b70.md#insn-00571bdc)
- 新版 [`00573dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573da0.md#insn-00573dc0) · [`00573dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573da0.md#insn-00573dc8) · [`00573e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573da0.md#insn-00573e0c)

~~~diff
- 00571b90 ["INT_ADD", "register:40f0:8", ["const:571b90:8", "const:4:8"]]
- 00571b90 ["CALL", null, ["callee:0058b40c:8"]]
+ 00573dc0 ["INT_ADD", "register:40f0:8", ["const:573dc0:8", "const:4:8"]]
+ 00573dc0 ["CALL", null, ["callee:0058b40c:8"]]
- 00571b90 bytes 935d0094
+ 00573dc0 bytes 935d0094
- 00571b98 ["INT_ADD", "register:40f0:8", ["const:571b98:8", "const:4:8"]]
- 00571b98 ["CALL", null, ["callee:0058b6fc:8"]]
+ 00573dc8 ["INT_ADD", "register:40f0:8", ["const:573dc8:8", "const:4:8"]]
+ 00573dc8 ["CALL", null, ["callee:0058b6fc:8"]]
- 00571b98 bytes 4d5e0094
+ 00573dc8 bytes 4d5e0094
- 00571bdc ["INT_ADD", "register:40f0:8", ["const:571bdc:8", "const:4:8"]]
- 00571bdc ["CALL", null, ["callee:0058b8c0:8"]]
+ 00573e0c ["INT_ADD", "register:40f0:8", ["const:573e0c:8", "const:4:8"]]
+ 00573e0c ["CALL", null, ["callee:0058b8c0:8"]]
- 00571bdc bytes ad5e0094
+ 00573e0c bytes ad5e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d4a039f0c006e72e66d5a237d16a747"></a>

### [`00572bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572bd4.md) → [`00574e04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574e04.md) FUN_00574e04

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00572bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572bd4.md#insn-00572bf0) · [`00572c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572bd4.md#insn-00572c10)
- 新版 [`00574e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574e04.md#insn-00574e20) · [`00574e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574e04.md#insn-00574e40)

~~~diff
- 00572bf0 ["INT_ADD", "register:40f0:8", ["const:572bf0:8", "const:4:8"]]
- 00572bf0 ["CALL", null, ["callee:00c58950:8"]]
+ 00574e20 ["INT_ADD", "register:40f0:8", ["const:574e20:8", "const:4:8"]]
+ 00574e20 ["CALL", null, ["callee:00c58950:8"]]
- 00572bf0 bytes 0c891b94
+ 00574e20 bytes cc8e1b94
- 00572c10 ["COPY", "register:0:8", ["register:4040:8"]]
- 00572c10 ["INT_ADD", "register:40f0:8", ["const:572c10:8", "const:4:8"]]
- 00572c10 ["CALLIND", null, ["register:0:8"]]
+ 00574e40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00574e40 ["INT_ADD", "register:40f0:8", ["const:574e40:8", "const:4:8"]]
+ 00574e40 ["CALLIND", null, ["register:0:8"]]
- 00572c10 bytes 00013fd6
+ 00574e40 bytes 00013fd6
~~~


<a id="compare-0a6b33c8b7068cf4d2f34be5f9790a0d"></a>

### [`00574794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574794.md) → [`005769c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/005769c4.md) FUN_005769c4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00574a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574a98.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00576cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576cc8.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005747bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574794.md#insn-005747bc) · [`005747e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574794.md#insn-005747e0)
- 新版 [`005769ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/005769c4.md#insn-005769ec) · [`00576a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/005769c4.md#insn-00576a10)

~~~diff
- 005747bc ["INT_ADD", "register:40f0:8", ["const:5747bc:8", "const:4:8"]]
- 005747bc ["CALL", null, ["callee:00576cc8:8"]]
+ 005769ec ["INT_ADD", "register:40f0:8", ["const:5769ec:8", "const:4:8"]]
+ 005769ec ["CALL", null, ["callee:00576cc8:8"]]
- 005747bc bytes b7000094
+ 005769ec bytes b7000094
- 005747e0 ["INT_ADD", "register:40f0:8", ["const:5747e0:8", "const:4:8"]]
- 005747e0 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00576a10 ["INT_ADD", "register:40f0:8", ["const:576a10:8", "const:4:8"]]
+ 00576a10 ["CALL", null, ["callee:00c5cb30:8"]]
- 005747e0 bytes 8c921b94
+ 00576a10 bytes 48981b94
~~~


<a id="compare-cd839ab15667b43fe8390c8ffaea3cf8"></a>

### [`00574b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b78.md) → [`00576da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576da8.md) FUN_00576da8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00574e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574e3c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0057706c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057706c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00574ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b78.md#insn-00574ba0) · [`00574bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b78.md#insn-00574bc4)
- 新版 [`00576dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576da8.md#insn-00576dd0) · [`00576df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576da8.md#insn-00576df4)

~~~diff
- 00574ba0 ["INT_ADD", "register:40f0:8", ["const:574ba0:8", "const:4:8"]]
- 00574ba0 ["CALL", null, ["callee:0057706c:8"]]
+ 00576dd0 ["INT_ADD", "register:40f0:8", ["const:576dd0:8", "const:4:8"]]
+ 00576dd0 ["CALL", null, ["callee:0057706c:8"]]
- 00574ba0 bytes a7000094
+ 00576dd0 bytes a7000094
- 00574bc4 ["INT_ADD", "register:40f0:8", ["const:574bc4:8", "const:4:8"]]
- 00574bc4 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00576df4 ["INT_ADD", "register:40f0:8", ["const:576df4:8", "const:4:8"]]
+ 00576df4 ["CALL", null, ["callee:00c5cb30:8"]]
- 00574bc4 bytes 93911b94
+ 00576df4 bytes 4f971b94
~~~


<a id="compare-b06fbdb177cd07e0b079d974f3adc9e8"></a>

### [`00574ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574ddc.md) → [`0057700c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057700c.md) FUN_0057700c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00574df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574ddc.md#insn-00574df8)
- 新版 [`00577028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057700c.md#insn-00577028)

~~~diff
- 00574df8 ["INT_ADD", "register:40f0:8", ["const:574df8:8", "const:4:8"]]
- 00574df8 ["CALL", null, ["callee:00c58920:8"]]
+ 00577028 ["INT_ADD", "register:40f0:8", ["const:577028:8", "const:4:8"]]
+ 00577028 ["CALL", null, ["callee:00c58920:8"]]
- 00574df8 bytes 7e801b94
+ 00577028 bytes 3e861b94
~~~


<a id="compare-6a941d7f02b4443d1827ff208af93107"></a>

### [`00574e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574e04.md) → [`00577034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577034.md) FUN_00577034

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00574e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574e04.md#insn-00574e20)
- 新版 [`00577050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577034.md#insn-00577050)

~~~diff
- 00574e20 ["INT_ADD", "register:40f0:8", ["const:574e20:8", "const:4:8"]]
- 00574e20 ["CALL", null, ["callee:00c58920:8"]]
+ 00577050 ["INT_ADD", "register:40f0:8", ["const:577050:8", "const:4:8"]]
+ 00577050 ["CALL", null, ["callee:00c58920:8"]]
- 00574e20 bytes 74801b94
+ 00577050 bytes 34861b94
~~~


<a id="compare-1edff5ac65b655a67940dd93f4c55955"></a>

### [`00574fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574fec.md) → [`0057721c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057721c.md) FUN_0057721c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00571b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b68.md) [`00574fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574fec.md) · 呼出先 2件 [`00574fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574fec.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00573d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573d98.md) [`0057721c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057721c.md) · 呼出先 2件 [`0057721c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057721c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00575008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574fec.md#insn-00575008) · [`00575014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574fec.md#insn-00575014) · [`00575048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574fec.md#insn-00575048)
- 新版 [`00577238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057721c.md#insn-00577238) · [`00577244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057721c.md#insn-00577244) · [`00577278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057721c.md#insn-00577278)

~~~diff
- 00575008 ["INT_ADD", "register:40f0:8", ["const:575008:8", "const:4:8"]]
- 00575008 ["CALL", null, ["local:b0:8"]]
+ 00577238 ["INT_ADD", "register:40f0:8", ["const:577238:8", "const:4:8"]]
+ 00577238 ["CALL", null, ["local:b0:8"]]
- 00575008 bytes f9ffff97
+ 00577238 bytes f9ffff97
- 00575014 ["INT_ADD", "register:40f0:8", ["const:575014:8", "const:4:8"]]
- 00575014 ["CALL", null, ["local:b0:8"]]
+ 00577244 ["INT_ADD", "register:40f0:8", ["const:577244:8", "const:4:8"]]
+ 00577244 ["CALL", null, ["local:b0:8"]]
- 00575014 bytes f6ffff97
+ 00577244 bytes f6ffff97
- 00575048 ["COPY", "register:0:8", ["register:4040:8"]]
- 00575048 ["INT_ADD", "register:40f0:8", ["const:575048:8", "const:4:8"]]
- 00575048 ["CALLIND", null, ["register:0:8"]]
+ 00577278 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00577278 ["INT_ADD", "register:40f0:8", ["const:577278:8", "const:4:8"]]
+ 00577278 ["CALLIND", null, ["register:0:8"]]
- 00575048 bytes 00013fd6
+ 00577278 bytes 00013fd6
~~~


<a id="compare-e937b72dad69c211a5b6fd765dfdd5f4"></a>

### [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) → [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) FUN_0057728c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 96件 [`00571e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571e64.md) [`00572188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572188.md) [`00572468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572468.md) [`0057261c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/0057261c.md) [`005727d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/005727d0.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 96件 [`00574094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574094.md) [`005743b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/005743b8.md) [`00574698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574698.md) [`0057484c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/0057484c.md) [`00574a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574a00.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005750d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md#insn-005750d0) · [`005750f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md#insn-005750f4)
- 新版 [`00577300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md#insn-00577300) · [`00577324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md#insn-00577324)

~~~diff
- 005750d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005750d0 ["INT_ADD", "register:40f0:8", ["const:5750d0:8", "const:4:8"]]
- 005750d0 ["CALLIND", null, ["register:0:8"]]
+ 00577300 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00577300 ["INT_ADD", "register:40f0:8", ["const:577300:8", "const:4:8"]]
+ 00577300 ["CALLIND", null, ["register:0:8"]]
- 005750d0 bytes 00013fd6
+ 00577300 bytes 00013fd6
- 005750f4 ["INT_ADD", "register:40f0:8", ["const:5750f4:8", "const:4:8"]]
- 005750f4 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00577324 ["INT_ADD", "register:40f0:8", ["const:577324:8", "const:4:8"]]
+ 00577324 ["CALL", null, ["callee:00c5cb30:8"]]
- 005750f4 bytes 47901b94
+ 00577324 bytes 03961b94
~~~


<a id="compare-acb538b48253343b087019be38427622"></a>

### [`005750f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005750f8.md) → [`00577328`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577328.md) FUN_00577328

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005727d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/005727d0.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00574a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574a00.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00575164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005750f8.md#insn-00575164) · [`00575174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005750f8.md#insn-00575174) · [`00575194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005750f8.md#insn-00575194)
- 新版 [`00577394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577328.md#insn-00577394) · [`005773a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577328.md#insn-005773a4) · [`005773c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577328.md#insn-005773c4)

~~~diff
- 00575164 ["COPY", "register:0:8", ["register:4040:8"]]
- 00575164 ["INT_ADD", "register:40f0:8", ["const:575164:8", "const:4:8"]]
- 00575164 ["CALLIND", null, ["register:0:8"]]
+ 00577394 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00577394 ["INT_ADD", "register:40f0:8", ["const:577394:8", "const:4:8"]]
+ 00577394 ["CALLIND", null, ["register:0:8"]]
- 00575164 bytes 00013fd6
+ 00577394 bytes 00013fd6
- 00575174 ["COPY", "register:0:8", ["register:4040:8"]]
- 00575174 ["INT_ADD", "register:40f0:8", ["const:575174:8", "const:4:8"]]
- 00575174 ["CALLIND", null, ["register:0:8"]]
+ 005773a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005773a4 ["INT_ADD", "register:40f0:8", ["const:5773a4:8", "const:4:8"]]
+ 005773a4 ["CALLIND", null, ["register:0:8"]]
- 00575174 bytes 00013fd6
+ 005773a4 bytes 00013fd6
- 00575194 ["COPY", "register:0:8", ["register:4040:8"]]
- 00575194 ["INT_ADD", "register:40f0:8", ["const:575194:8", "const:4:8"]]
- 00575194 ["CALLIND", null, ["register:0:8"]]
+ 005773c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005773c4 ["INT_ADD", "register:40f0:8", ["const:5773c4:8", "const:4:8"]]
+ 005773c4 ["CALLIND", null, ["register:0:8"]]
- 00575194 bytes 00013fd6
+ 005773c4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b91182dacc1ba4def7f575c13b85cc2"></a>

### [`00575260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575260.md) → [`00577490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577490.md) FUN_00577490

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00572f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572f10.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00575140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00575/00575140.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005752cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575260.md#insn-005752cc) · [`005752dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575260.md#insn-005752dc) · [`005752fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575260.md#insn-005752fc)
- 新版 [`005774fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577490.md#insn-005774fc) · [`0057750c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577490.md#insn-0057750c) · [`0057752c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577490.md#insn-0057752c)

~~~diff
- 005752cc ["COPY", "register:0:8", ["register:4040:8"]]
- 005752cc ["INT_ADD", "register:40f0:8", ["const:5752cc:8", "const:4:8"]]
- 005752cc ["CALLIND", null, ["register:0:8"]]
+ 005774fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005774fc ["INT_ADD", "register:40f0:8", ["const:5774fc:8", "const:4:8"]]
+ 005774fc ["CALLIND", null, ["register:0:8"]]
- 005752cc bytes 00013fd6
+ 005774fc bytes 00013fd6
- 005752dc ["COPY", "register:0:8", ["register:4040:8"]]
- 005752dc ["INT_ADD", "register:40f0:8", ["const:5752dc:8", "const:4:8"]]
- 005752dc ["CALLIND", null, ["register:0:8"]]
+ 0057750c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057750c ["INT_ADD", "register:40f0:8", ["const:57750c:8", "const:4:8"]]
+ 0057750c ["CALLIND", null, ["register:0:8"]]
- 005752dc bytes 00013fd6
+ 0057750c bytes 00013fd6
- 005752fc ["COPY", "register:0:8", ["register:4040:8"]]
- 005752fc ["INT_ADD", "register:40f0:8", ["const:5752fc:8", "const:4:8"]]
- 005752fc ["CALLIND", null, ["register:0:8"]]
+ 0057752c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057752c ["INT_ADD", "register:40f0:8", ["const:57752c:8", "const:4:8"]]
+ 0057752c ["CALLIND", null, ["register:0:8"]]
- 005752fc bytes 00013fd6
+ 0057752c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd668e0ba853170a184c0b85cd582ffd"></a>

### [`005753c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005753c8.md) → [`005775f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005775f8.md) FUN_005775f8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057541c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005753c8.md#insn-0057541c) · [`00575430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005753c8.md#insn-00575430) · [`00575438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005753c8.md#insn-00575438)
- 新版 [`0057764c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005775f8.md#insn-0057764c) · [`00577660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005775f8.md#insn-00577660) · [`00577668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005775f8.md#insn-00577668)

~~~diff
- 0057541c ["INT_ADD", "register:40f0:8", ["const:57541c:8", "const:4:8"]]
- 0057541c ["CALL", null, ["callee:00c58950:8"]]
+ 0057764c ["INT_ADD", "register:40f0:8", ["const:57764c:8", "const:4:8"]]
+ 0057764c ["CALL", null, ["callee:00c58950:8"]]
- 0057541c bytes 017f1b94
+ 0057764c bytes c1841b94
- 00575430 ["COPY", "register:0:8", ["register:4040:8"]]
- 00575430 ["INT_ADD", "register:40f0:8", ["const:575430:8", "const:4:8"]]
- 00575430 ["CALLIND", null, ["register:0:8"]]
+ 00577660 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00577660 ["INT_ADD", "register:40f0:8", ["const:577660:8", "const:4:8"]]
+ 00577660 ["CALLIND", null, ["register:0:8"]]
- 00575430 bytes 00013fd6
+ 00577660 bytes 00013fd6
- 00575438 ["INT_ADD", "register:40f0:8", ["const:575438:8", "const:4:8"]]
- 00575438 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00577668 ["INT_ADD", "register:40f0:8", ["const:577668:8", "const:4:8"]]
+ 00577668 ["CALL", null, ["callee:00c5cad0:8"]]
- 00575438 bytes 5e8f1b94
+ 00577668 bytes 1a951b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b751a6656a3ae4d48a7192a5daaea9b0"></a>

### [`00575470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575470.md) → [`005776a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005776a0.md) FUN_005776a0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00575480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575470.md#insn-00575480)
- 新版 [`005776b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005776a0.md#insn-005776b0)

~~~diff
- 00575480 ["INT_ADD", "register:40f0:8", ["const:575480:8", "const:4:8"]]
- 00575480 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005776b0 ["INT_ADD", "register:40f0:8", ["const:5776b0:8", "const:4:8"]]
+ 005776b0 ["CALL", null, ["callee:00c5caf0:8"]]
- 00575480 bytes 548f1b94
+ 005776b0 bytes 10951b94
~~~


<a id="compare-58229bbf0d14b87fcd18cce1154866a4"></a>

### [`00575494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575494.md) → [`005776c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005776c4.md) FUN_005776c4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00572fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00575208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00575/00575208.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005754e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575494.md#insn-005754e4) · [`005754f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575494.md#insn-005754f8) · [`00575500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575494.md#insn-00575500)
- 新版 [`00577714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005776c4.md#insn-00577714) · [`00577728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005776c4.md#insn-00577728) · [`00577730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005776c4.md#insn-00577730)

~~~diff
- 005754e4 ["INT_ADD", "register:40f0:8", ["const:5754e4:8", "const:4:8"]]
- 005754e4 ["CALL", null, ["callee:00c58950:8"]]
+ 00577714 ["INT_ADD", "register:40f0:8", ["const:577714:8", "const:4:8"]]
+ 00577714 ["CALL", null, ["callee:00c58950:8"]]
- 005754e4 bytes cf7e1b94
+ 00577714 bytes 8f841b94
- 005754f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005754f8 ["INT_ADD", "register:40f0:8", ["const:5754f8:8", "const:4:8"]]
- 005754f8 ["CALLIND", null, ["register:0:8"]]
+ 00577728 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00577728 ["INT_ADD", "register:40f0:8", ["const:577728:8", "const:4:8"]]
+ 00577728 ["CALLIND", null, ["register:0:8"]]
- 005754f8 bytes 00013fd6
+ 00577728 bytes 00013fd6
- 00575500 ["INT_ADD", "register:40f0:8", ["const:575500:8", "const:4:8"]]
- 00575500 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00577730 ["INT_ADD", "register:40f0:8", ["const:577730:8", "const:4:8"]]
+ 00577730 ["CALL", null, ["callee:00c5cad0:8"]]
- 00575500 bytes 2c8f1b94
+ 00577730 bytes e8941b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d6648472ba5247c3b9a9396354f6f0d9"></a>

### [`00575558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575558.md) → [`00577788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577788.md) FUN_00577788

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00572fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005756b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756b4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`00575208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00575/00575208.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`005778e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005778e4.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005755c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575558.md#insn-005755c4) · [`005755f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575558.md#insn-005755f0) · [`00575650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575558.md#insn-00575650)
- 新版 [`005777f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577788.md#insn-005777f4) · [`00577820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577788.md#insn-00577820) · [`00577880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577788.md#insn-00577880)

~~~diff
- 005755c4 ["INT_ADD", "register:40f0:8", ["const:5755c4:8", "const:4:8"]]
- 005755c4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005777f4 ["INT_ADD", "register:40f0:8", ["const:5777f4:8", "const:4:8"]]
+ 005777f4 ["CALL", null, ["callee:00c5cae0:8"]]
- 005755c4 bytes ff8e1b94
+ 005777f4 bytes bb941b94
- 005755f0 ["INT_ADD", "register:40f0:8", ["const:5755f0:8", "const:4:8"]]
- 005755f0 ["CALL", null, ["callee:00c58920:8"]]
+ 00577820 ["INT_ADD", "register:40f0:8", ["const:577820:8", "const:4:8"]]
+ 00577820 ["CALL", null, ["callee:00c58920:8"]]
- 005755f0 bytes 807e1b94
+ 00577820 bytes 40841b94
- 00575650 ["INT_ADD", "register:40f0:8", ["const:575650:8", "const:4:8"]]
- 00575650 ["CALL", null, ["callee:00c58950:8"]]
+ 00577880 ["INT_ADD", "register:40f0:8", ["const:577880:8", "const:4:8"]]
+ 00577880 ["CALL", null, ["callee:00c58950:8"]]
- 00575650 bytes 747e1b94
+ 00577880 bytes 34841b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-281aeb37a4cd15df01a143bd446e6a32"></a>

### [`005760fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005760fc.md) → [`0057832c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/0057832c.md) FUN_0057832c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005758f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005758f8.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 1件 [`00577b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577b28.md) · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00576130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005760fc.md#insn-00576130) · [`00576178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005760fc.md#insn-00576178) · [`00576198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005760fc.md#insn-00576198)
- 新版 [`00578360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/0057832c.md#insn-00578360) · [`005783a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/0057832c.md#insn-005783a8) · [`005783c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/0057832c.md#insn-005783c8)

~~~diff
- 00576130 ["INT_ADD", "register:40f0:8", ["const:576130:8", "const:4:8"]]
- 00576130 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00578360 ["INT_ADD", "register:40f0:8", ["const:578360:8", "const:4:8"]]
+ 00578360 ["CALL", null, ["callee:00c5cc30:8"]]
- 00576130 bytes 788c1b94
+ 00578360 bytes 34921b94
- 00576178 ["INT_ADD", "register:40f0:8", ["const:576178:8", "const:4:8"]]
- 00576178 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005783a8 ["INT_ADD", "register:40f0:8", ["const:5783a8:8", "const:4:8"]]
+ 005783a8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00576178 bytes 128c1b94
+ 005783a8 bytes ce911b94
- 00576198 ["INT_ADD", "register:40f0:8", ["const:576198:8", "const:4:8"]]
- 00576198 ["CALL", null, ["callee:00c5cb90:8"]]
+ 005783c8 ["INT_ADD", "register:40f0:8", ["const:5783c8:8", "const:4:8"]]
+ 005783c8 ["CALL", null, ["callee:00c5cb90:8"]]
- 00576198 bytes 368c1b94
+ 005783c8 bytes f2911b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cba27cea5f71d770517cbe8d12086008"></a>

### [`00576308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576308.md) → [`00578538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578538.md) FUN_00578538

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005758f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005758f8.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 1件 [`00577b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577b28.md) · 呼出先 5件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057633c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576308.md#insn-0057633c) · [`00576384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576308.md#insn-00576384) · [`005763a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576308.md#insn-005763a4)
- 新版 [`0057856c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578538.md#insn-0057856c) · [`005785b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578538.md#insn-005785b4) · [`005785d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578538.md#insn-005785d4)

~~~diff
- 0057633c ["INT_ADD", "register:40f0:8", ["const:57633c:8", "const:4:8"]]
- 0057633c ["CALL", null, ["callee:00c5cc30:8"]]
+ 0057856c ["INT_ADD", "register:40f0:8", ["const:57856c:8", "const:4:8"]]
+ 0057856c ["CALL", null, ["callee:00c5cc30:8"]]
- 0057633c bytes f58b1b94
+ 0057856c bytes b1911b94
- 00576384 ["INT_ADD", "register:40f0:8", ["const:576384:8", "const:4:8"]]
- 00576384 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005785b4 ["INT_ADD", "register:40f0:8", ["const:5785b4:8", "const:4:8"]]
+ 005785b4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00576384 bytes 8f8b1b94
+ 005785b4 bytes 4b911b94
- 005763a4 ["INT_ADD", "register:40f0:8", ["const:5763a4:8", "const:4:8"]]
- 005763a4 ["CALL", null, ["callee:00c5cb90:8"]]
+ 005785d4 ["INT_ADD", "register:40f0:8", ["const:5785d4:8", "const:4:8"]]
+ 005785d4 ["CALL", null, ["callee:00c5cb90:8"]]
- 005763a4 bytes b38b1b94
+ 005785d4 bytes 6f911b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-79f5500dce51f6e0fbaf54b2739a646e"></a>

### [`005764c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005764c0.md) → [`005786f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/005786f0.md) FUN_005786f0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00575b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575b40.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00577d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577d70.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057652c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005764c0.md#insn-0057652c) · [`0057653c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005764c0.md#insn-0057653c) · [`0057655c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005764c0.md#insn-0057655c)
- 新版 [`0057875c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/005786f0.md#insn-0057875c) · [`0057876c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/005786f0.md#insn-0057876c) · [`0057878c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/005786f0.md#insn-0057878c)

~~~diff
- 0057652c ["COPY", "register:0:8", ["register:4040:8"]]
- 0057652c ["INT_ADD", "register:40f0:8", ["const:57652c:8", "const:4:8"]]
- 0057652c ["CALLIND", null, ["register:0:8"]]
+ 0057875c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057875c ["INT_ADD", "register:40f0:8", ["const:57875c:8", "const:4:8"]]
+ 0057875c ["CALLIND", null, ["register:0:8"]]
- 0057652c bytes 00013fd6
+ 0057875c bytes 00013fd6
- 0057653c ["COPY", "register:0:8", ["register:4040:8"]]
- 0057653c ["INT_ADD", "register:40f0:8", ["const:57653c:8", "const:4:8"]]
- 0057653c ["CALLIND", null, ["register:0:8"]]
+ 0057876c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057876c ["INT_ADD", "register:40f0:8", ["const:57876c:8", "const:4:8"]]
+ 0057876c ["CALLIND", null, ["register:0:8"]]
- 0057653c bytes 00013fd6
+ 0057876c bytes 00013fd6
- 0057655c ["COPY", "register:0:8", ["register:4040:8"]]
- 0057655c ["INT_ADD", "register:40f0:8", ["const:57655c:8", "const:4:8"]]
- 0057655c ["CALLIND", null, ["register:0:8"]]
+ 0057878c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057878c ["INT_ADD", "register:40f0:8", ["const:57878c:8", "const:4:8"]]
+ 0057878c ["CALLIND", null, ["register:0:8"]]
- 0057655c bytes 00013fd6
+ 0057878c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f1a3b3545545a9aa665edbfd16c90f1"></a>

### [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) → [`00578858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578858.md) FUN_00578858

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 26件 [`00576d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576d0c.md) [`00577688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577688.md) [`00577c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c50.md) [`00577ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577ff0.md) [`0057aaac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057aaac.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 26件 [`00578f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578f3c.md) [`005798b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/005798b8.md) [`00579e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/00579e80.md) [`0057a220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057a/0057a220.md) [`0057ccdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057c/0057ccdc.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057669c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md#insn-0057669c) · [`005766c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md#insn-005766c0)
- 新版 [`005788cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578858.md#insn-005788cc) · [`005788f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578858.md#insn-005788f0)

~~~diff
- 0057669c ["COPY", "register:0:8", ["register:4040:8"]]
- 0057669c ["INT_ADD", "register:40f0:8", ["const:57669c:8", "const:4:8"]]
- 0057669c ["CALLIND", null, ["register:0:8"]]
+ 005788cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005788cc ["INT_ADD", "register:40f0:8", ["const:5788cc:8", "const:4:8"]]
+ 005788cc ["CALLIND", null, ["register:0:8"]]
- 0057669c bytes 00013fd6
+ 005788cc bytes 00013fd6
- 005766c0 ["INT_ADD", "register:40f0:8", ["const:5766c0:8", "const:4:8"]]
- 005766c0 ["CALL", null, ["callee:00c5cb30:8"]]
+ 005788f0 ["INT_ADD", "register:40f0:8", ["const:5788f0:8", "const:4:8"]]
+ 005788f0 ["CALL", null, ["callee:00c5cb30:8"]]
- 005766c0 bytes d48a1b94
+ 005788f0 bytes 90901b94
~~~


<a id="compare-b0873663ac8ab1d70a95a40aba6d284a"></a>

### [`00576b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576b98.md) → [`00578dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578dc8.md) FUN_00578dc8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00576a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576a70.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00578ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578ca0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00576ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576b98.md#insn-00576ba8)
- 新版 [`00578dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578dc8.md#insn-00578dd8)

~~~diff
- 00576ba8 ["INT_ADD", "register:40f0:8", ["const:576ba8:8", "const:4:8"]]
- 00576ba8 ["CALL", null, ["callee:00578ca0:8"]]
+ 00578dd8 ["INT_ADD", "register:40f0:8", ["const:578dd8:8", "const:4:8"]]
+ 00578dd8 ["CALL", null, ["callee:00578ca0:8"]]
- 00576ba8 bytes b2ffff97
+ 00578dd8 bytes b2ffff97
~~~


<a id="compare-d4a0bea4b5c55780e618d3c2247bab99"></a>

### [`005773f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005773f0.md) → [`00579620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/00579620.md) FUN_00579620

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00577688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577688.md) [`00577c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c50.md) [`00577ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577ff0.md) · 呼出先 2件 [`0057c218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 3件 [`005798b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/005798b8.md) [`00579e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/00579e80.md) [`0057a220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057a/0057a220.md) · 呼出先 2件 [`0057e448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e448.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057742c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005773f0.md#insn-0057742c) · [`00577458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005773f0.md#insn-00577458) · [`00577468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005773f0.md#insn-00577468)
- 新版 [`0057965c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/00579620.md#insn-0057965c) · [`00579688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/00579620.md#insn-00579688) · [`00579698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/00579620.md#insn-00579698)

~~~diff
- 0057742c ["COPY", "register:0:8", ["register:4048:8"]]
- 0057742c ["INT_ADD", "register:40f0:8", ["const:57742c:8", "const:4:8"]]
- 0057742c ["CALLIND", null, ["register:0:8"]]
+ 0057965c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0057965c ["INT_ADD", "register:40f0:8", ["const:57965c:8", "const:4:8"]]
+ 0057965c ["CALLIND", null, ["register:0:8"]]
- 0057742c bytes 20013fd6
+ 0057965c bytes 20013fd6
- 00577458 ["COPY", "register:0:8", ["register:4040:8"]]
- 00577458 ["INT_ADD", "register:40f0:8", ["const:577458:8", "const:4:8"]]
- 00577458 ["CALLIND", null, ["register:0:8"]]
+ 00579688 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00579688 ["INT_ADD", "register:40f0:8", ["const:579688:8", "const:4:8"]]
+ 00579688 ["CALLIND", null, ["register:0:8"]]
- 00577458 bytes 00013fd6
+ 00579688 bytes 00013fd6
- 00577468 ["INT_ADD", "register:40f0:8", ["const:577468:8", "const:4:8"]]
- 00577468 ["CALL", null, ["callee:0057e448:8"]]
+ 00579698 ["INT_ADD", "register:40f0:8", ["const:579698:8", "const:4:8"]]
+ 00579698 ["CALL", null, ["callee:0057e448:8"]]
- 00577468 bytes 6c130094
+ 00579698 bytes 6c130094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7303ee923c9d814494ac54f6968db0c6"></a>

### [`00577638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577638.md) → [`00579868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/00579868.md) FUN_00579868

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00577654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577638.md#insn-00577654) · [`00577674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577638.md#insn-00577674)
- 新版 [`00579884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/00579868.md#insn-00579884) · [`005798a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/00579868.md#insn-005798a4)

~~~diff
- 00577654 ["INT_ADD", "register:40f0:8", ["const:577654:8", "const:4:8"]]
- 00577654 ["CALL", null, ["callee:00c58950:8"]]
+ 00579884 ["INT_ADD", "register:40f0:8", ["const:579884:8", "const:4:8"]]
+ 00579884 ["CALL", null, ["callee:00c58950:8"]]
- 00577654 bytes 73761b94
+ 00579884 bytes 337c1b94
- 00577674 ["COPY", "register:0:8", ["register:4040:8"]]
- 00577674 ["INT_ADD", "register:40f0:8", ["const:577674:8", "const:4:8"]]
- 00577674 ["CALLIND", null, ["register:0:8"]]
+ 005798a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005798a4 ["INT_ADD", "register:40f0:8", ["const:5798a4:8", "const:4:8"]]
+ 005798a4 ["CALLIND", null, ["register:0:8"]]
- 00577674 bytes 00013fd6
+ 005798a4 bytes 00013fd6
~~~


<a id="compare-f346a5ed6dc77c6e2bb4cf4e447c37d6"></a>

### [`00577c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c00.md) → [`00579e30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/00579e30.md) FUN_00579e30

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00577c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c00.md#insn-00577c1c) · [`00577c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c00.md#insn-00577c3c)
- 新版 [`00579e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/00579e30.md#insn-00579e4c) · [`00579e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/00579e30.md#insn-00579e6c)

~~~diff
- 00577c1c ["INT_ADD", "register:40f0:8", ["const:577c1c:8", "const:4:8"]]
- 00577c1c ["CALL", null, ["callee:00c58950:8"]]
+ 00579e4c ["INT_ADD", "register:40f0:8", ["const:579e4c:8", "const:4:8"]]
+ 00579e4c ["CALL", null, ["callee:00c58950:8"]]
- 00577c1c bytes 01751b94
+ 00579e4c bytes c17a1b94
- 00577c3c ["COPY", "register:0:8", ["register:4040:8"]]
- 00577c3c ["INT_ADD", "register:40f0:8", ["const:577c3c:8", "const:4:8"]]
- 00577c3c ["CALLIND", null, ["register:0:8"]]
+ 00579e6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00579e6c ["INT_ADD", "register:40f0:8", ["const:579e6c:8", "const:4:8"]]
+ 00579e6c ["CALLIND", null, ["register:0:8"]]
- 00577c3c bytes 00013fd6
+ 00579e6c bytes 00013fd6
~~~


<a id="compare-ac7a7b93c8d44b5f156424f65e48e84f"></a>

### [`00578534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578534.md) → [`0057a764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057a/0057a764.md) FUN_0057a764

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00578390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578390.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0057a5c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057a/0057a5c0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00578544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578534.md#insn-00578544)
- 新版 [`0057a774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057a/0057a764.md#insn-0057a774)

~~~diff
- 00578544 ["INT_ADD", "register:40f0:8", ["const:578544:8", "const:4:8"]]
- 00578544 ["CALL", null, ["callee:0057a5c0:8"]]
+ 0057a774 ["INT_ADD", "register:40f0:8", ["const:57a774:8", "const:4:8"]]
+ 0057a774 ["CALL", null, ["callee:0057a5c0:8"]]
- 00578544 bytes 93ffff97
+ 0057a774 bytes 93ffff97
~~~


<a id="compare-002b945e241a290f764ab63b2bf0eda5"></a>

### [`0057a614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a614.md) → [`0057c844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057c/0057c844.md) FUN_0057c844

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0057c68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c68c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0057e8bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e8bc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057a668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a614.md#insn-0057a668)
- 新版 [`0057c898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057c/0057c844.md#insn-0057c898)

~~~diff
- 0057a668 ["INT_ADD", "register:40f0:8", ["const:57a668:8", "const:4:8"]]
- 0057a668 ["CALL", null, ["callee:0057e8bc:8"]]
+ 0057c898 ["INT_ADD", "register:40f0:8", ["const:57c898:8", "const:4:8"]]
+ 0057c898 ["CALL", null, ["callee:0057e8bc:8"]]
- 0057a668 bytes 09080094
+ 0057c898 bytes 09080094
~~~


<a id="compare-415a8e3e7a6796d86b1270e21277af8c"></a>

### [`0057a66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a66c.md) → [`0057c89c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057c/0057c89c.md) FUN_0057c89c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0057c68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c68c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0057e8bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e8bc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057a6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a66c.md#insn-0057a6b0)
- 新版 [`0057c8e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057c/0057c89c.md#insn-0057c8e0)

~~~diff
- 0057a6b0 ["INT_ADD", "register:40f0:8", ["const:57a6b0:8", "const:4:8"]]
- 0057a6b0 ["CALL", null, ["callee:0057e8bc:8"]]
+ 0057c8e0 ["INT_ADD", "register:40f0:8", ["const:57c8e0:8", "const:4:8"]]
+ 0057c8e0 ["CALL", null, ["callee:0057e8bc:8"]]
- 0057a6b0 bytes f7070094
+ 0057c8e0 bytes f7070094
~~~


<a id="compare-505c833f980e79d56e8d289835bc2edc"></a>

### [`0057a6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a6b4.md) → [`0057c8e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057c/0057c8e4.md) FUN_0057c8e4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0057c68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c68c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0057e8bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e8bc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057a6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a6b4.md#insn-0057a6f8)
- 新版 [`0057c928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057c/0057c8e4.md#insn-0057c928)

~~~diff
- 0057a6f8 ["INT_ADD", "register:40f0:8", ["const:57a6f8:8", "const:4:8"]]
- 0057a6f8 ["CALL", null, ["callee:0057e8bc:8"]]
+ 0057c928 ["INT_ADD", "register:40f0:8", ["const:57c928:8", "const:4:8"]]
+ 0057c928 ["CALL", null, ["callee:0057e8bc:8"]]
- 0057a6f8 bytes e5070094
+ 0057c928 bytes e5070094
~~~


<a id="compare-74586e3e447e9b6d3e0bd0bb356f88a8"></a>

### [`0057bffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bffc.md) → [`0057e22c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e22c.md) FUN_0057e22c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0057691c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057691c.md) [`0057bffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bffc.md) · 呼出先 2件 [`0057bffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bffc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00578b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578b4c.md) [`0057e22c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e22c.md) · 呼出先 2件 [`0057e22c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e22c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bffc.md#insn-0057c018) · [`0057c024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bffc.md#insn-0057c024) · [`0057c05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bffc.md#insn-0057c05c)
- 新版 [`0057e248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e22c.md#insn-0057e248) · [`0057e254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e22c.md#insn-0057e254) · [`0057e28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e22c.md#insn-0057e28c)

~~~diff
- 0057c018 ["INT_ADD", "register:40f0:8", ["const:57c018:8", "const:4:8"]]
- 0057c018 ["CALL", null, ["local:b0:8"]]
+ 0057e248 ["INT_ADD", "register:40f0:8", ["const:57e248:8", "const:4:8"]]
+ 0057e248 ["CALL", null, ["local:b0:8"]]
- 0057c018 bytes f9ffff97
+ 0057e248 bytes f9ffff97
- 0057c024 ["INT_ADD", "register:40f0:8", ["const:57c024:8", "const:4:8"]]
- 0057c024 ["CALL", null, ["local:b0:8"]]
+ 0057e254 ["INT_ADD", "register:40f0:8", ["const:57e254:8", "const:4:8"]]
+ 0057e254 ["CALL", null, ["local:b0:8"]]
- 0057c024 bytes f6ffff97
+ 0057e254 bytes f6ffff97
- 0057c05c ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c05c ["INT_ADD", "register:40f0:8", ["const:57c05c:8", "const:4:8"]]
- 0057c05c ["CALLIND", null, ["register:0:8"]]
+ 0057e28c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057e28c ["INT_ADD", "register:40f0:8", ["const:57e28c:8", "const:4:8"]]
+ 0057e28c ["CALLIND", null, ["register:0:8"]]
- 0057c05c bytes 00013fd6
+ 0057e28c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f19d68b6d64d79b2ef7f6c7ffad54aca"></a>

### [`0057c09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c09c.md) → [`0057e2cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e2cc.md) FUN_0057e2cc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00576924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576924.md) [`0057c09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c09c.md) · 呼出先 2件 [`0057c09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c09c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00578b54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578b54.md) [`0057e2cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e2cc.md) · 呼出先 2件 [`0057e2cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e2cc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c09c.md#insn-0057c0b8) · [`0057c0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c09c.md#insn-0057c0c4) · [`0057c0f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c09c.md#insn-0057c0f8)
- 新版 [`0057e2e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e2cc.md#insn-0057e2e8) · [`0057e2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e2cc.md#insn-0057e2f4) · [`0057e328`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e2cc.md#insn-0057e328)

~~~diff
- 0057c0b8 ["INT_ADD", "register:40f0:8", ["const:57c0b8:8", "const:4:8"]]
- 0057c0b8 ["CALL", null, ["local:b0:8"]]
+ 0057e2e8 ["INT_ADD", "register:40f0:8", ["const:57e2e8:8", "const:4:8"]]
+ 0057e2e8 ["CALL", null, ["local:b0:8"]]
- 0057c0b8 bytes f9ffff97
+ 0057e2e8 bytes f9ffff97
- 0057c0c4 ["INT_ADD", "register:40f0:8", ["const:57c0c4:8", "const:4:8"]]
- 0057c0c4 ["CALL", null, ["local:b0:8"]]
+ 0057e2f4 ["INT_ADD", "register:40f0:8", ["const:57e2f4:8", "const:4:8"]]
+ 0057e2f4 ["CALL", null, ["local:b0:8"]]
- 0057c0c4 bytes f6ffff97
+ 0057e2f4 bytes f6ffff97
- 0057c0f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c0f8 ["INT_ADD", "register:40f0:8", ["const:57c0f8:8", "const:4:8"]]
- 0057c0f8 ["CALLIND", null, ["register:0:8"]]
+ 0057e328 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057e328 ["INT_ADD", "register:40f0:8", ["const:57e328:8", "const:4:8"]]
+ 0057e328 ["CALLIND", null, ["register:0:8"]]
- 0057c0f8 bytes 00013fd6
+ 0057e328 bytes 00013fd6
~~~


<a id="compare-187dbc0f47c5414dbc002edfc296251e"></a>

### [`0057c10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c10c.md) → [`0057e33c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e33c.md) FUN_0057e33c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00576a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576a68.md) [`0057c10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c10c.md) · 呼出先 4件 [`0057c10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c10c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00578c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578c98.md) [`0057e33c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e33c.md) · 呼出先 4件 [`0057e33c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e33c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c10c.md#insn-0057c128) · [`0057c134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c10c.md#insn-0057c134) · [`0057c148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c10c.md#insn-0057c148)
- 新版 [`0057e358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e33c.md#insn-0057e358) · [`0057e364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e33c.md#insn-0057e364) · [`0057e378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e33c.md#insn-0057e378)

~~~diff
- 0057c128 ["INT_ADD", "register:40f0:8", ["const:57c128:8", "const:4:8"]]
- 0057c128 ["CALL", null, ["local:b0:8"]]
+ 0057e358 ["INT_ADD", "register:40f0:8", ["const:57e358:8", "const:4:8"]]
+ 0057e358 ["CALL", null, ["local:b0:8"]]
- 0057c128 bytes f9ffff97
+ 0057e358 bytes f9ffff97
- 0057c134 ["INT_ADD", "register:40f0:8", ["const:57c134:8", "const:4:8"]]
- 0057c134 ["CALL", null, ["local:b0:8"]]
+ 0057e364 ["INT_ADD", "register:40f0:8", ["const:57e364:8", "const:4:8"]]
+ 0057e364 ["CALL", null, ["local:b0:8"]]
- 0057c134 bytes f6ffff97
+ 0057e364 bytes f6ffff97
- 0057c148 ["INT_ADD", "register:40f0:8", ["const:57c148:8", "const:4:8"]]
- 0057c148 ["CALL", null, ["callee:00c58950:8"]]
+ 0057e378 ["INT_ADD", "register:40f0:8", ["const:57e378:8", "const:4:8"]]
+ 0057e378 ["CALL", null, ["callee:00c58950:8"]]
- 0057c148 bytes b6631b94
+ 0057e378 bytes 76691b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06f0f2c8de823d62d379b9f88bb77019"></a>

### [`0057c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md) → [`0057e3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e3ac.md) FUN_0057e3ac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 11件 [`00576d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576d0c.md) [`0057f060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f060.md) [`0057f1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f1d8.md) [`0057f34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f34c.md) [`0057f4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f4cc.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 11件 [`00578f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578f3c.md) [`00581290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/00581290.md) [`00581408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/00581408.md) [`0058157c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/0058157c.md) [`005816fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/005816fc.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md#insn-0057c1f0) · [`0057c214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md#insn-0057c214)
- 新版 [`0057e420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e3ac.md#insn-0057e420) · [`0057e444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e3ac.md#insn-0057e444)

~~~diff
- 0057c1f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c1f0 ["INT_ADD", "register:40f0:8", ["const:57c1f0:8", "const:4:8"]]
- 0057c1f0 ["CALLIND", null, ["register:0:8"]]
+ 0057e420 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057e420 ["INT_ADD", "register:40f0:8", ["const:57e420:8", "const:4:8"]]
+ 0057e420 ["CALLIND", null, ["register:0:8"]]
- 0057c1f0 bytes 00013fd6
+ 0057e420 bytes 00013fd6
- 0057c214 ["INT_ADD", "register:40f0:8", ["const:57c214:8", "const:4:8"]]
- 0057c214 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0057e444 ["INT_ADD", "register:40f0:8", ["const:57e444:8", "const:4:8"]]
+ 0057e444 ["CALL", null, ["callee:00c5cb30:8"]]
- 0057c214 bytes ff731b94
+ 0057e444 bytes bb791b94
~~~


<a id="compare-4e602f94695d13b49ee27ecce7263bfe"></a>

### [`0057c218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md) → [`0057e448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e448.md) FUN_0057e448

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 16件 [`005773f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005773f0.md) [`0057ad24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057ad24.md) [`0058cb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cb34.md) [`006c4098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c4098.md) [`006d23f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d2/006d23f8.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 16件 [`00579620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/00579620.md) [`0057cf54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057c/0057cf54.md) [`0058ed64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058ed64.md) [`006c60b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c6/006c60b8.md) [`006d44dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d4/006d44dc.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md#insn-0057c284) · [`0057c294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md#insn-0057c294) · [`0057c2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md#insn-0057c2b4)
- 新版 [`0057e4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e448.md#insn-0057e4b4) · [`0057e4c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e448.md#insn-0057e4c4) · [`0057e4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e448.md#insn-0057e4e4)

~~~diff
- 0057c284 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c284 ["INT_ADD", "register:40f0:8", ["const:57c284:8", "const:4:8"]]
- 0057c284 ["CALLIND", null, ["register:0:8"]]
+ 0057e4b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057e4b4 ["INT_ADD", "register:40f0:8", ["const:57e4b4:8", "const:4:8"]]
+ 0057e4b4 ["CALLIND", null, ["register:0:8"]]
- 0057c284 bytes 00013fd6
+ 0057e4b4 bytes 00013fd6
- 0057c294 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c294 ["INT_ADD", "register:40f0:8", ["const:57c294:8", "const:4:8"]]
- 0057c294 ["CALLIND", null, ["register:0:8"]]
+ 0057e4c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057e4c4 ["INT_ADD", "register:40f0:8", ["const:57e4c4:8", "const:4:8"]]
+ 0057e4c4 ["CALLIND", null, ["register:0:8"]]
- 0057c294 bytes 00013fd6
+ 0057e4c4 bytes 00013fd6
- 0057c2b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c2b4 ["INT_ADD", "register:40f0:8", ["const:57c2b4:8", "const:4:8"]]
- 0057c2b4 ["CALLIND", null, ["register:0:8"]]
+ 0057e4e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057e4e4 ["INT_ADD", "register:40f0:8", ["const:57e4e4:8", "const:4:8"]]
+ 0057e4e4 ["CALLIND", null, ["register:0:8"]]
- 0057c2b4 bytes 00013fd6
+ 0057e4e4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f23177127b5ac2c52d4556474c1687f"></a>

### [`0057c420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c420.md) → [`0057e650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e650.md) FUN_0057e650

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00577c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c50.md) [`00577ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577ff0.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0057c57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c57c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`00579e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/00579e80.md) [`0057a220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057a/0057a220.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0057e7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e7ac.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c420.md#insn-0057c48c) · [`0057c4b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c420.md#insn-0057c4b8) · [`0057c518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c420.md#insn-0057c518)
- 新版 [`0057e6bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e650.md#insn-0057e6bc) · [`0057e6e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e650.md#insn-0057e6e8) · [`0057e748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e650.md#insn-0057e748)

~~~diff
- 0057c48c ["INT_ADD", "register:40f0:8", ["const:57c48c:8", "const:4:8"]]
- 0057c48c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0057e6bc ["INT_ADD", "register:40f0:8", ["const:57e6bc:8", "const:4:8"]]
+ 0057e6bc ["CALL", null, ["callee:00c5cae0:8"]]
- 0057c48c bytes 4d731b94
+ 0057e6bc bytes 09791b94
- 0057c4b8 ["INT_ADD", "register:40f0:8", ["const:57c4b8:8", "const:4:8"]]
- 0057c4b8 ["CALL", null, ["callee:00c58920:8"]]
+ 0057e6e8 ["INT_ADD", "register:40f0:8", ["const:57e6e8:8", "const:4:8"]]
+ 0057e6e8 ["CALL", null, ["callee:00c58920:8"]]
- 0057c4b8 bytes ce621b94
+ 0057e6e8 bytes 8e681b94
- 0057c518 ["INT_ADD", "register:40f0:8", ["const:57c518:8", "const:4:8"]]
- 0057c518 ["CALL", null, ["callee:00c58950:8"]]
+ 0057e748 ["INT_ADD", "register:40f0:8", ["const:57e748:8", "const:4:8"]]
+ 0057e748 ["CALL", null, ["callee:00c58950:8"]]
- 0057c518 bytes c2621b94
+ 0057e748 bytes 82681b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69a500f1bd93d8bfc05803b4d473b554"></a>

### [`0057c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c590.md) → [`0057e7c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e7c0.md) FUN_0057e7c0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00578390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578390.md) · 呼出先 4件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0057a5c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057a/0057a5c0.md) · 呼出先 4件 [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c590.md#insn-0057c640) · [`0057c654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c590.md#insn-0057c654) · [`0057c668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c590.md#insn-0057c668)
- 新版 [`0057e870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e7c0.md#insn-0057e870) · [`0057e884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e7c0.md#insn-0057e884) · [`0057e898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e7c0.md#insn-0057e898)

~~~diff
- 0057c640 ["INT_ADD", "register:40f0:8", ["const:57c640:8", "const:4:8"]]
- 0057c640 ["CALL", null, ["callee:00496bb0:8"]]
+ 0057e870 ["INT_ADD", "register:40f0:8", ["const:57e870:8", "const:4:8"]]
+ 0057e870 ["CALL", null, ["callee:00496bb0:8"]]
- 0057c640 bytes d060fc97
+ 0057e870 bytes d060fc97
- 0057c654 ["INT_ADD", "register:40f0:8", ["const:57c654:8", "const:4:8"]]
- 0057c654 ["CALL", null, ["callee:00c58950:8"]]
+ 0057e884 ["INT_ADD", "register:40f0:8", ["const:57e884:8", "const:4:8"]]
+ 0057e884 ["CALL", null, ["callee:00c58950:8"]]
- 0057c654 bytes 73621b94
+ 0057e884 bytes 33681b94
- 0057c668 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c668 ["INT_ADD", "register:40f0:8", ["const:57c668:8", "const:4:8"]]
- 0057c668 ["CALLIND", null, ["register:0:8"]]
+ 0057e898 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057e898 ["INT_ADD", "register:40f0:8", ["const:57e898:8", "const:4:8"]]
+ 0057e898 ["CALLIND", null, ["register:0:8"]]
- 0057c668 bytes 00013fd6
+ 0057e898 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8085d3fc7f1a0d75cb9d23ec99eec94b"></a>

### [`0057c6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c6a0.md) → [`0057e8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e8d0.md) FUN_0057e8d0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0057a96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a96c.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0057c57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c57c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0057cb9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057c/0057cb9c.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0057e7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e7ac.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c6a0.md#insn-0057c70c) · [`0057c738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c6a0.md#insn-0057c738) · [`0057c798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c6a0.md#insn-0057c798)
- 新版 [`0057e93c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e8d0.md#insn-0057e93c) · [`0057e968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e8d0.md#insn-0057e968) · [`0057e9c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e8d0.md#insn-0057e9c8)

~~~diff
- 0057c70c ["INT_ADD", "register:40f0:8", ["const:57c70c:8", "const:4:8"]]
- 0057c70c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0057e93c ["INT_ADD", "register:40f0:8", ["const:57e93c:8", "const:4:8"]]
+ 0057e93c ["CALL", null, ["callee:00c5cae0:8"]]
- 0057c70c bytes ad721b94
+ 0057e93c bytes 69781b94
- 0057c738 ["INT_ADD", "register:40f0:8", ["const:57c738:8", "const:4:8"]]
- 0057c738 ["CALL", null, ["callee:00c58920:8"]]
+ 0057e968 ["INT_ADD", "register:40f0:8", ["const:57e968:8", "const:4:8"]]
+ 0057e968 ["CALL", null, ["callee:00c58920:8"]]
- 0057c738 bytes 2e621b94
+ 0057e968 bytes ee671b94
- 0057c798 ["INT_ADD", "register:40f0:8", ["const:57c798:8", "const:4:8"]]
- 0057c798 ["CALL", null, ["callee:00c58950:8"]]
+ 0057e9c8 ["INT_ADD", "register:40f0:8", ["const:57e9c8:8", "const:4:8"]]
+ 0057e9c8 ["CALL", null, ["callee:00c58950:8"]]
- 0057c798 bytes 22621b94
+ 0057e9c8 bytes e2671b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-176986e73d2390860eae9f8f06a3d020"></a>

### [`0057c89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c89c.md) → [`0057eacc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057eacc.md) FUN_0057eacc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0057acc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057acc0.md) [`0057c89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c89c.md) · 呼出先 2件 [`0057c89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c89c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0057cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057c/0057cef0.md) [`0057eacc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057eacc.md) · 呼出先 2件 [`0057eacc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057eacc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c89c.md#insn-0057c8b8) · [`0057c8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c89c.md#insn-0057c8c4) · [`0057c8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c89c.md#insn-0057c8f8)
- 新版 [`0057eae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057eacc.md#insn-0057eae8) · [`0057eaf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057eacc.md#insn-0057eaf4) · [`0057eb28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057eacc.md#insn-0057eb28)

~~~diff
- 0057c8b8 ["INT_ADD", "register:40f0:8", ["const:57c8b8:8", "const:4:8"]]
- 0057c8b8 ["CALL", null, ["local:b0:8"]]
+ 0057eae8 ["INT_ADD", "register:40f0:8", ["const:57eae8:8", "const:4:8"]]
+ 0057eae8 ["CALL", null, ["local:b0:8"]]
- 0057c8b8 bytes f9ffff97
+ 0057eae8 bytes f9ffff97
- 0057c8c4 ["INT_ADD", "register:40f0:8", ["const:57c8c4:8", "const:4:8"]]
- 0057c8c4 ["CALL", null, ["local:b0:8"]]
+ 0057eaf4 ["INT_ADD", "register:40f0:8", ["const:57eaf4:8", "const:4:8"]]
+ 0057eaf4 ["CALL", null, ["local:b0:8"]]
- 0057c8c4 bytes f6ffff97
+ 0057eaf4 bytes f6ffff97
- 0057c8f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c8f8 ["INT_ADD", "register:40f0:8", ["const:57c8f8:8", "const:4:8"]]
- 0057c8f8 ["CALLIND", null, ["register:0:8"]]
+ 0057eb28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057eb28 ["INT_ADD", "register:40f0:8", ["const:57eb28:8", "const:4:8"]]
+ 0057eb28 ["CALLIND", null, ["register:0:8"]]
- 0057c8f8 bytes 00013fd6
+ 0057eb28 bytes 00013fd6
~~~


<a id="compare-646f091ff1b76b77f73772d87ed503b2"></a>

### [`0057c90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c90c.md) → [`0057eb3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057eb3c.md) FUN_0057eb3c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0057acc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057acc8.md) [`0057c90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c90c.md) [`0058c798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c798.md) · 呼出先 2件 [`0057c90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c90c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0057cef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057c/0057cef8.md) [`0057eb3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057eb3c.md) [`0058e9c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e9c8.md) · 呼出先 2件 [`0057eb3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057eb3c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c90c.md#insn-0057c928) · [`0057c934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c90c.md#insn-0057c934) · [`0057c968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c90c.md#insn-0057c968)
- 新版 [`0057eb58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057eb3c.md#insn-0057eb58) · [`0057eb64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057eb3c.md#insn-0057eb64) · [`0057eb98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057eb3c.md#insn-0057eb98)

~~~diff
- 0057c928 ["INT_ADD", "register:40f0:8", ["const:57c928:8", "const:4:8"]]
- 0057c928 ["CALL", null, ["local:b0:8"]]
+ 0057eb58 ["INT_ADD", "register:40f0:8", ["const:57eb58:8", "const:4:8"]]
+ 0057eb58 ["CALL", null, ["local:b0:8"]]
- 0057c928 bytes f9ffff97
+ 0057eb58 bytes f9ffff97
- 0057c934 ["INT_ADD", "register:40f0:8", ["const:57c934:8", "const:4:8"]]
- 0057c934 ["CALL", null, ["local:b0:8"]]
+ 0057eb64 ["INT_ADD", "register:40f0:8", ["const:57eb64:8", "const:4:8"]]
+ 0057eb64 ["CALL", null, ["local:b0:8"]]
- 0057c934 bytes f6ffff97
+ 0057eb64 bytes f6ffff97
- 0057c968 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c968 ["INT_ADD", "register:40f0:8", ["const:57c968:8", "const:4:8"]]
- 0057c968 ["CALLIND", null, ["register:0:8"]]
+ 0057eb98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057eb98 ["INT_ADD", "register:40f0:8", ["const:57eb98:8", "const:4:8"]]
+ 0057eb98 ["CALLIND", null, ["register:0:8"]]
- 0057c968 bytes 00013fd6
+ 0057eb98 bytes 00013fd6
~~~


<a id="compare-7bf5341bd5c963787e2d3692d256effa"></a>

### [`0057c9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c9c4.md) → [`0057ebf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057ebf4.md) FUN_0057ebf4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0057b4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b4d4.md) [`009371a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/009371a4.md) [`00ac9e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac9/00ac9e30.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 3件 [`0057d704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057d/0057d704.md) [`0093ae64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093ae64.md) [`00acd190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acd/00acd190.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057ca30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c9c4.md#insn-0057ca30) · [`0057ca40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c9c4.md#insn-0057ca40) · [`0057ca60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c9c4.md#insn-0057ca60)
- 新版 [`0057ec60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057ebf4.md#insn-0057ec60) · [`0057ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057ebf4.md#insn-0057ec70) · [`0057ec90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057ebf4.md#insn-0057ec90)

~~~diff
- 0057ca30 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057ca30 ["INT_ADD", "register:40f0:8", ["const:57ca30:8", "const:4:8"]]
- 0057ca30 ["CALLIND", null, ["register:0:8"]]
+ 0057ec60 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057ec60 ["INT_ADD", "register:40f0:8", ["const:57ec60:8", "const:4:8"]]
+ 0057ec60 ["CALLIND", null, ["register:0:8"]]
- 0057ca30 bytes 00013fd6
+ 0057ec60 bytes 00013fd6
- 0057ca40 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057ca40 ["INT_ADD", "register:40f0:8", ["const:57ca40:8", "const:4:8"]]
- 0057ca40 ["CALLIND", null, ["register:0:8"]]
+ 0057ec70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057ec70 ["INT_ADD", "register:40f0:8", ["const:57ec70:8", "const:4:8"]]
+ 0057ec70 ["CALLIND", null, ["register:0:8"]]
- 0057ca40 bytes 00013fd6
+ 0057ec70 bytes 00013fd6
- 0057ca60 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057ca60 ["INT_ADD", "register:40f0:8", ["const:57ca60:8", "const:4:8"]]
- 0057ca60 ["CALLIND", null, ["register:0:8"]]
+ 0057ec90 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057ec90 ["INT_ADD", "register:40f0:8", ["const:57ec90:8", "const:4:8"]]
+ 0057ec90 ["CALLIND", null, ["register:0:8"]]
- 0057ca60 bytes 00013fd6
+ 0057ec90 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-acde665b8c2a3d0de37fa0f8bf5b4c50"></a>

### [`0057d044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d044.md) → [`0057f274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f274.md) FUN_0057f274

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b470.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ed90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ed90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d044.md#insn-0057d05c)
- 新版 [`0057f28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f274.md#insn-0057f28c)

~~~diff
- 0057d05c ["INT_ADD", "register:40f0:8", ["const:57d05c:8", "const:4:8"]]
- 0057d05c ["CALL", null, ["callee:00c5ed90:8"]]
+ 0057f28c ["INT_ADD", "register:40f0:8", ["const:57f28c:8", "const:4:8"]]
+ 0057f28c ["CALL", null, ["callee:00c5ed90:8"]]
- 0057d05c bytes 05791b94
+ 0057f28c bytes c17e1b94
~~~


<a id="compare-7dbaae558dd8f428dea13b63f64d8694"></a>

### [`0057d0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d0d0.md) → [`0057f300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f300.md) FUN_0057f300

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d0d0.md#insn-0057d0f0) · [`0057d104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d0d0.md#insn-0057d104)
- 新版 [`0057f320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f300.md#insn-0057f320) · [`0057f334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f300.md#insn-0057f334)

~~~diff
- 0057d0f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057d0f0 ["INT_ADD", "register:40f0:8", ["const:57d0f0:8", "const:4:8"]]
- 0057d0f0 ["CALLIND", null, ["register:0:8"]]
+ 0057f320 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057f320 ["INT_ADD", "register:40f0:8", ["const:57f320:8", "const:4:8"]]
+ 0057f320 ["CALLIND", null, ["register:0:8"]]
- 0057d0f0 bytes 00013fd6
+ 0057f320 bytes 00013fd6
- 0057d104 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057d104 ["INT_ADD", "register:40f0:8", ["const:57d104:8", "const:4:8"]]
- 0057d104 ["CALLIND", null, ["register:0:8"]]
+ 0057f334 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057f334 ["INT_ADD", "register:40f0:8", ["const:57f334:8", "const:4:8"]]
+ 0057f334 ["CALLIND", null, ["register:0:8"]]
- 0057d104 bytes 00013fd6
+ 0057f334 bytes 00013fd6
~~~


<a id="compare-724f20861533abfab71afbd5673da029"></a>

### [`0057d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d1d8.md) → [`0057f408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f408.md) FUN_0057f408

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5edc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5edc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d1d8.md#insn-0057d1f4)
- 新版 [`0057f424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f408.md#insn-0057f424)

~~~diff
- 0057d1f4 ["INT_ADD", "register:40f0:8", ["const:57d1f4:8", "const:4:8"]]
- 0057d1f4 ["CALL", null, ["callee:00c5edc0:8"]]
+ 0057f424 ["INT_ADD", "register:40f0:8", ["const:57f424:8", "const:4:8"]]
+ 0057f424 ["CALL", null, ["callee:00c5edc0:8"]]
- 0057d1f4 bytes ab781b94
+ 0057f424 bytes 677e1b94
~~~


<a id="compare-b5ac4227bf4d2c1f10908f7a5fd2631a"></a>

### [`0057d49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d49c.md) → [`0057f6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f6cc.md) FUN_0057f6cc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b480.md) [`00c5b4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5eda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eda0.md) [`00c5edc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5edc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d49c.md#insn-0057d4b4) · [`0057d4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d49c.md#insn-0057d4c4)
- 新版 [`0057f6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f6cc.md#insn-0057f6e4) · [`0057f6f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f6cc.md#insn-0057f6f4)

~~~diff
- 0057d4b4 ["INT_ADD", "register:40f0:8", ["const:57d4b4:8", "const:4:8"]]
- 0057d4b4 ["CALL", null, ["callee:00c5eda0:8"]]
+ 0057f6e4 ["INT_ADD", "register:40f0:8", ["const:57f6e4:8", "const:4:8"]]
+ 0057f6e4 ["CALL", null, ["callee:00c5eda0:8"]]
- 0057d4b4 bytes f3771b94
+ 0057f6e4 bytes af7d1b94
- 0057d4c4 ["INT_ADD", "register:40f0:8", ["const:57d4c4:8", "const:4:8"]]
- 0057d4c4 ["CALL", null, ["callee:00c5edc0:8"]]
+ 0057f6f4 ["INT_ADD", "register:40f0:8", ["const:57f6f4:8", "const:4:8"]]
+ 0057f6f4 ["CALL", null, ["callee:00c5edc0:8"]]
- 0057d4c4 bytes f7771b94
+ 0057f6f4 bytes b37d1b94
~~~


<a id="compare-4fb1100a36e06084c366810f41cbd63b"></a>

### [`0057d528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d528.md) → [`0057f758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f758.md) FUN_0057f758

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ec50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d528.md#insn-0057d540)
- 新版 [`0057f770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f758.md#insn-0057f770)

~~~diff
- 0057d540 ["INT_ADD", "register:40f0:8", ["const:57d540:8", "const:4:8"]]
- 0057d540 ["CALL", null, ["callee:00c5ec50:8"]]
+ 0057f770 ["INT_ADD", "register:40f0:8", ["const:57f770:8", "const:4:8"]]
+ 0057f770 ["CALL", null, ["callee:00c5ec50:8"]]
- 0057d540 bytes 7c771b94
+ 0057f770 bytes 387d1b94
~~~


<a id="compare-5f5917ca1d2a027577ea0acc344c6cb7"></a>

### [`0057d55c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d55c.md) → [`0057f78c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f78c.md) FUN_0057f78c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5b4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4f0.md) [`00c5b500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b500.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5ee00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee00.md) [`00c5ee10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee10.md) [`00c5ee20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d55c.md#insn-0057d574) · [`0057d588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d55c.md#insn-0057d588) · [`0057d58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d55c.md#insn-0057d58c)
- 新版 [`0057f7a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f78c.md#insn-0057f7a4) · [`0057f7b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f78c.md#insn-0057f7b8) · [`0057f7bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f78c.md#insn-0057f7bc)

~~~diff
- 0057d574 ["INT_ADD", "register:40f0:8", ["const:57d574:8", "const:4:8"]]
- 0057d574 ["CALL", null, ["callee:00c5ee00:8"]]
+ 0057f7a4 ["INT_ADD", "register:40f0:8", ["const:57f7a4:8", "const:4:8"]]
+ 0057f7a4 ["CALL", null, ["callee:00c5ee00:8"]]
- 0057d574 bytes db771b94
+ 0057f7a4 bytes 977d1b94
- 0057d588 ["INT_ADD", "register:40f0:8", ["const:57d588:8", "const:4:8"]]
- 0057d588 ["CALL", null, ["callee:00c5ee10:8"]]
+ 0057f7b8 ["INT_ADD", "register:40f0:8", ["const:57f7b8:8", "const:4:8"]]
+ 0057f7b8 ["CALL", null, ["callee:00c5ee10:8"]]
- 0057d588 bytes da771b94
+ 0057f7b8 bytes 967d1b94
- 0057d58c ["INT_ADD", "register:40f0:8", ["const:57d58c:8", "const:4:8"]]
- 0057d58c ["CALL", null, ["callee:00c5ee20:8"]]
+ 0057f7bc ["INT_ADD", "register:40f0:8", ["const:57f7bc:8", "const:4:8"]]
+ 0057f7bc ["CALL", null, ["callee:00c5ee20:8"]]
- 0057d58c bytes dd771b94
+ 0057f7bc bytes 997d1b94
~~~


<a id="compare-7b53a1a650df21d1c0d5ff0a8abc6d16"></a>

### [`0057d5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d5a4.md) → [`0057f7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f7d4.md) FUN_0057f7d4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4f0.md) [`00c5b510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b510.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5ee10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee10.md) [`00c5ee30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d5a4.md#insn-0057d5c8) · [`0057d5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d5a4.md#insn-0057d5d0) · [`0057d604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d5a4.md#insn-0057d604)
- 新版 [`0057f7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f7d4.md#insn-0057f7f8) · [`0057f800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f7d4.md#insn-0057f800) · [`0057f834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f7d4.md#insn-0057f834)

~~~diff
- 0057d5c8 ["INT_ADD", "register:40f0:8", ["const:57d5c8:8", "const:4:8"]]
- 0057d5c8 ["CALL", null, ["callee:00c5ee10:8"]]
+ 0057f7f8 ["INT_ADD", "register:40f0:8", ["const:57f7f8:8", "const:4:8"]]
+ 0057f7f8 ["CALL", null, ["callee:00c5ee10:8"]]
- 0057d5c8 bytes ca771b94
+ 0057f7f8 bytes 867d1b94
- 0057d5d0 ["INT_ADD", "register:40f0:8", ["const:57d5d0:8", "const:4:8"]]
- 0057d5d0 ["CALL", null, ["callee:00c5ee30:8"]]
+ 0057f800 ["INT_ADD", "register:40f0:8", ["const:57f800:8", "const:4:8"]]
+ 0057f800 ["CALL", null, ["callee:00c5ee30:8"]]
- 0057d5d0 bytes d0771b94
+ 0057f800 bytes 8c7d1b94
- 0057d604 ["INT_ADD", "register:40f0:8", ["const:57d604:8", "const:4:8"]]
- 0057d604 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0057f834 ["INT_ADD", "register:40f0:8", ["const:57f834:8", "const:4:8"]]
+ 0057f834 ["CALL", null, ["callee:00c5cb30:8"]]
- 0057d604 bytes 036f1b94
+ 0057f834 bytes bf741b94
~~~


<a id="compare-9f39322a9b6e077a4ac05f2701c9b4fc"></a>

### [`0057d63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d63c.md) → [`0057f86c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f86c.md) FUN_0057f86c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4f0.md) [`00c5b510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b510.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5ee10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee10.md) [`00c5ee30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d63c.md#insn-0057d660) · [`0057d668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d63c.md#insn-0057d668) · [`0057d690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d63c.md#insn-0057d690)
- 新版 [`0057f890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f86c.md#insn-0057f890) · [`0057f898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f86c.md#insn-0057f898) · [`0057f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f86c.md#insn-0057f8c0)

~~~diff
- 0057d660 ["INT_ADD", "register:40f0:8", ["const:57d660:8", "const:4:8"]]
- 0057d660 ["CALL", null, ["callee:00c5ee10:8"]]
+ 0057f890 ["INT_ADD", "register:40f0:8", ["const:57f890:8", "const:4:8"]]
+ 0057f890 ["CALL", null, ["callee:00c5ee10:8"]]
- 0057d660 bytes a4771b94
+ 0057f890 bytes 607d1b94
- 0057d668 ["INT_ADD", "register:40f0:8", ["const:57d668:8", "const:4:8"]]
- 0057d668 ["CALL", null, ["callee:00c5ee30:8"]]
+ 0057f898 ["INT_ADD", "register:40f0:8", ["const:57f898:8", "const:4:8"]]
+ 0057f898 ["CALL", null, ["callee:00c5ee30:8"]]
- 0057d668 bytes aa771b94
+ 0057f898 bytes 667d1b94
- 0057d690 ["INT_ADD", "register:40f0:8", ["const:57d690:8", "const:4:8"]]
- 0057d690 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0057f8c0 ["INT_ADD", "register:40f0:8", ["const:57f8c0:8", "const:4:8"]]
+ 0057f8c0 ["CALL", null, ["callee:00c5cb30:8"]]
- 0057d690 bytes e06e1b94
+ 0057f8c0 bytes 9c741b94
~~~


<a id="compare-afb89a5205d17b93b63fb04b9309bbbf"></a>

### [`0057d78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d78c.md) → [`0057f9bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f9bc.md) FUN_0057f9bc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d78c.md#insn-0057d7b4) · [`0057d7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d78c.md#insn-0057d7c8)
- 新版 [`0057f9e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f9bc.md#insn-0057f9e4) · [`0057f9f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f9bc.md#insn-0057f9f8)

~~~diff
- 0057d7b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057d7b4 ["INT_ADD", "register:40f0:8", ["const:57d7b4:8", "const:4:8"]]
- 0057d7b4 ["CALLIND", null, ["register:0:8"]]
+ 0057f9e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057f9e4 ["INT_ADD", "register:40f0:8", ["const:57f9e4:8", "const:4:8"]]
+ 0057f9e4 ["CALLIND", null, ["register:0:8"]]
- 0057d7b4 bytes 00013fd6
+ 0057f9e4 bytes 00013fd6
- 0057d7c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057d7c8 ["INT_ADD", "register:40f0:8", ["const:57d7c8:8", "const:4:8"]]
- 0057d7c8 ["CALLIND", null, ["register:0:8"]]
+ 0057f9f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057f9f8 ["INT_ADD", "register:40f0:8", ["const:57f9f8:8", "const:4:8"]]
+ 0057f9f8 ["CALLIND", null, ["register:0:8"]]
- 0057d7c8 bytes 00013fd6
+ 0057f9f8 bytes 00013fd6
~~~


<a id="compare-dcda7070b67c6cdaefd00a5bc32b6bab"></a>

### [`0057da54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057da54.md) → [`0057fc84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057fc84.md) FUN_0057fc84

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ecb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057da64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057da54.md#insn-0057da64)
- 新版 [`0057fc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057fc84.md#insn-0057fc94)

~~~diff
- 0057da64 ["INT_ADD", "register:40f0:8", ["const:57da64:8", "const:4:8"]]
- 0057da64 ["CALL", null, ["callee:00c5ecb0:8"]]
+ 0057fc94 ["INT_ADD", "register:40f0:8", ["const:57fc94:8", "const:4:8"]]
+ 0057fc94 ["CALL", null, ["callee:00c5ecb0:8"]]
- 0057da64 bytes 4b761b94
+ 0057fc94 bytes 077c1b94
~~~


<a id="compare-dc00e9120d7df5618c86c8960196353e"></a>

### [`0057da78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057da78.md) → [`0057fca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057fca8.md) FUN_0057fca8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b530.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ee50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057da94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057da78.md#insn-0057da94)
- 新版 [`0057fcc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057fca8.md#insn-0057fcc4)

~~~diff
- 0057da94 ["INT_ADD", "register:40f0:8", ["const:57da94:8", "const:4:8"]]
- 0057da94 ["CALL", null, ["callee:00c5ee50:8"]]
+ 0057fcc4 ["INT_ADD", "register:40f0:8", ["const:57fcc4:8", "const:4:8"]]
+ 0057fcc4 ["CALL", null, ["callee:00c5ee50:8"]]
- 0057da94 bytes a7761b94
+ 0057fcc4 bytes 637c1b94
~~~


<a id="compare-968bc3858480c208ab2ca5cfc20761e8"></a>

### [`0057db34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057db34.md) → [`0057fd64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057fd64.md) FUN_0057fd64

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ee70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057db70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057db34.md#insn-0057db70)
- 新版 [`0057fda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057fd64.md#insn-0057fda0)

~~~diff
- 0057db70 ["INT_ADD", "register:40f0:8", ["const:57db70:8", "const:4:8"]]
- 0057db70 ["CALL", null, ["callee:00c5ee70:8"]]
+ 0057fda0 ["INT_ADD", "register:40f0:8", ["const:57fda0:8", "const:4:8"]]
+ 0057fda0 ["CALL", null, ["callee:00c5ee70:8"]]
- 0057db70 bytes 78761b94
+ 0057fda0 bytes 347c1b94
~~~


<a id="compare-146836f07796950026bbddb401cc924c"></a>

### [`0057db90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057db90.md) → [`0057fdc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057fdc0.md) FUN_0057fdc0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057dbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057db90.md#insn-0057dbb8)
- 新版 [`0057fde8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057fdc0.md#insn-0057fde8)

~~~diff
- 0057dbb8 ["COPY", "register:0:8", ["register:4048:8"]]
- 0057dbb8 ["INT_ADD", "register:40f0:8", ["const:57dbb8:8", "const:4:8"]]
- 0057dbb8 ["CALLIND", null, ["register:0:8"]]
+ 0057fde8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0057fde8 ["INT_ADD", "register:40f0:8", ["const:57fde8:8", "const:4:8"]]
+ 0057fde8 ["CALLIND", null, ["register:0:8"]]
- 0057dbb8 bytes 20013fd6
+ 0057fde8 bytes 20013fd6
~~~


<a id="compare-3a24f528f1c5aac1c1b107b6aef5226b"></a>

### [`0057dbe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dbe4.md) → [`0057fe14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057fe14.md) FUN_0057fe14

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ee70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057dc14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dbe4.md#insn-0057dc14) · [`0057dc38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dbe4.md#insn-0057dc38) · [`0057dc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dbe4.md#insn-0057dc48)
- 新版 [`0057fe44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057fe14.md#insn-0057fe44) · [`0057fe68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057fe14.md#insn-0057fe68) · [`0057fe78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057fe14.md#insn-0057fe78)

~~~diff
- 0057dc14 ["COPY", "register:0:8", ["register:4048:8"]]
- 0057dc14 ["INT_ADD", "register:40f0:8", ["const:57dc14:8", "const:4:8"]]
- 0057dc14 ["CALLIND", null, ["register:0:8"]]
+ 0057fe44 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0057fe44 ["INT_ADD", "register:40f0:8", ["const:57fe44:8", "const:4:8"]]
+ 0057fe44 ["CALLIND", null, ["register:0:8"]]
- 0057dc14 bytes 20013fd6
+ 0057fe44 bytes 20013fd6
- 0057dc38 ["COPY", "register:0:8", ["register:4048:8"]]
- 0057dc38 ["INT_ADD", "register:40f0:8", ["const:57dc38:8", "const:4:8"]]
- 0057dc38 ["CALLIND", null, ["register:0:8"]]
+ 0057fe68 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0057fe68 ["INT_ADD", "register:40f0:8", ["const:57fe68:8", "const:4:8"]]
+ 0057fe68 ["CALLIND", null, ["register:0:8"]]
- 0057dc38 bytes 20013fd6
+ 0057fe68 bytes 20013fd6
- 0057dc48 ["INT_ADD", "register:40f0:8", ["const:57dc48:8", "const:4:8"]]
- 0057dc48 ["CALL", null, ["callee:00c5ee70:8"]]
+ 0057fe78 ["INT_ADD", "register:40f0:8", ["const:57fe78:8", "const:4:8"]]
+ 0057fe78 ["CALL", null, ["callee:00c5ee70:8"]]
- 0057dc48 bytes 42761b94
+ 0057fe78 bytes fe7b1b94
~~~


<a id="compare-e676cf8bdada343571538702f7cf5423"></a>

### [`0057dc74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dc74.md) → [`0057fea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057fea4.md) FUN_0057fea4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ee10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057dc94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dc74.md#insn-0057dc94)
- 新版 [`0057fec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057fea4.md#insn-0057fec4)

~~~diff
- 0057dc94 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057dc94 ["INT_ADD", "register:40f0:8", ["const:57dc94:8", "const:4:8"]]
- 0057dc94 ["CALLIND", null, ["register:0:8"]]
+ 0057fec4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057fec4 ["INT_ADD", "register:40f0:8", ["const:57fec4:8", "const:4:8"]]
+ 0057fec4 ["CALLIND", null, ["register:0:8"]]
- 0057dc94 bytes 00013fd6
+ 0057fec4 bytes 00013fd6
~~~


<a id="compare-1155b14fdc8edf9b9319f9a518ae896a"></a>

### [`0057dcc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dcc4.md) → [`0057fef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057fef4.md) FUN_0057fef4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ee10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057dce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dcc4.md#insn-0057dce8)
- 新版 [`0057ff18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057fef4.md#insn-0057ff18)

~~~diff
- 0057dce8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057dce8 ["INT_ADD", "register:40f0:8", ["const:57dce8:8", "const:4:8"]]
- 0057dce8 ["CALLIND", null, ["register:0:8"]]
+ 0057ff18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057ff18 ["INT_ADD", "register:40f0:8", ["const:57ff18:8", "const:4:8"]]
+ 0057ff18 ["CALLIND", null, ["register:0:8"]]
- 0057dce8 bytes 00013fd6
+ 0057ff18 bytes 00013fd6
~~~


<a id="compare-b7ad0885c840d6e6c9a0a91ef6ed8831"></a>

### [`0057e044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e044.md) → [`00580274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/00580274.md) FUN_00580274

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5b560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b560.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5ee80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057e06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e044.md#insn-0057e06c) · [`0057e0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e044.md#insn-0057e0e0) · [`0057e100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e044.md#insn-0057e100)
- 新版 [`0058029c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/00580274.md#insn-0058029c) · [`00580310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/00580274.md#insn-00580310) · [`00580330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/00580274.md#insn-00580330)

~~~diff
- 0057e06c ["INT_ADD", "register:40f0:8", ["const:57e06c:8", "const:4:8"]]
- 0057e06c ["CALL", null, ["callee:00c5ee80:8"]]
+ 0058029c ["INT_ADD", "register:40f0:8", ["const:58029c:8", "const:4:8"]]
+ 0058029c ["CALL", null, ["callee:00c5ee80:8"]]
- 0057e06c bytes 3d751b94
+ 0058029c bytes f97a1b94
- 0057e0e0 ["INT_ADD", "register:40f0:8", ["const:57e0e0:8", "const:4:8"]]
- 0057e0e0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00580310 ["INT_ADD", "register:40f0:8", ["const:580310:8", "const:4:8"]]
+ 00580310 ["CALL", null, ["callee:00c5cae0:8"]]
- 0057e0e0 bytes 386c1b94
+ 00580310 bytes f4711b94
- 0057e100 ["INT_ADD", "register:40f0:8", ["const:57e100:8", "const:4:8"]]
- 0057e100 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00580330 ["INT_ADD", "register:40f0:8", ["const:580330:8", "const:4:8"]]
+ 00580330 ["CALL", null, ["callee:00c5cb90:8"]]
- 0057e100 bytes 5c6c1b94
+ 00580330 bytes 18721b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-709dd3b4958b94a09a4c8475ebddbb4d"></a>

### [`0057e158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e158.md) → [`00580388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/00580388.md) FUN_00580388

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00580814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580814.md) · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 1件 [`00582a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/00582a44.md) · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057e174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e158.md#insn-0057e174)
- 新版 [`005803a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/00580388.md#insn-005803a4)

~~~diff
- 0057e174 ["INT_ADD", "register:40f0:8", ["const:57e174:8", "const:4:8"]]
- 0057e174 ["CALL", null, ["callee:00c58920:8"]]
+ 005803a4 ["INT_ADD", "register:40f0:8", ["const:5803a4:8", "const:4:8"]]
+ 005803a4 ["CALL", null, ["callee:00c58920:8"]]
- 0057e174 bytes 9f5b1b94
+ 005803a4 bytes 5f611b94
~~~


<a id="compare-927016a85fadf4a8e03b4ace716d110c"></a>

### [`0057e3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e3b0.md) → [`005805e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/005805e0.md) FUN_005805e0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057e3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e3b0.md#insn-0057e3cc) · [`0057e3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e3b0.md#insn-0057e3ec)
- 新版 [`005805fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/005805e0.md#insn-005805fc) · [`0058061c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/005805e0.md#insn-0058061c)

~~~diff
- 0057e3cc ["INT_ADD", "register:40f0:8", ["const:57e3cc:8", "const:4:8"]]
- 0057e3cc ["CALL", null, ["callee:00c58950:8"]]
+ 005805fc ["INT_ADD", "register:40f0:8", ["const:5805fc:8", "const:4:8"]]
+ 005805fc ["CALL", null, ["callee:00c58950:8"]]
- 0057e3cc bytes 155b1b94
+ 005805fc bytes d5601b94
- 0057e3ec ["COPY", "register:0:8", ["register:4040:8"]]
- 0057e3ec ["INT_ADD", "register:40f0:8", ["const:57e3ec:8", "const:4:8"]]
- 0057e3ec ["CALLIND", null, ["register:0:8"]]
+ 0058061c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058061c ["INT_ADD", "register:40f0:8", ["const:58061c:8", "const:4:8"]]
+ 0058061c ["CALLIND", null, ["register:0:8"]]
- 0057e3ec bytes 00013fd6
+ 0058061c bytes 00013fd6
~~~


<a id="compare-c65399aed9fb159898f19da62268ed00"></a>

### [`0057e758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e758.md) → [`00580988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/00580988.md) FUN_00580988

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00550f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f8c.md) · 呼出先 1件 [`00c5b580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b580.md)
- 新版 呼出元 1件 [`005531bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005531bc.md) · 呼出先 1件 [`00c5eea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eea0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057e774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e758.md#insn-0057e774)
- 新版 [`005809a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/00580988.md#insn-005809a4)

~~~diff
- 0057e774 ["INT_ADD", "register:40f0:8", ["const:57e774:8", "const:4:8"]]
- 0057e774 ["CALL", null, ["callee:00c5eea0:8"]]
+ 005809a4 ["INT_ADD", "register:40f0:8", ["const:5809a4:8", "const:4:8"]]
+ 005809a4 ["CALL", null, ["callee:00c5eea0:8"]]
- 0057e774 bytes 83731b94
+ 005809a4 bytes 3f791b94
~~~


<a id="compare-3aa008ce4a11d3346503a6cb5b4a95f7"></a>

### [`0057e788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e788.md) → [`005809b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/005809b8.md) FUN_005809b8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f90.md) · 呼出先 5件 [`00550f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f14.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5ab90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab90.md)
- 新版 呼出元 1件 [`005531c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005531c0.md) · 呼出先 5件 [`00553144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553144.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e4b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e4b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057e7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e788.md#insn-0057e7c0) · [`0057e7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e788.md#insn-0057e7d4) · [`0057e7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e788.md#insn-0057e7f0)
- 新版 [`005809f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/005809b8.md#insn-005809f0) · [`00580a04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/005809b8.md#insn-00580a04) · [`00580a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/005809b8.md#insn-00580a20)

~~~diff
- 0057e7c0 ["INT_ADD", "register:40f0:8", ["const:57e7c0:8", "const:4:8"]]
- 0057e7c0 ["CALL", null, ["callee:00c5e4b0:8"]]
+ 005809f0 ["INT_ADD", "register:40f0:8", ["const:5809f0:8", "const:4:8"]]
+ 005809f0 ["CALL", null, ["callee:00c5e4b0:8"]]
- 0057e7c0 bytes f4701b94
+ 005809f0 bytes b0761b94
- 0057e7d4 ["INT_ADD", "register:40f0:8", ["const:57e7d4:8", "const:4:8"]]
- 0057e7d4 ["CALL", null, ["callee:00553144:8"]]
+ 00580a04 ["INT_ADD", "register:40f0:8", ["const:580a04:8", "const:4:8"]]
+ 00580a04 ["CALL", null, ["callee:00553144:8"]]
- 0057e7d4 bytes d049ff97
+ 00580a04 bytes d049ff97
- 0057e7f0 ["INT_ADD", "register:40f0:8", ["const:57e7f0:8", "const:4:8"]]
- 0057e7f0 ["CALL", null, ["callee:00c58950:8"]]
+ 00580a20 ["INT_ADD", "register:40f0:8", ["const:580a20:8", "const:4:8"]]
+ 00580a20 ["CALL", null, ["callee:00c58950:8"]]
- 0057e7f0 bytes 0c5a1b94
+ 00580a20 bytes cc5f1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c5e77e75d62c5758a020a964a5f6f08"></a>

### [`0057eefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057eefc.md) → [`0058112c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/0058112c.md) FUN_0058112c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00550fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550fa0.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5ab90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab90.md)
- 新版 呼出元 1件 [`005531d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005531d0.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e4b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e4b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057ef2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057eefc.md#insn-0057ef2c) · [`0057ef5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057eefc.md#insn-0057ef5c)
- 新版 [`0058115c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/0058112c.md#insn-0058115c) · [`0058118c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/0058112c.md#insn-0058118c)

~~~diff
- 0057ef2c ["INT_ADD", "register:40f0:8", ["const:57ef2c:8", "const:4:8"]]
- 0057ef2c ["CALL", null, ["callee:00c5e4b0:8"]]
+ 0058115c ["INT_ADD", "register:40f0:8", ["const:58115c:8", "const:4:8"]]
+ 0058115c ["CALL", null, ["callee:00c5e4b0:8"]]
- 0057ef2c bytes 196f1b94
+ 0058115c bytes d5741b94
- 0057ef5c ["INT_ADD", "register:40f0:8", ["const:57ef5c:8", "const:4:8"]]
- 0057ef5c ["CALL", null, ["callee:00c5cb30:8"]]
+ 0058118c ["INT_ADD", "register:40f0:8", ["const:58118c:8", "const:4:8"]]
+ 0058118c ["CALL", null, ["callee:00c5cb30:8"]]
- 0057ef5c bytes ad681b94
+ 0058118c bytes 696e1b94
~~~


<a id="compare-198708902985bc2dcb0daaad97fddc50"></a>

### [`0057ef64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057ef64.md) → [`00581194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/00581194.md) FUN_00581194

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0055109c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/0055109c.md) · 呼出先 1件 [`00c5b590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b590.md)
- 新版 呼出元 1件 [`005532cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005532cc.md) · 呼出先 1件 [`00c5eeb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eeb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057ef7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057ef64.md#insn-0057ef7c)
- 新版 [`005811ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/00581194.md#insn-005811ac)

~~~diff
- 0057ef7c ["INT_ADD", "register:40f0:8", ["const:57ef7c:8", "const:4:8"]]
- 0057ef7c ["CALL", null, ["callee:00c5eeb0:8"]]
+ 005811ac ["INT_ADD", "register:40f0:8", ["const:5811ac:8", "const:4:8"]]
+ 005811ac ["CALL", null, ["callee:00c5eeb0:8"]]
- 0057ef7c bytes 85711b94
+ 005811ac bytes 41771b94
~~~


<a id="compare-92c3c575fbc4c39d5d3b0d873958f09a"></a>

### [`0057ef90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057ef90.md) → [`005811c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/005811c0.md) FUN_005811c0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005510a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005510a0.md) · 呼出先 1件 [`00c5b5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b5c0.md)
- 新版 呼出元 1件 [`005532d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005532d0.md) · 呼出先 1件 [`00c5eee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eee0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057efb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057ef90.md#insn-0057efb8)
- 新版 [`005811e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/005811c0.md#insn-005811e8)

~~~diff
- 0057efb8 ["INT_ADD", "register:40f0:8", ["const:57efb8:8", "const:4:8"]]
- 0057efb8 ["CALL", null, ["callee:00c5eee0:8"]]
+ 005811e8 ["INT_ADD", "register:40f0:8", ["const:5811e8:8", "const:4:8"]]
+ 005811e8 ["CALL", null, ["callee:00c5eee0:8"]]
- 0057efb8 bytes 82711b94
+ 005811e8 bytes 3e771b94
~~~


<a id="compare-5b485728bc6a66f42a25e706a321521b"></a>

### [`0057efcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057efcc.md) → [`005811fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/005811fc.md) FUN_005811fc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005510a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005510a4.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b5d0.md)
- 新版 呼出元 1件 [`005532d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005532d4.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5eef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eef0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057effc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057efcc.md#insn-0057effc) · [`0057f034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057efcc.md#insn-0057f034)
- 新版 [`0058122c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/005811fc.md#insn-0058122c) · [`00581264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/005811fc.md#insn-00581264)

~~~diff
- 0057effc ["INT_ADD", "register:40f0:8", ["const:57effc:8", "const:4:8"]]
- 0057effc ["CALL", null, ["callee:00c5eef0:8"]]
+ 0058122c ["INT_ADD", "register:40f0:8", ["const:58122c:8", "const:4:8"]]
+ 0058122c ["CALL", null, ["callee:00c5eef0:8"]]
- 0057effc bytes 75711b94
+ 0058122c bytes 31771b94
- 0057f034 ["INT_ADD", "register:40f0:8", ["const:57f034:8", "const:4:8"]]
- 0057f034 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00581264 ["INT_ADD", "register:40f0:8", ["const:581264:8", "const:4:8"]]
+ 00581264 ["CALL", null, ["callee:00c5cb30:8"]]
- 0057f034 bytes 77681b94
+ 00581264 bytes 336e1b94
~~~


<a id="compare-30be031b787d822f87a8be38e32f942f"></a>

### [`0057f03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f03c.md) → [`0058126c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/0058126c.md) FUN_0058126c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00555604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555604.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00557834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557834.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057f04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f03c.md#insn-0057f04c)
- 新版 [`0058127c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/0058126c.md#insn-0058127c)

~~~diff
- 0057f04c ["INT_ADD", "register:40f0:8", ["const:57f04c:8", "const:4:8"]]
- 0057f04c ["CALL", null, ["callee:00557834:8"]]
+ 0058127c ["INT_ADD", "register:40f0:8", ["const:58127c:8", "const:4:8"]]
+ 0058127c ["CALL", null, ["callee:00557834:8"]]
- 0057f04c bytes 6e59ff97
+ 0058127c bytes 6e59ff97
~~~


<a id="compare-6909aeeda7b31b3b5b20ac76bf8918ec"></a>

### [`00580090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580090.md) → [`005822c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/005822c0.md) FUN_005822c0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0055560c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/0055560c.md) · 呼出先 3件 [`0057fe7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fe7c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0055783c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/0055783c.md) · 呼出先 3件 [`005820ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/005820ac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005800b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580090.md#insn-005800b4) · [`005800c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580090.md#insn-005800c4) · [`00580114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580090.md#insn-00580114)
- 新版 [`005822e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/005822c0.md#insn-005822e4) · [`005822f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/005822c0.md#insn-005822f4) · [`00582344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/005822c0.md#insn-00582344)

~~~diff
- 005800b4 ["INT_ADD", "register:40f0:8", ["const:5800b4:8", "const:4:8"]]
- 005800b4 ["CALL", null, ["callee:005820ac:8"]]
+ 005822e4 ["INT_ADD", "register:40f0:8", ["const:5822e4:8", "const:4:8"]]
+ 005822e4 ["CALL", null, ["callee:005820ac:8"]]
- 005800b4 bytes 72ffff97
+ 005822e4 bytes 72ffff97
- 005800c4 ["INT_ADD", "register:40f0:8", ["const:5800c4:8", "const:4:8"]]
- 005800c4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005822f4 ["INT_ADD", "register:40f0:8", ["const:5822f4:8", "const:4:8"]]
+ 005822f4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005800c4 bytes 47641b94
+ 005822f4 bytes 036a1b94
- 00580114 ["INT_ADD", "register:40f0:8", ["const:580114:8", "const:4:8"]]
- 00580114 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00582344 ["INT_ADD", "register:40f0:8", ["const:582344:8", "const:4:8"]]
+ 00582344 ["CALL", null, ["callee:00c5cb30:8"]]
- 00580114 bytes 3f641b94
+ 00582344 bytes fb691b94
~~~


<a id="compare-caee3c70b154952260afc0cd635ea758"></a>

### [`0058026c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/0058026c.md) → [`0058249c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/0058249c.md) FUN_0058249c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00555618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555618.md) · 呼出先 3件 [`0057fe7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fe7c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00557848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557848.md) · 呼出先 3件 [`005820ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/005820ac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005802ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/0058026c.md#insn-005802ac) · [`005802bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/0058026c.md#insn-005802bc) · [`0058030c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/0058026c.md#insn-0058030c)
- 新版 [`005824dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/0058249c.md#insn-005824dc) · [`005824ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/0058249c.md#insn-005824ec) · [`0058253c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/0058249c.md#insn-0058253c)

~~~diff
- 005802ac ["INT_ADD", "register:40f0:8", ["const:5802ac:8", "const:4:8"]]
- 005802ac ["CALL", null, ["callee:005820ac:8"]]
+ 005824dc ["INT_ADD", "register:40f0:8", ["const:5824dc:8", "const:4:8"]]
+ 005824dc ["CALL", null, ["callee:005820ac:8"]]
- 005802ac bytes f4feff97
+ 005824dc bytes f4feff97
- 005802bc ["INT_ADD", "register:40f0:8", ["const:5802bc:8", "const:4:8"]]
- 005802bc ["CALL", null, ["callee:00c5cb00:8"]]
+ 005824ec ["INT_ADD", "register:40f0:8", ["const:5824ec:8", "const:4:8"]]
+ 005824ec ["CALL", null, ["callee:00c5cb00:8"]]
- 005802bc bytes c9631b94
+ 005824ec bytes 85691b94
- 0058030c ["INT_ADD", "register:40f0:8", ["const:58030c:8", "const:4:8"]]
- 0058030c ["CALL", null, ["callee:00c5cb30:8"]]
+ 0058253c ["INT_ADD", "register:40f0:8", ["const:58253c:8", "const:4:8"]]
+ 0058253c ["CALL", null, ["callee:00c5cb30:8"]]
- 0058030c bytes c1631b94
+ 0058253c bytes 7d691b94
~~~


<a id="compare-a0d2951dbf9524405ca2c00b917f5e95"></a>

### [`00580b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580b58.md) → [`00582d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/00582d88.md) FUN_00582d88

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00580b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580b58.md#insn-00580b74) · [`00580b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580b58.md#insn-00580b94)
- 新版 [`00582da4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/00582d88.md#insn-00582da4) · [`00582dc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/00582d88.md#insn-00582dc4)

~~~diff
- 00580b74 ["INT_ADD", "register:40f0:8", ["const:580b74:8", "const:4:8"]]
- 00580b74 ["CALL", null, ["callee:00c58950:8"]]
+ 00582da4 ["INT_ADD", "register:40f0:8", ["const:582da4:8", "const:4:8"]]
+ 00582da4 ["CALL", null, ["callee:00c58950:8"]]
- 00580b74 bytes 2b511b94
+ 00582da4 bytes eb561b94
- 00580b94 ["COPY", "register:0:8", ["register:4040:8"]]
- 00580b94 ["INT_ADD", "register:40f0:8", ["const:580b94:8", "const:4:8"]]
- 00580b94 ["CALLIND", null, ["register:0:8"]]
+ 00582dc4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00582dc4 ["INT_ADD", "register:40f0:8", ["const:582dc4:8", "const:4:8"]]
+ 00582dc4 ["CALLIND", null, ["register:0:8"]]
- 00580b94 bytes 00013fd6
+ 00582dc4 bytes 00013fd6
~~~


<a id="compare-358348c8b1be3cc15ed8f5845d8d2574"></a>

### [`00580ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580ba8.md) → [`00582dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/00582dd8.md) FUN_00582dd8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00580bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580ba8.md#insn-00580bc4) · [`00580be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580ba8.md#insn-00580be4)
- 新版 [`00582df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/00582dd8.md#insn-00582df4) · [`00582e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/00582dd8.md#insn-00582e14)

~~~diff
- 00580bc4 ["INT_ADD", "register:40f0:8", ["const:580bc4:8", "const:4:8"]]
- 00580bc4 ["CALL", null, ["callee:00c58950:8"]]
+ 00582df4 ["INT_ADD", "register:40f0:8", ["const:582df4:8", "const:4:8"]]
+ 00582df4 ["CALL", null, ["callee:00c58950:8"]]
- 00580bc4 bytes 17511b94
+ 00582df4 bytes d7561b94
- 00580be4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00580be4 ["INT_ADD", "register:40f0:8", ["const:580be4:8", "const:4:8"]]
- 00580be4 ["CALLIND", null, ["register:0:8"]]
+ 00582e14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00582e14 ["INT_ADD", "register:40f0:8", ["const:582e14:8", "const:4:8"]]
+ 00582e14 ["CALLIND", null, ["register:0:8"]]
- 00580be4 bytes 00013fd6
+ 00582e14 bytes 00013fd6
~~~


<a id="compare-ed0d0d1a31b2078fa9ccdb0c92001816"></a>

### [`00580df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580df8.md) → [`00583028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/00583028.md) FUN_00583028

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005607c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607c8.md) · 呼出先 2件 [`00c59ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ed0.md) [`00c59f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f00.md)
- 新版 呼出元 1件 [`005629f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/005629f8.md) · 呼出先 2件 [`00c5d7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d7f0.md) [`00c5d820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d820.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00580e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580df8.md#insn-00580e24) · [`00580e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580df8.md#insn-00580e38) · [`00580e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580df8.md#insn-00580e50)
- 新版 [`00583054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/00583028.md#insn-00583054) · [`00583068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/00583028.md#insn-00583068) · [`00583080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/00583028.md#insn-00583080)

~~~diff
- 00580e24 ["COPY", "register:0:8", ["register:4040:8"]]
- 00580e24 ["INT_ADD", "register:40f0:8", ["const:580e24:8", "const:4:8"]]
- 00580e24 ["CALLIND", null, ["register:0:8"]]
+ 00583054 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00583054 ["INT_ADD", "register:40f0:8", ["const:583054:8", "const:4:8"]]
+ 00583054 ["CALLIND", null, ["register:0:8"]]
- 00580e24 bytes 00013fd6
+ 00583054 bytes 00013fd6
- 00580e38 ["COPY", "register:0:8", ["register:4040:8"]]
- 00580e38 ["INT_ADD", "register:40f0:8", ["const:580e38:8", "const:4:8"]]
- 00580e38 ["CALLIND", null, ["register:0:8"]]
+ 00583068 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00583068 ["INT_ADD", "register:40f0:8", ["const:583068:8", "const:4:8"]]
+ 00583068 ["CALLIND", null, ["register:0:8"]]
- 00580e38 bytes 00013fd6
+ 00583068 bytes 00013fd6
- 00580e50 ["COPY", "register:0:8", ["register:4048:8"]]
- 00580e50 ["INT_ADD", "register:40f0:8", ["const:580e50:8", "const:4:8"]]
- 00580e50 ["CALLIND", null, ["register:0:8"]]
+ 00583080 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00583080 ["INT_ADD", "register:40f0:8", ["const:583080:8", "const:4:8"]]
+ 00583080 ["CALLIND", null, ["register:0:8"]]
- 00580e50 bytes 20013fd6
+ 00583080 bytes 20013fd6
~~~


<a id="compare-0dcc3569dec32c06c74e878aacfa6d98"></a>

### [`00581318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581318.md) → [`00583548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/00583548.md) FUN_00583548

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00581334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581318.md#insn-00581334) · [`00581354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581318.md#insn-00581354)
- 新版 [`00583564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/00583548.md#insn-00583564) · [`00583584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/00583548.md#insn-00583584)

~~~diff
- 00581334 ["INT_ADD", "register:40f0:8", ["const:581334:8", "const:4:8"]]
- 00581334 ["CALL", null, ["callee:00c58950:8"]]
+ 00583564 ["INT_ADD", "register:40f0:8", ["const:583564:8", "const:4:8"]]
+ 00583564 ["CALL", null, ["callee:00c58950:8"]]
- 00581334 bytes 3b4f1b94
+ 00583564 bytes fb541b94
- 00581354 ["COPY", "register:0:8", ["register:4040:8"]]
- 00581354 ["INT_ADD", "register:40f0:8", ["const:581354:8", "const:4:8"]]
- 00581354 ["CALLIND", null, ["register:0:8"]]
+ 00583584 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00583584 ["INT_ADD", "register:40f0:8", ["const:583584:8", "const:4:8"]]
+ 00583584 ["CALLIND", null, ["register:0:8"]]
- 00581354 bytes 00013fd6
+ 00583584 bytes 00013fd6
~~~


<a id="compare-65c2a9604c8edc838c80a48455720e63"></a>

### [`00581368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581368.md) → [`00583598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/00583598.md) FUN_00583598

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00581384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581368.md#insn-00581384) · [`005813a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581368.md#insn-005813a4)
- 新版 [`005835b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/00583598.md#insn-005835b4) · [`005835d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/00583598.md#insn-005835d4)

~~~diff
- 00581384 ["INT_ADD", "register:40f0:8", ["const:581384:8", "const:4:8"]]
- 00581384 ["CALL", null, ["callee:00c58950:8"]]
+ 005835b4 ["INT_ADD", "register:40f0:8", ["const:5835b4:8", "const:4:8"]]
+ 005835b4 ["CALL", null, ["callee:00c58950:8"]]
- 00581384 bytes 274f1b94
+ 005835b4 bytes e7541b94
- 005813a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 005813a4 ["INT_ADD", "register:40f0:8", ["const:5813a4:8", "const:4:8"]]
- 005813a4 ["CALLIND", null, ["register:0:8"]]
+ 005835d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005835d4 ["INT_ADD", "register:40f0:8", ["const:5835d4:8", "const:4:8"]]
+ 005835d4 ["CALLIND", null, ["register:0:8"]]
- 005813a4 bytes 00013fd6
+ 005835d4 bytes 00013fd6
~~~


<a id="compare-1833dd684f2bd1b528497fb271722842"></a>

### [`00581f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581f68.md) → [`00584198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584198.md) FUN_00584198

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005607d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607d4.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59390.md) [`00c59930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59930.md)
- 新版 呼出元 1件 [`00562a04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562a04.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5ccb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ccb0.md) [`00c5d250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d250.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00581fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581f68.md#insn-00581fe4) · [`005820a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581f68.md#insn-005820a4) · [`005820b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581f68.md#insn-005820b0)
- 新版 [`00584214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584198.md#insn-00584214) · [`005842d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584198.md#insn-005842d4) · [`005842e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584198.md#insn-005842e0)

~~~diff
- 00581fe4 ["INT_ADD", "register:40f0:8", ["const:581fe4:8", "const:4:8"]]
- 00581fe4 ["CALL", null, ["callee:00c5d250:8"]]
+ 00584214 ["INT_ADD", "register:40f0:8", ["const:584214:8", "const:4:8"]]
+ 00584214 ["CALL", null, ["callee:00c5d250:8"]]
- 00581fe4 bytes 535e1b94
+ 00584214 bytes 0f641b94
- 005820a4 ["INT_ADD", "register:40f0:8", ["const:5820a4:8", "const:4:8"]]
- 005820a4 ["CALL", null, ["callee:00c5ccb0:8"]]
+ 005842d4 ["INT_ADD", "register:40f0:8", ["const:5842d4:8", "const:4:8"]]
+ 005842d4 ["CALL", null, ["callee:00c5ccb0:8"]]
- 005820a4 bytes bb5c1b94
+ 005842d4 bytes 77621b94
- 005820b0 ["INT_ADD", "register:40f0:8", ["const:5820b0:8", "const:4:8"]]
- 005820b0 ["CALL", null, ["callee:00c5d250:8"]]
+ 005842e0 ["INT_ADD", "register:40f0:8", ["const:5842e0:8", "const:4:8"]]
+ 005842e0 ["CALL", null, ["callee:00c5d250:8"]]
- 005820b0 bytes 205e1b94
+ 005842e0 bytes dc631b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7062c884128cf964478627edd49ab824"></a>

### [`005822a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005822a4.md) → [`005844d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/005844d4.md) FUN_005844d4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005822c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005822a4.md#insn-005822c4)
- 新版 [`005844f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/005844d4.md#insn-005844f4)

~~~diff
- 005822c4 ["COPY", "register:0:8", ["register:4050:8"]]
- 005822c4 ["INT_ADD", "register:40f0:8", ["const:5822c4:8", "const:4:8"]]
- 005822c4 ["CALLIND", null, ["register:0:8"]]
+ 005844f4 ["COPY", "register:0:8", ["register:4050:8"]]
+ 005844f4 ["INT_ADD", "register:40f0:8", ["const:5844f4:8", "const:4:8"]]
+ 005844f4 ["CALLIND", null, ["register:0:8"]]
- 005822c4 bytes 40013fd6
+ 005844f4 bytes 40013fd6
~~~


<a id="compare-d6a693f7393485cb9c4d646f15a2124c"></a>

### [`00582ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ea8.md) → [`005850d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/005850d8.md) FUN_005850d8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0059797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059797c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 6件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00599bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00582ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ea8.md#insn-00582ee0) · [`00582efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ea8.md#insn-00582efc) · [`00582f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ea8.md#insn-00582f18)
- 新版 [`00585110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/005850d8.md#insn-00585110) · [`0058512c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/005850d8.md#insn-0058512c) · [`00585148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/005850d8.md#insn-00585148)

~~~diff
- 00582ee0 ["COPY", "register:0:8", ["register:4048:8"]]
- 00582ee0 ["INT_ADD", "register:40f0:8", ["const:582ee0:8", "const:4:8"]]
- 00582ee0 ["CALLIND", null, ["register:0:8"]]
+ 00585110 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00585110 ["INT_ADD", "register:40f0:8", ["const:585110:8", "const:4:8"]]
+ 00585110 ["CALLIND", null, ["register:0:8"]]
- 00582ee0 bytes 20013fd6
+ 00585110 bytes 20013fd6
- 00582efc ["INT_ADD", "register:40f0:8", ["const:582efc:8", "const:4:8"]]
- 00582efc ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058512c ["INT_ADD", "register:40f0:8", ["const:58512c:8", "const:4:8"]]
+ 0058512c ["CALL", null, ["callee:00c5cae0:8"]]
- 00582efc bytes b1581b94
+ 0058512c bytes 6d5e1b94
- 00582f18 ["INT_ADD", "register:40f0:8", ["const:582f18:8", "const:4:8"]]
- 00582f18 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00585148 ["INT_ADD", "register:40f0:8", ["const:585148:8", "const:4:8"]]
+ 00585148 ["CALL", null, ["callee:00c5cce0:8"]]
- 00582f18 bytes 2a591b94
+ 00585148 bytes e65e1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-836fe1788df3776ca3b83cfdbeee1f8f"></a>

### [`00583534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583534.md) → [`00585764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585764.md) FUN_00585764

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0059797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059797c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 6件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00599bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058356c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583534.md#insn-0058356c) · [`00583588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583534.md#insn-00583588) · [`005835a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583534.md#insn-005835a4)
- 新版 [`0058579c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585764.md#insn-0058579c) · [`005857b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585764.md#insn-005857b8) · [`005857d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585764.md#insn-005857d4)

~~~diff
- 0058356c ["COPY", "register:0:8", ["register:4048:8"]]
- 0058356c ["INT_ADD", "register:40f0:8", ["const:58356c:8", "const:4:8"]]
- 0058356c ["CALLIND", null, ["register:0:8"]]
+ 0058579c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0058579c ["INT_ADD", "register:40f0:8", ["const:58579c:8", "const:4:8"]]
+ 0058579c ["CALLIND", null, ["register:0:8"]]
- 0058356c bytes 20013fd6
+ 0058579c bytes 20013fd6
- 00583588 ["INT_ADD", "register:40f0:8", ["const:583588:8", "const:4:8"]]
- 00583588 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005857b8 ["INT_ADD", "register:40f0:8", ["const:5857b8:8", "const:4:8"]]
+ 005857b8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00583588 bytes 0e571b94
+ 005857b8 bytes ca5c1b94
- 005835a4 ["INT_ADD", "register:40f0:8", ["const:5835a4:8", "const:4:8"]]
- 005835a4 ["CALL", null, ["callee:00c5cce0:8"]]
+ 005857d4 ["INT_ADD", "register:40f0:8", ["const:5857d4:8", "const:4:8"]]
+ 005857d4 ["CALL", null, ["callee:00c5cce0:8"]]
- 005835a4 bytes 87571b94
+ 005857d4 bytes 435d1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da8dca8613192c0ef3a4416e5aa43280"></a>

### [`0058370c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/0058370c.md) → [`0058593c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/0058593c.md) FUN_0058593c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c5b610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5ef30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058375c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/0058370c.md#insn-0058375c) · [`00583798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/0058370c.md#insn-00583798)
- 新版 [`0058598c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/0058593c.md#insn-0058598c) · [`005859c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/0058593c.md#insn-005859c8)

~~~diff
- 0058375c ["INT_ADD", "register:40f0:8", ["const:58375c:8", "const:4:8"]]
- 0058375c ["CALL", null, ["callee:00c5ef30:8"]]
+ 0058598c ["INT_ADD", "register:40f0:8", ["const:58598c:8", "const:4:8"]]
+ 0058598c ["CALL", null, ["callee:00c5ef30:8"]]
- 0058375c bytes ad5f1b94
+ 0058598c bytes 69651b94
- 00583798 ["INT_ADD", "register:40f0:8", ["const:583798:8", "const:4:8"]]
- 00583798 ["CALL", null, ["callee:00c5ef30:8"]]
+ 005859c8 ["INT_ADD", "register:40f0:8", ["const:5859c8:8", "const:4:8"]]
+ 005859c8 ["CALL", null, ["callee:00c5ef30:8"]]
- 00583798 bytes 9e5f1b94
+ 005859c8 bytes 5a651b94
~~~


<a id="compare-c601939478484d24c5499b725af626cf"></a>

### [`00583a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583a2c.md) → [`00585c5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585c5c.md) FUN_00585c5c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00583a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583a2c.md#insn-00583a48) · [`00583a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583a2c.md#insn-00583a68)
- 新版 [`00585c78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585c5c.md#insn-00585c78) · [`00585c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585c5c.md#insn-00585c98)

~~~diff
- 00583a48 ["INT_ADD", "register:40f0:8", ["const:583a48:8", "const:4:8"]]
- 00583a48 ["CALL", null, ["callee:00c58950:8"]]
+ 00585c78 ["INT_ADD", "register:40f0:8", ["const:585c78:8", "const:4:8"]]
+ 00585c78 ["CALL", null, ["callee:00c58950:8"]]
- 00583a48 bytes 76451b94
+ 00585c78 bytes 364b1b94
- 00583a68 ["COPY", "register:0:8", ["register:4040:8"]]
- 00583a68 ["INT_ADD", "register:40f0:8", ["const:583a68:8", "const:4:8"]]
- 00583a68 ["CALLIND", null, ["register:0:8"]]
+ 00585c98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00585c98 ["INT_ADD", "register:40f0:8", ["const:585c98:8", "const:4:8"]]
+ 00585c98 ["CALLIND", null, ["register:0:8"]]
- 00583a68 bytes 00013fd6
+ 00585c98 bytes 00013fd6
~~~


<a id="compare-493ecb647cfb4e97678d56edd77c90e8"></a>

### [`00583a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583a7c.md) → [`00585cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585cac.md) FUN_00585cac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00549444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549444.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0054b674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b674.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00583acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583a7c.md#insn-00583acc) · [`00583af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583a7c.md#insn-00583af8) · [`00583b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583a7c.md#insn-00583b04)
- 新版 [`00585cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585cac.md#insn-00585cfc) · [`00585d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585cac.md#insn-00585d28) · [`00585d34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585cac.md#insn-00585d34)

~~~diff
- 00583acc ["INT_ADD", "register:40f0:8", ["const:583acc:8", "const:4:8"]]
- 00583acc ["CALL", null, ["callee:0043e0c0:8"]]
+ 00585cfc ["INT_ADD", "register:40f0:8", ["const:585cfc:8", "const:4:8"]]
+ 00585cfc ["CALL", null, ["callee:0043e0c0:8"]]
- 00583acc bytes f1e0fa97
+ 00585cfc bytes f1e0fa97
- 00583af8 ["INT_ADD", "register:40f0:8", ["const:583af8:8", "const:4:8"]]
- 00583af8 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00585d28 ["INT_ADD", "register:40f0:8", ["const:585d28:8", "const:4:8"]]
+ 00585d28 ["CALL", null, ["callee:0043e0c0:8"]]
- 00583af8 bytes e6e0fa97
+ 00585d28 bytes e6e0fa97
- 00583b04 ["INT_ADD", "register:40f0:8", ["const:583b04:8", "const:4:8"]]
- 00583b04 ["CALL", null, ["callee:0054b674:8"]]
+ 00585d34 ["INT_ADD", "register:40f0:8", ["const:585d34:8", "const:4:8"]]
+ 00585d34 ["CALL", null, ["callee:0054b674:8"]]
- 00583b04 bytes 5016ff97
+ 00585d34 bytes 5016ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf876a21423a14709988c2fc32ed2836"></a>

### [`00583b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583b8c.md) → [`00585dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585dbc.md) FUN_00585dbc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00583ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583b8c.md#insn-00583ba8)
- 新版 [`00585dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585dbc.md#insn-00585dd8)

~~~diff
- 00583ba8 ["INT_ADD", "register:40f0:8", ["const:583ba8:8", "const:4:8"]]
- 00583ba8 ["CALL", null, ["callee:00c58920:8"]]
+ 00585dd8 ["INT_ADD", "register:40f0:8", ["const:585dd8:8", "const:4:8"]]
+ 00585dd8 ["CALL", null, ["callee:00c58920:8"]]
- 00583ba8 bytes 12451b94
+ 00585dd8 bytes d24a1b94
~~~


<a id="compare-e0a64d38158b596137afe45e715fbc46"></a>

### [`00584b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584b40.md) → [`00586d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586d70.md) FUN_00586d70

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00584b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584b40.md#insn-00584b7c) · [`00584bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584b40.md#insn-00584bb0)
- 新版 [`00586dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586d70.md#insn-00586dac) · [`00586de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586d70.md#insn-00586de0)

~~~diff
- 00584b7c ["COPY", "register:0:8", ["register:4040:8"]]
- 00584b7c ["INT_ADD", "register:40f0:8", ["const:584b7c:8", "const:4:8"]]
- 00584b7c ["CALLIND", null, ["register:0:8"]]
+ 00586dac ["COPY", "register:0:8", ["register:4040:8"]]
+ 00586dac ["INT_ADD", "register:40f0:8", ["const:586dac:8", "const:4:8"]]
+ 00586dac ["CALLIND", null, ["register:0:8"]]
- 00584b7c bytes 00013fd6
+ 00586dac bytes 00013fd6
- 00584bb0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00584bb0 ["INT_ADD", "register:40f0:8", ["const:584bb0:8", "const:4:8"]]
- 00584bb0 ["CALLIND", null, ["register:0:8"]]
+ 00586de0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00586de0 ["INT_ADD", "register:40f0:8", ["const:586de0:8", "const:4:8"]]
+ 00586de0 ["CALLIND", null, ["register:0:8"]]
- 00584bb0 bytes 00013fd6
+ 00586de0 bytes 00013fd6
~~~


<a id="compare-37298662da8ae4b00b6992695b3a097b"></a>

### [`00584f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584f30.md) → [`00587160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587160.md) FUN_00587160

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00584f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584f30.md#insn-00584f4c) · [`00584f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584f30.md#insn-00584f6c)
- 新版 [`0058717c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587160.md#insn-0058717c) · [`0058719c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587160.md#insn-0058719c)

~~~diff
- 00584f4c ["INT_ADD", "register:40f0:8", ["const:584f4c:8", "const:4:8"]]
- 00584f4c ["CALL", null, ["callee:00c58950:8"]]
+ 0058717c ["INT_ADD", "register:40f0:8", ["const:58717c:8", "const:4:8"]]
+ 0058717c ["CALL", null, ["callee:00c58950:8"]]
- 00584f4c bytes 35401b94
+ 0058717c bytes f5451b94
- 00584f6c ["COPY", "register:0:8", ["register:4040:8"]]
- 00584f6c ["INT_ADD", "register:40f0:8", ["const:584f6c:8", "const:4:8"]]
- 00584f6c ["CALLIND", null, ["register:0:8"]]
+ 0058719c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058719c ["INT_ADD", "register:40f0:8", ["const:58719c:8", "const:4:8"]]
+ 0058719c ["CALLIND", null, ["register:0:8"]]
- 00584f6c bytes 00013fd6
+ 0058719c bytes 00013fd6
~~~


<a id="compare-6ddc99a9d8d7b4db70487292fd7643d0"></a>

### [`00584f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584f80.md) → [`005871b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005871b0.md) FUN_005871b0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00584f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584f80.md#insn-00584f9c) · [`00584fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584f80.md#insn-00584fbc)
- 新版 [`005871cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005871b0.md#insn-005871cc) · [`005871ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005871b0.md#insn-005871ec)

~~~diff
- 00584f9c ["INT_ADD", "register:40f0:8", ["const:584f9c:8", "const:4:8"]]
- 00584f9c ["CALL", null, ["callee:00c58950:8"]]
+ 005871cc ["INT_ADD", "register:40f0:8", ["const:5871cc:8", "const:4:8"]]
+ 005871cc ["CALL", null, ["callee:00c58950:8"]]
- 00584f9c bytes 21401b94
+ 005871cc bytes e1451b94
- 00584fbc ["COPY", "register:0:8", ["register:4040:8"]]
- 00584fbc ["INT_ADD", "register:40f0:8", ["const:584fbc:8", "const:4:8"]]
- 00584fbc ["CALLIND", null, ["register:0:8"]]
+ 005871ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 005871ec ["INT_ADD", "register:40f0:8", ["const:5871ec:8", "const:4:8"]]
+ 005871ec ["CALLIND", null, ["register:0:8"]]
- 00584fbc bytes 00013fd6
+ 005871ec bytes 00013fd6
~~~


<a id="compare-ac20d064521a380c20a8ce5d327eab19"></a>

### [`00584fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584fd0.md) → [`00587200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587200.md) FUN_00587200

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00584ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584fd0.md#insn-00584ff4) · [`0058500c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584fd0.md#insn-0058500c) · [`00585030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584fd0.md#insn-00585030)
- 新版 [`00587224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587200.md#insn-00587224) · [`0058723c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587200.md#insn-0058723c) · [`00587260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587200.md#insn-00587260)

~~~diff
- 00584ff4 ["INT_ADD", "register:40f0:8", ["const:584ff4:8", "const:4:8"]]
- 00584ff4 ["CALL", null, ["callee:00c58920:8"]]
+ 00587224 ["INT_ADD", "register:40f0:8", ["const:587224:8", "const:4:8"]]
+ 00587224 ["CALL", null, ["callee:00c58920:8"]]
- 00584ff4 bytes ff3f1b94
+ 00587224 bytes bf451b94
- 0058500c ["INT_ADD", "register:40f0:8", ["const:58500c:8", "const:4:8"]]
- 0058500c ["CALL", null, ["callee:00c58950:8"]]
+ 0058723c ["INT_ADD", "register:40f0:8", ["const:58723c:8", "const:4:8"]]
+ 0058723c ["CALL", null, ["callee:00c58950:8"]]
- 0058500c bytes 05401b94
+ 0058723c bytes c5451b94
- 00585030 ["COPY", "register:0:8", ["register:4040:8"]]
- 00585030 ["INT_ADD", "register:40f0:8", ["const:585030:8", "const:4:8"]]
- 00585030 ["CALLIND", null, ["register:0:8"]]
+ 00587260 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00587260 ["INT_ADD", "register:40f0:8", ["const:587260:8", "const:4:8"]]
+ 00587260 ["CALLIND", null, ["register:0:8"]]
- 00585030 bytes 00013fd6
+ 00587260 bytes 00013fd6
~~~


<a id="compare-b3bf5e8deb8ab61fb41180c2e77af4e8"></a>

### [`00585048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585048.md) → [`00587278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587278.md) FUN_00587278

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00597978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597978.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00599ba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599ba8.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00585074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585048.md#insn-00585074) · [`00585094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585048.md#insn-00585094) · [`005850a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585048.md#insn-005850a8)
- 新版 [`005872a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587278.md#insn-005872a4) · [`005872c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587278.md#insn-005872c4) · [`005872d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587278.md#insn-005872d8)

~~~diff
- 00585074 ["INT_ADD", "register:40f0:8", ["const:585074:8", "const:4:8"]]
- 00585074 ["CALL", null, ["callee:00599ba8:8"]]
+ 005872a4 ["INT_ADD", "register:40f0:8", ["const:5872a4:8", "const:4:8"]]
+ 005872a4 ["CALL", null, ["callee:00599ba8:8"]]
- 00585074 bytes 414a0094
+ 005872a4 bytes 414a0094
- 00585094 ["INT_ADD", "register:40f0:8", ["const:585094:8", "const:4:8"]]
- 00585094 ["CALL", null, ["callee:00c58950:8"]]
+ 005872c4 ["INT_ADD", "register:40f0:8", ["const:5872c4:8", "const:4:8"]]
+ 005872c4 ["CALL", null, ["callee:00c58950:8"]]
- 00585094 bytes e33f1b94
+ 005872c4 bytes a3451b94
- 005850a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005850a8 ["INT_ADD", "register:40f0:8", ["const:5850a8:8", "const:4:8"]]
- 005850a8 ["CALLIND", null, ["register:0:8"]]
+ 005872d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005872d8 ["INT_ADD", "register:40f0:8", ["const:5872d8:8", "const:4:8"]]
+ 005872d8 ["CALLIND", null, ["register:0:8"]]
- 005850a8 bytes 00013fd6
+ 005872d8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-208c7668b3f0d7056c1c1eb30f9075ce"></a>

### [`0058510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058510c.md) → [`0058733c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/0058733c.md) FUN_0058733c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0058b0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b0dc.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`0058d30c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d30c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00585150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058510c.md#insn-00585150) · [`00585168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058510c.md#insn-00585168) · [`00585178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058510c.md#insn-00585178)
- 新版 [`00587380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/0058733c.md#insn-00587380) · [`00587398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/0058733c.md#insn-00587398) · [`005873a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/0058733c.md#insn-005873a8)

~~~diff
- 00585150 ["INT_ADD", "register:40f0:8", ["const:585150:8", "const:4:8"]]
- 00585150 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00587380 ["INT_ADD", "register:40f0:8", ["const:587380:8", "const:4:8"]]
+ 00587380 ["CALL", null, ["callee:00c5cae0:8"]]
- 00585150 bytes 1c501b94
+ 00587380 bytes d8551b94
- 00585168 ["INT_ADD", "register:40f0:8", ["const:585168:8", "const:4:8"]]
- 00585168 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00587398 ["INT_ADD", "register:40f0:8", ["const:587398:8", "const:4:8"]]
+ 00587398 ["CALL", null, ["callee:00c5cc50:8"]]
- 00585168 bytes 72501b94
+ 00587398 bytes 2e561b94
- 00585178 ["INT_ADD", "register:40f0:8", ["const:585178:8", "const:4:8"]]
- 00585178 ["CALL", null, ["callee:0058d30c:8"]]
+ 005873a8 ["INT_ADD", "register:40f0:8", ["const:5873a8:8", "const:4:8"]]
+ 005873a8 ["CALL", null, ["callee:0058d30c:8"]]
- 00585178 bytes d9170094
+ 005873a8 bytes d9170094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7548880b6c2d5185b654e24254d6ff67"></a>

### [`00585270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585270.md) → [`005874a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005874a0.md) FUN_005874a0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00547f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547f20.md) [`00549444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549444.md) [`00564650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564650.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0054a150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a150.md) [`0054b674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b674.md) [`00566880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566880.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005852a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585270.md#insn-005852a4) · [`005852c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585270.md#insn-005852c0) · [`005852f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585270.md#insn-005852f4)
- 新版 [`005874d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005874a0.md#insn-005874d4) · [`005874f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005874a0.md#insn-005874f0) · [`00587524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005874a0.md#insn-00587524)

~~~diff
- 005852a4 ["INT_ADD", "register:40f0:8", ["const:5852a4:8", "const:4:8"]]
- 005852a4 ["CALL", null, ["callee:0054a150:8"]]
+ 005874d4 ["INT_ADD", "register:40f0:8", ["const:5874d4:8", "const:4:8"]]
+ 005874d4 ["CALL", null, ["callee:0054a150:8"]]
- 005852a4 bytes 1f0bff97
+ 005874d4 bytes 1f0bff97
- 005852c0 ["INT_ADD", "register:40f0:8", ["const:5852c0:8", "const:4:8"]]
- 005852c0 ["CALL", null, ["callee:00566880:8"]]
+ 005874f0 ["INT_ADD", "register:40f0:8", ["const:5874f0:8", "const:4:8"]]
+ 005874f0 ["CALL", null, ["callee:00566880:8"]]
- 005852c0 bytes e47cff97
+ 005874f0 bytes e47cff97
- 005852f4 ["INT_ADD", "register:40f0:8", ["const:5852f4:8", "const:4:8"]]
- 005852f4 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00587524 ["INT_ADD", "register:40f0:8", ["const:587524:8", "const:4:8"]]
+ 00587524 ["CALL", null, ["callee:0043e0c0:8"]]
- 005852f4 bytes e7dafa97
+ 00587524 bytes e7dafa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68449aee729b2d1e7b2499d01732757f"></a>

### [`00585584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585584.md) → [`005877b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005877b4.md) FUN_005877b4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005853d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/005853d0.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00587600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587600.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005855c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585584.md#insn-005855c4) · [`00585610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585584.md#insn-00585610) · [`00585624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585584.md#insn-00585624)
- 新版 [`005877f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005877b4.md#insn-005877f4) · [`00587840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005877b4.md#insn-00587840) · [`00587854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005877b4.md#insn-00587854)

~~~diff
- 005855c4 ["INT_ADD", "register:40f0:8", ["const:5855c4:8", "const:4:8"]]
- 005855c4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005877f4 ["INT_ADD", "register:40f0:8", ["const:5877f4:8", "const:4:8"]]
+ 005877f4 ["CALL", null, ["callee:00c5cae0:8"]]
- 005855c4 bytes ff4e1b94
+ 005877f4 bytes bb541b94
- 00585610 ["INT_ADD", "register:40f0:8", ["const:585610:8", "const:4:8"]]
- 00585610 ["CALL", null, ["callee:00c58950:8"]]
+ 00587840 ["INT_ADD", "register:40f0:8", ["const:587840:8", "const:4:8"]]
+ 00587840 ["CALL", null, ["callee:00c58950:8"]]
- 00585610 bytes 843e1b94
+ 00587840 bytes 44441b94
- 00585624 ["COPY", "register:0:8", ["register:4040:8"]]
- 00585624 ["INT_ADD", "register:40f0:8", ["const:585624:8", "const:4:8"]]
- 00585624 ["CALLIND", null, ["register:0:8"]]
+ 00587854 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00587854 ["INT_ADD", "register:40f0:8", ["const:587854:8", "const:4:8"]]
+ 00587854 ["CALLIND", null, ["register:0:8"]]
- 00585624 bytes 00013fd6
+ 00587854 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-251b17a70660847079f37f8b7e204445"></a>

### [`00585694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585694.md) → [`005878c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005878c4.md) FUN_005878c4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005620a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005620a4.md) · 呼出先 3件 [`00588118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588118.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005642d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005642d4.md) · 呼出先 3件 [`0058a348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a348.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005856cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585694.md#insn-005856cc) · [`005856e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585694.md#insn-005856e0) · [`00585738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585694.md#insn-00585738)
- 新版 [`005878fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005878c4.md#insn-005878fc) · [`00587910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005878c4.md#insn-00587910) · [`00587968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005878c4.md#insn-00587968)

~~~diff
- 005856cc ["INT_ADD", "register:40f0:8", ["const:5856cc:8", "const:4:8"]]
- 005856cc ["CALL", null, ["callee:00c5cae0:8"]]
+ 005878fc ["INT_ADD", "register:40f0:8", ["const:5878fc:8", "const:4:8"]]
+ 005878fc ["CALL", null, ["callee:00c5cae0:8"]]
- 005856cc bytes bd4e1b94
+ 005878fc bytes 79541b94
- 005856e0 ["INT_ADD", "register:40f0:8", ["const:5856e0:8", "const:4:8"]]
- 005856e0 ["CALL", null, ["callee:0058a348:8"]]
+ 00587910 ["INT_ADD", "register:40f0:8", ["const:587910:8", "const:4:8"]]
+ 00587910 ["CALL", null, ["callee:0058a348:8"]]
- 005856e0 bytes 8e0a0094
+ 00587910 bytes 8e0a0094
- 00585738 ["INT_ADD", "register:40f0:8", ["const:585738:8", "const:4:8"]]
- 00585738 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00587968 ["INT_ADD", "register:40f0:8", ["const:587968:8", "const:4:8"]]
+ 00587968 ["CALL", null, ["callee:00c5cb30:8"]]
- 00585738 bytes b64e1b94
+ 00587968 bytes 72541b94
~~~



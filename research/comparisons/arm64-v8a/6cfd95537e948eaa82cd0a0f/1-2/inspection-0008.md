# v16.0.4 → v16.1.0 · 要調査の変更候補 (8)

[一覧の目次](README.md)

<a id="compare-a7db0b4e3038dd882151c34b75a06c00"></a>

### [`00501da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501da4.md) → [`00503fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503fd4.md) _ZN5BotaneqERKNS_7X509_DNES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ad40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad40.md) · 呼出先 4件 [`005499d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005499d8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5ac20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac20.md) [`00c5ad50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad50.md)
- 新版 呼出元 1件 [`00c5e660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e660.md) · 呼出先 4件 [`0054bc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054bc08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e540.md) [`00c5e670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e670.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501da4.md#insn-00501dd0) · [`00501ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501da4.md#insn-00501ddc) · [`00501e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501da4.md#insn-00501e5c)
- 新版 [`00504000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503fd4.md#insn-00504000) · [`0050400c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503fd4.md#insn-0050400c) · [`0050408c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503fd4.md#insn-0050408c)

~~~diff
- 00501dd0 ["INT_ADD", "register:40f0:8", ["const:501dd0:8", "const:4:8"]]
- 00501dd0 ["CALL", null, ["callee:00c5e670:8"]]
+ 00504000 ["INT_ADD", "register:40f0:8", ["const:504000:8", "const:4:8"]]
+ 00504000 ["CALL", null, ["callee:00c5e670:8"]]
- 00501dd0 bytes e0631d94
+ 00504000 bytes 9c691d94
- 00501ddc ["INT_ADD", "register:40f0:8", ["const:501ddc:8", "const:4:8"]]
- 00501ddc ["CALL", null, ["callee:00c5e670:8"]]
+ 0050400c ["INT_ADD", "register:40f0:8", ["const:50400c:8", "const:4:8"]]
+ 0050400c ["CALL", null, ["callee:00c5e670:8"]]
- 00501ddc bytes dd631d94
+ 0050400c bytes 99691d94
- 00501e5c ["INT_ADD", "register:40f0:8", ["const:501e5c:8", "const:4:8"]]
- 00501e5c ["CALL", null, ["callee:00c5e540:8"]]
+ 0050408c ["INT_ADD", "register:40f0:8", ["const:50408c:8", "const:4:8"]]
+ 0050408c ["CALL", null, ["callee:00c5e540:8"]]
- 00501e5c bytes 71631d94
+ 0050408c bytes 2d691d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe48f0e28b57f7e4e0db686866d8ced2"></a>

### [`00501f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501f5c.md) → [`0050418c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/0050418c.md) _ZNK5Botan27Certificate_Store_In_Memory14find_all_certsERKNS_7X509_DNERKNSt6__ndk16vectorIhNS4_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ad60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad60.md) · 呼出先 10件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00548908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548908.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c5e680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e680.md) · 呼出先 10件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`0054ab38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ab38.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501f5c.md#insn-00501fb0) · [`00501fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501f5c.md#insn-00501fd0) · [`00501ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501f5c.md#insn-00501ff4)
- 新版 [`005041e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/0050418c.md#insn-005041e0) · [`00504200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/0050418c.md#insn-00504200) · [`00504224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/0050418c.md#insn-00504224)

~~~diff
- 00501fb0 ["INT_ADD", "register:40f0:8", ["const:501fb0:8", "const:4:8"]]
- 00501fb0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005041e0 ["INT_ADD", "register:40f0:8", ["const:5041e0:8", "const:4:8"]]
+ 005041e0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00501fb0 bytes 8c5c1d94
+ 005041e0 bytes 48621d94
- 00501fd0 ["INT_ADD", "register:40f0:8", ["const:501fd0:8", "const:4:8"]]
- 00501fd0 ["CALL", null, ["callee:00c5e640:8"]]
+ 00504200 ["INT_ADD", "register:40f0:8", ["const:504200:8", "const:4:8"]]
+ 00504200 ["CALL", null, ["callee:00c5e640:8"]]
- 00501fd0 bytes 54631d94
+ 00504200 bytes 10691d94
- 00501ff4 ["INT_ADD", "register:40f0:8", ["const:501ff4:8", "const:4:8"]]
- 00501ff4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00504224 ["INT_ADD", "register:40f0:8", ["const:504224:8", "const:4:8"]]
+ 00504224 ["CALL", null, ["callee:00c5cae0:8"]]
- 00501ff4 bytes 735c1d94
+ 00504224 bytes 2f621d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a20bfeed24cbafd3cf3fe43eaa3126c"></a>

### [`00502128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502128.md) → [`00504358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504358.md) FUN_00504358

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0052d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d160.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0052f390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f390.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00502174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502128.md#insn-00502174) · [`00502188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502128.md#insn-00502188) · [`00502190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502128.md#insn-00502190)
- 新版 [`005043a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504358.md#insn-005043a4) · [`005043b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504358.md#insn-005043b8) · [`005043c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504358.md#insn-005043c0)

~~~diff
- 00502174 ["INT_ADD", "register:40f0:8", ["const:502174:8", "const:4:8"]]
- 00502174 ["CALL", null, ["callee:00c58950:8"]]
+ 005043a4 ["INT_ADD", "register:40f0:8", ["const:5043a4:8", "const:4:8"]]
+ 005043a4 ["CALL", null, ["callee:00c58950:8"]]
- 00502174 bytes ab4b1d94
+ 005043a4 bytes 6b511d94
- 00502188 ["COPY", "register:0:8", ["register:4040:8"]]
- 00502188 ["INT_ADD", "register:40f0:8", ["const:502188:8", "const:4:8"]]
- 00502188 ["CALLIND", null, ["register:0:8"]]
+ 005043b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005043b8 ["INT_ADD", "register:40f0:8", ["const:5043b8:8", "const:4:8"]]
+ 005043b8 ["CALLIND", null, ["register:0:8"]]
- 00502188 bytes 00013fd6
+ 005043b8 bytes 00013fd6
- 00502190 ["INT_ADD", "register:40f0:8", ["const:502190:8", "const:4:8"]]
- 00502190 ["CALL", null, ["callee:00c5cad0:8"]]
+ 005043c0 ["INT_ADD", "register:40f0:8", ["const:5043c0:8", "const:4:8"]]
+ 005043c0 ["CALL", null, ["callee:00c5cad0:8"]]
- 00502190 bytes 085c1d94
+ 005043c0 bytes c4611d94
~~~


<a id="compare-b96a9c452449ba629c9a61698265b13c"></a>

### [`005024c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005024c0.md) → [`005046f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/005046f0.md) _ZNK5Botan16X509_Certificate28subject_public_key_bitstringEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005024c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005024c0.md#insn-005024c8)
- 新版 [`005046f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/005046f0.md#insn-005046f8)

~~~diff
- 005024c8 ["INT_ADD", "register:40f0:8", ["const:5024c8:8", "const:4:8"]]
- 005024c8 ["CALL", null, ["callee:00c5e640:8"]]
+ 005046f8 ["INT_ADD", "register:40f0:8", ["const:5046f8:8", "const:4:8"]]
+ 005046f8 ["CALL", null, ["callee:00c5e640:8"]]
- 005024c8 bytes 16621d94
+ 005046f8 bytes d2671d94
~~~


<a id="compare-6299c1643b7f03a1ff0df9f32d7b756f"></a>

### [`005027e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005027e0.md) → [`00504a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504a10.md) _ZNK5Botan16X509_Certificate14raw_subject_dnEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005027e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005027e0.md#insn-005027e8)
- 新版 [`00504a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504a10.md#insn-00504a18)

~~~diff
- 005027e8 ["INT_ADD", "register:40f0:8", ["const:5027e8:8", "const:4:8"]]
- 005027e8 ["CALL", null, ["callee:00c5e640:8"]]
+ 00504a18 ["INT_ADD", "register:40f0:8", ["const:504a18:8", "const:4:8"]]
+ 00504a18 ["CALL", null, ["callee:00c5e640:8"]]
- 005027e8 bytes 4e611d94
+ 00504a18 bytes 0a671d94
~~~


<a id="compare-a21321462aea38da11d811d24be27eb5"></a>

### [`0050296c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/0050296c.md) → [`00504b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504b9c.md) _ZN5Botan27Certificate_Store_In_Memory7add_crlENSt6__ndk110shared_ptrIKNS_8X509_CRLEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ad70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad70.md) · 呼出先 11件 [`00502b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b68.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00548f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548f30.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c5e690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e690.md) · 呼出先 11件 [`00504d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504d98.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`0054b160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b160.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005029a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/0050296c.md#insn-005029a0) · [`005029ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/0050296c.md#insn-005029ac) · [`005029c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/0050296c.md#insn-005029c4)
- 新版 [`00504bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504b9c.md#insn-00504bd0) · [`00504bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504b9c.md#insn-00504bdc) · [`00504bf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504b9c.md#insn-00504bf4)

~~~diff
- 005029a0 ["INT_ADD", "register:40f0:8", ["const:5029a0:8", "const:4:8"]]
- 005029a0 ["CALL", null, ["callee:00c5e6a0:8"]]
+ 00504bd0 ["INT_ADD", "register:40f0:8", ["const:504bd0:8", "const:4:8"]]
+ 00504bd0 ["CALL", null, ["callee:00c5e6a0:8"]]
- 005029a0 bytes f8601d94
+ 00504bd0 bytes b4661d94
- 005029ac ["INT_ADD", "register:40f0:8", ["const:5029ac:8", "const:4:8"]]
- 005029ac ["CALL", null, ["callee:00504d98:8"]]
+ 00504bdc ["INT_ADD", "register:40f0:8", ["const:504bdc:8", "const:4:8"]]
+ 00504bdc ["CALL", null, ["callee:00504d98:8"]]
- 005029ac bytes 6f000094
+ 00504bdc bytes 6f000094
- 005029c4 ["INT_ADD", "register:40f0:8", ["const:5029c4:8", "const:4:8"]]
- 005029c4 ["CALL", null, ["callee:00c5e6a0:8"]]
+ 00504bf4 ["INT_ADD", "register:40f0:8", ["const:504bf4:8", "const:4:8"]]
+ 00504bf4 ["CALL", null, ["callee:00c5e6a0:8"]]
- 005029c4 bytes ef601d94
+ 00504bf4 bytes ab661d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa20be28532f1f7b0b3b085660a332dd"></a>

### [`00502b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b14.md) → [`00504d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504d44.md) FUN_00504d44

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00502b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b14.md#insn-00502b30) · [`00502b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b14.md#insn-00502b50)
- 新版 [`00504d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504d44.md#insn-00504d60) · [`00504d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504d44.md#insn-00504d80)

~~~diff
- 00502b30 ["INT_ADD", "register:40f0:8", ["const:502b30:8", "const:4:8"]]
- 00502b30 ["CALL", null, ["callee:00c58950:8"]]
+ 00504d60 ["INT_ADD", "register:40f0:8", ["const:504d60:8", "const:4:8"]]
+ 00504d60 ["CALL", null, ["callee:00c58950:8"]]
- 00502b30 bytes 3c491d94
+ 00504d60 bytes fc4e1d94
- 00502b50 ["COPY", "register:0:8", ["register:4040:8"]]
- 00502b50 ["INT_ADD", "register:40f0:8", ["const:502b50:8", "const:4:8"]]
- 00502b50 ["CALLIND", null, ["register:0:8"]]
+ 00504d80 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00504d80 ["INT_ADD", "register:40f0:8", ["const:504d80:8", "const:4:8"]]
+ 00504d80 ["CALLIND", null, ["register:0:8"]]
- 00502b50 bytes 00013fd6
+ 00504d80 bytes 00013fd6
~~~


<a id="compare-f7e10621983957d9fc2e9df48a8bfbfb"></a>

### [`00502c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502c94.md) → [`00504ec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504ec4.md) _ZNK5Botan8X509_CRL11this_updateEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00502c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502c94.md#insn-00502c9c)
- 新版 [`00504ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504ec4.md#insn-00504ecc)

~~~diff
- 00502c9c ["INT_ADD", "register:40f0:8", ["const:502c9c:8", "const:4:8"]]
- 00502c9c ["CALL", null, ["callee:00c5e6a0:8"]]
+ 00504ecc ["INT_ADD", "register:40f0:8", ["const:504ecc:8", "const:4:8"]]
+ 00504ecc ["CALL", null, ["callee:00c5e6a0:8"]]
- 00502c9c bytes 39601d94
+ 00504ecc bytes f5651d94
~~~


<a id="compare-4c6c191fb692cd1e12681ed3c963d321"></a>

### [`00502cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502cac.md) → [`00504edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504edc.md) _ZNK5Botan27Certificate_Store_In_Memory12find_crl_forERKNS_16X509_CertificateE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 10件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 10件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00502ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502cac.md#insn-00502ce8) · [`00502d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502cac.md#insn-00502d04) · [`00502d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502cac.md#insn-00502d0c)
- 新版 [`00504f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504edc.md#insn-00504f18) · [`00504f34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504edc.md#insn-00504f34) · [`00504f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504edc.md#insn-00504f3c)

~~~diff
- 00502ce8 ["INT_ADD", "register:40f0:8", ["const:502ce8:8", "const:4:8"]]
- 00502ce8 ["CALL", null, ["callee:00c5e640:8"]]
+ 00504f18 ["INT_ADD", "register:40f0:8", ["const:504f18:8", "const:4:8"]]
+ 00504f18 ["CALL", null, ["callee:00c5e640:8"]]
- 00502ce8 bytes 0e601d94
+ 00504f18 bytes ca651d94
- 00502d04 ["INT_ADD", "register:40f0:8", ["const:502d04:8", "const:4:8"]]
- 00502d04 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00504f34 ["INT_ADD", "register:40f0:8", ["const:504f34:8", "const:4:8"]]
+ 00504f34 ["CALL", null, ["callee:00c5cb00:8"]]
- 00502d04 bytes 37591d94
+ 00504f34 bytes f35e1d94
- 00502d0c ["INT_ADD", "register:40f0:8", ["const:502d0c:8", "const:4:8"]]
- 00502d0c ["CALL", null, ["callee:00c5e6a0:8"]]
+ 00504f3c ["INT_ADD", "register:40f0:8", ["const:504f3c:8", "const:4:8"]]
+ 00504f3c ["CALL", null, ["callee:00c5e6a0:8"]]
- 00502d0c bytes 1d601d94
+ 00504f3c bytes d9651d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9911d04364290cfa757d38f5d949e3a9"></a>

### [`00502e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502e64.md) → [`00505094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505094.md) _ZNK5Botan16X509_Certificate16authority_key_idEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00502e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502e64.md#insn-00502e6c)
- 新版 [`0050509c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505094.md#insn-0050509c)

~~~diff
- 00502e6c ["INT_ADD", "register:40f0:8", ["const:502e6c:8", "const:4:8"]]
- 00502e6c ["CALL", null, ["callee:00c5e640:8"]]
+ 0050509c ["INT_ADD", "register:40f0:8", ["const:50509c:8", "const:4:8"]]
+ 0050509c ["CALL", null, ["callee:00c5e640:8"]]
- 00502e6c bytes ad5f1d94
+ 0050509c bytes 69651d94
~~~


<a id="compare-81f14672bf62c96c0dff564bd362f120"></a>

### [`00502e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502e7c.md) → [`005050ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/005050ac.md) _ZNK5Botan8X509_CRL16authority_key_idEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00502e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502e7c.md#insn-00502e84)
- 新版 [`005050b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/005050ac.md#insn-005050b4)

~~~diff
- 00502e84 ["INT_ADD", "register:40f0:8", ["const:502e84:8", "const:4:8"]]
- 00502e84 ["CALL", null, ["callee:00c5e6a0:8"]]
+ 005050b4 ["INT_ADD", "register:40f0:8", ["const:5050b4:8", "const:4:8"]]
+ 005050b4 ["CALL", null, ["callee:00c5e6a0:8"]]
- 00502e84 bytes bf5f1d94
+ 005050b4 bytes 7b651d94
~~~


<a id="compare-c19c892c8189ed5c60e569119845c732"></a>

### [`00502e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502e94.md) → [`005050c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/005050c4.md) _ZNK5Botan16X509_Certificate9issuer_dnEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00502e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502e94.md#insn-00502e9c)
- 新版 [`005050cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/005050c4.md#insn-005050cc)

~~~diff
- 00502e9c ["INT_ADD", "register:40f0:8", ["const:502e9c:8", "const:4:8"]]
- 00502e9c ["CALL", null, ["callee:00c5e640:8"]]
+ 005050cc ["INT_ADD", "register:40f0:8", ["const:5050cc:8", "const:4:8"]]
+ 005050cc ["CALL", null, ["callee:00c5e640:8"]]
- 00502e9c bytes a15f1d94
+ 005050cc bytes 5d651d94
~~~


<a id="compare-00d9dedd823753200d3119e497530345"></a>

### [`00502f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502f14.md) → [`00505144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505144.md) FUN_00505144

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00502f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502f14.md#insn-00502f60) · [`00502f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502f14.md#insn-00502f74) · [`00502f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502f14.md#insn-00502f7c)
- 新版 [`00505190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505144.md#insn-00505190) · [`005051a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505144.md#insn-005051a4) · [`005051ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505144.md#insn-005051ac)

~~~diff
- 00502f60 ["INT_ADD", "register:40f0:8", ["const:502f60:8", "const:4:8"]]
- 00502f60 ["CALL", null, ["callee:00c58950:8"]]
+ 00505190 ["INT_ADD", "register:40f0:8", ["const:505190:8", "const:4:8"]]
+ 00505190 ["CALL", null, ["callee:00c58950:8"]]
- 00502f60 bytes 30481d94
+ 00505190 bytes f04d1d94
- 00502f74 ["COPY", "register:0:8", ["register:4040:8"]]
- 00502f74 ["INT_ADD", "register:40f0:8", ["const:502f74:8", "const:4:8"]]
- 00502f74 ["CALLIND", null, ["register:0:8"]]
+ 005051a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005051a4 ["INT_ADD", "register:40f0:8", ["const:5051a4:8", "const:4:8"]]
+ 005051a4 ["CALLIND", null, ["register:0:8"]]
- 00502f74 bytes 00013fd6
+ 005051a4 bytes 00013fd6
- 00502f7c ["INT_ADD", "register:40f0:8", ["const:502f7c:8", "const:4:8"]]
- 00502f7c ["CALL", null, ["callee:00c5cad0:8"]]
+ 005051ac ["INT_ADD", "register:40f0:8", ["const:5051ac:8", "const:4:8"]]
+ 005051ac ["CALL", null, ["callee:00c5cad0:8"]]
- 00502f7c bytes 8d581d94
+ 005051ac bytes 495e1d94
~~~


<a id="compare-c29ec0b06e50058dbe55dbbd1cf3a127"></a>

### [`00503230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503230.md) → [`00505460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505460.md) FUN_00505460

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050324c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503230.md#insn-0050324c) · [`0050326c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503230.md#insn-0050326c)
- 新版 [`0050547c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505460.md#insn-0050547c) · [`0050549c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505460.md#insn-0050549c)

~~~diff
- 0050324c ["INT_ADD", "register:40f0:8", ["const:50324c:8", "const:4:8"]]
- 0050324c ["CALL", null, ["callee:00c58950:8"]]
+ 0050547c ["INT_ADD", "register:40f0:8", ["const:50547c:8", "const:4:8"]]
+ 0050547c ["CALL", null, ["callee:00c58950:8"]]
- 0050324c bytes 75471d94
+ 0050547c bytes 354d1d94
- 0050326c ["COPY", "register:0:8", ["register:4040:8"]]
- 0050326c ["INT_ADD", "register:40f0:8", ["const:50326c:8", "const:4:8"]]
- 0050326c ["CALLIND", null, ["register:0:8"]]
+ 0050549c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0050549c ["INT_ADD", "register:40f0:8", ["const:50549c:8", "const:4:8"]]
+ 0050549c ["CALLIND", null, ["register:0:8"]]
- 0050326c bytes 00013fd6
+ 0050549c bytes 00013fd6
~~~


<a id="compare-ad491d1b87728d4476d3652f529fbb4f"></a>

### [`00503830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503830.md) → [`00505a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505a60.md) FUN_00505a60

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050384c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503830.md#insn-0050384c) · [`0050386c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503830.md#insn-0050386c)
- 新版 [`00505a7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505a60.md#insn-00505a7c) · [`00505a9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505a60.md#insn-00505a9c)

~~~diff
- 0050384c ["INT_ADD", "register:40f0:8", ["const:50384c:8", "const:4:8"]]
- 0050384c ["CALL", null, ["callee:00c58950:8"]]
+ 00505a7c ["INT_ADD", "register:40f0:8", ["const:505a7c:8", "const:4:8"]]
+ 00505a7c ["CALL", null, ["callee:00c58950:8"]]
- 0050384c bytes f5451d94
+ 00505a7c bytes b54b1d94
- 0050386c ["COPY", "register:0:8", ["register:4040:8"]]
- 0050386c ["INT_ADD", "register:40f0:8", ["const:50386c:8", "const:4:8"]]
- 0050386c ["CALLIND", null, ["register:0:8"]]
+ 00505a9c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00505a9c ["INT_ADD", "register:40f0:8", ["const:505a9c:8", "const:4:8"]]
+ 00505a9c ["CALLIND", null, ["register:0:8"]]
- 0050386c bytes 00013fd6
+ 00505a9c bytes 00013fd6
~~~


<a id="compare-faec136c40be44721130dca996537180"></a>

### [`00503880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503880.md) → [`00505ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505ab0.md) _ZN5BotaneqERKNS_9CRL_EntryES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5adc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5adc0.md) · 呼出先 3件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c59d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d10.md) [`00c5add0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5add0.md)
- 新版 呼出元 1件 [`00c5e6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6e0.md) · 呼出先 3件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c5d630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d630.md) [`00c5e6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00503898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503880.md#insn-00503898) · [`005038a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503880.md#insn-005038a4) · [`005038c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503880.md#insn-005038c4)
- 新版 [`00505ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505ab0.md#insn-00505ac8) · [`00505ad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505ab0.md#insn-00505ad4) · [`00505af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505ab0.md#insn-00505af4)

~~~diff
- 00503898 ["INT_ADD", "register:40f0:8", ["const:503898:8", "const:4:8"]]
- 00503898 ["CALL", null, ["callee:00c5e6f0:8"]]
+ 00505ac8 ["INT_ADD", "register:40f0:8", ["const:505ac8:8", "const:4:8"]]
+ 00505ac8 ["CALL", null, ["callee:00c5e6f0:8"]]
- 00503898 bytes 4e5d1d94
+ 00505ac8 bytes 0a631d94
- 005038a4 ["INT_ADD", "register:40f0:8", ["const:5038a4:8", "const:4:8"]]
- 005038a4 ["CALL", null, ["callee:00c5e6f0:8"]]
+ 00505ad4 ["INT_ADD", "register:40f0:8", ["const:505ad4:8", "const:4:8"]]
+ 00505ad4 ["CALL", null, ["callee:00c5e6f0:8"]]
- 005038a4 bytes 4b5d1d94
+ 00505ad4 bytes 07631d94
- 005038c4 ["INT_ADD", "register:40f0:8", ["const:5038c4:8", "const:4:8"]]
- 005038c4 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00505af4 ["INT_ADD", "register:40f0:8", ["const:505af4:8", "const:4:8"]]
+ 00505af4 ["CALL", null, ["callee:00c5cca0:8"]]
- 005038c4 bytes af561d94
+ 00505af4 bytes 6b5c1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3fd82a2a1578c588f5c53e4a4b63e5c"></a>

### [`00503930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503930.md) → [`00505b60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505b60.md) _ZNK5Botan9CRL_Entry11expire_timeEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5add0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5add0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00503938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503930.md#insn-00503938)
- 新版 [`00505b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505b60.md#insn-00505b68)

~~~diff
- 00503938 ["INT_ADD", "register:40f0:8", ["const:503938:8", "const:4:8"]]
- 00503938 ["CALL", null, ["callee:00c5e6f0:8"]]
+ 00505b68 ["INT_ADD", "register:40f0:8", ["const:505b68:8", "const:4:8"]]
+ 00505b68 ["CALL", null, ["callee:00c5e6f0:8"]]
- 00503938 bytes 265d1d94
+ 00505b68 bytes e2621d94
~~~


<a id="compare-37f18dd372856438daaa5f2202a22eaa"></a>

### [`00503948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503948.md) → [`00505b78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505b78.md) _ZNK5Botan9CRL_Entry11reason_codeEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5add0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5add0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00503950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503948.md#insn-00503950)
- 新版 [`00505b80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505b78.md#insn-00505b80)

~~~diff
- 00503950 ["INT_ADD", "register:40f0:8", ["const:503950:8", "const:4:8"]]
- 00503950 ["CALL", null, ["callee:00c5e6f0:8"]]
+ 00505b80 ["INT_ADD", "register:40f0:8", ["const:505b80:8", "const:4:8"]]
+ 00505b80 ["CALL", null, ["callee:00c5e6f0:8"]]
- 00503950 bytes 205d1d94
+ 00505b80 bytes dc621d94
~~~


<a id="compare-181b87658e7b3ce76bf1eacc6aab83ca"></a>

### [`00503960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503960.md) → [`00505b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505b90.md) _ZN5BotanneERKNS_9CRL_EntryES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5adc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5adc0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00503968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503960.md#insn-00503968)
- 新版 [`00505b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505b90.md#insn-00505b98)

~~~diff
- 00503968 ["INT_ADD", "register:40f0:8", ["const:503968:8", "const:4:8"]]
- 00503968 ["CALL", null, ["callee:00c5e6e0:8"]]
+ 00505b98 ["INT_ADD", "register:40f0:8", ["const:505b98:8", "const:4:8"]]
+ 00505b98 ["CALL", null, ["callee:00c5e6e0:8"]]
- 00503968 bytes 165d1d94
+ 00505b98 bytes d2621d94
~~~


<a id="compare-3bd5c7d5acd2b36fad390cdb4104507f"></a>

### [`00503ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503ac4.md) → [`00505cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505cf4.md) _ZNK5Botan9CRL_Entry10extensionsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5add0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5add0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00503acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503ac4.md#insn-00503acc)
- 新版 [`00505cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505cf4.md#insn-00505cfc)

~~~diff
- 00503acc ["INT_ADD", "register:40f0:8", ["const:503acc:8", "const:4:8"]]
- 00503acc ["CALL", null, ["callee:00c5e6f0:8"]]
+ 00505cfc ["INT_ADD", "register:40f0:8", ["const:505cfc:8", "const:4:8"]]
+ 00505cfc ["CALL", null, ["callee:00c5e6f0:8"]]
- 00503acc bytes c15c1d94
+ 00505cfc bytes 7d621d94
~~~


<a id="compare-35f57d0e702017a3c7d89b0cbf4e620f"></a>

### [`00504108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504108.md) → [`00506338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506338.md) _ZNK5Botan10Data_StoreeqERKS0_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005492f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005492f8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0054b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b528.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00504154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504108.md#insn-00504154)
- 新版 [`00506384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506338.md#insn-00506384)

~~~diff
- 00504154 ["INT_ADD", "register:40f0:8", ["const:504154:8", "const:4:8"]]
- 00504154 ["CALL", null, ["callee:0054b528:8"]]
+ 00506384 ["INT_ADD", "register:40f0:8", ["const:506384:8", "const:4:8"]]
+ 00506384 ["CALL", null, ["callee:0054b528:8"]]
- 00504154 bytes 69140194
+ 00506384 bytes 69140194
~~~


<a id="compare-c62e2b628d767bbc92ee41a02c00d414"></a>

### [`005041e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/005041e4.md) → [`00506414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506414.md) _ZNK5Botan10Data_Store9has_valueERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00504250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/005041e4.md#insn-00504250)
- 新版 [`00506480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506414.md#insn-00506480)

~~~diff
- 00504250 ["INT_ADD", "register:40f0:8", ["const:504250:8", "const:4:8"]]
- 00504250 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00506480 ["INT_ADD", "register:40f0:8", ["const:506480:8", "const:4:8"]]
+ 00506480 ["CALL", null, ["callee:00c5cca0:8"]]
- 00504250 bytes 4c541d94
+ 00506480 bytes 085a1d94
~~~


<a id="compare-19bd2f8105377245adde5988ae07fe53"></a>

### [`005042a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/005042a4.md) → [`005064d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/005064d4.md) _ZNK5Botan10Data_Store10search_forENSt6__ndk18functionIFbNS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES8_EEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ae00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae00.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00549444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549444.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5e720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e720.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0054b674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b674.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00504334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/005042a4.md#insn-00504334) · [`00504360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/005042a4.md#insn-00504360) · [`0050437c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/005042a4.md#insn-0050437c)
- 新版 [`00506564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/005064d4.md#insn-00506564) · [`00506590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/005064d4.md#insn-00506590) · [`005065ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/005064d4.md#insn-005065ac)

~~~diff
- 00504334 ["INT_ADD", "register:40f0:8", ["const:504334:8", "const:4:8"]]
- 00504334 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00506564 ["INT_ADD", "register:40f0:8", ["const:506564:8", "const:4:8"]]
+ 00506564 ["CALL", null, ["callee:0043e0c0:8"]]
- 00504334 bytes d7defc97
+ 00506564 bytes d7defc97
- 00504360 ["INT_ADD", "register:40f0:8", ["const:504360:8", "const:4:8"]]
- 00504360 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00506590 ["INT_ADD", "register:40f0:8", ["const:506590:8", "const:4:8"]]
+ 00506590 ["CALL", null, ["callee:0043e0c0:8"]]
- 00504360 bytes ccdefc97
+ 00506590 bytes ccdefc97
- 0050437c ["COPY", "register:0:8", ["register:4040:8"]]
- 0050437c ["INT_ADD", "register:40f0:8", ["const:50437c:8", "const:4:8"]]
- 0050437c ["CALLIND", null, ["register:0:8"]]
+ 005065ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 005065ac ["INT_ADD", "register:40f0:8", ["const:5065ac:8", "const:4:8"]]
+ 005065ac ["CALLIND", null, ["register:0:8"]]
- 0050437c bytes 00013fd6
+ 005065ac bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eaae5e2b5309216e443d56c99873855b"></a>

### [`00504530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504530.md) → [`00506760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506760.md) _ZNK5Botan10Data_Store3getERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ae10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae10.md) · 呼出先 3件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00548408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548408.md)
- 新版 呼出元 1件 [`00c5e730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e730.md) · 呼出先 3件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md) [`0054a638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a638.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050454c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504530.md#insn-0050454c) · [`005045a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504530.md#insn-005045a4) · [`005045b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504530.md#insn-005045b8)
- 新版 [`0050677c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506760.md#insn-0050677c) · [`005067d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506760.md#insn-005067d4) · [`005067e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506760.md#insn-005067e8)

~~~diff
- 0050454c ["INT_ADD", "register:40f0:8", ["const:50454c:8", "const:4:8"]]
- 0050454c ["CALL", null, ["callee:0054a638:8"]]
+ 0050677c ["INT_ADD", "register:40f0:8", ["const:50677c:8", "const:4:8"]]
+ 0050677c ["CALL", null, ["callee:0054a638:8"]]
- 0050454c bytes af0f0194
+ 0050677c bytes af0f0194
- 005045a4 ["INT_ADD", "register:40f0:8", ["const:5045a4:8", "const:4:8"]]
- 005045a4 ["CALL", null, ["callee:0054331c:8"]]
+ 005067d4 ["INT_ADD", "register:40f0:8", ["const:5067d4:8", "const:4:8"]]
+ 005067d4 ["CALL", null, ["callee:0054331c:8"]]
- 005045a4 bytes d2f20094
+ 005067d4 bytes d2f20094
- 005045b8 ["INT_ADD", "register:40f0:8", ["const:5045b8:8", "const:4:8"]]
- 005045b8 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005067e8 ["INT_ADD", "register:40f0:8", ["const:5067e8:8", "const:4:8"]]
+ 005067e8 ["CALL", null, ["callee:0043e0c0:8"]]
- 005045b8 bytes 36defc97
+ 005067e8 bytes 36defc97
~~~


<a id="compare-57e5bd229461b7a9ed226080fecceec6"></a>

### [`00504d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504d38.md) → [`00506f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506f68.md) _ZN5Botan10Data_Store3addERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEj

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ac0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00501740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d3e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00504d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504d38.md#insn-00504d68) · [`00504d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504d38.md#insn-00504d78) · [`00504d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504d38.md#insn-00504d88)
- 新版 [`00506f98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506f68.md#insn-00506f98) · [`00506fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506f68.md#insn-00506fa8) · [`00506fb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506f68.md#insn-00506fb8)

~~~diff
- 00504d68 ["INT_ADD", "register:40f0:8", ["const:504d68:8", "const:4:8"]]
- 00504d68 ["CALL", null, ["callee:00c5d3e0:8"]]
+ 00506f98 ["INT_ADD", "register:40f0:8", ["const:506f98:8", "const:4:8"]]
+ 00506f98 ["CALL", null, ["callee:00c5d3e0:8"]]
- 00504d68 bytes 56531d94
+ 00506f98 bytes 12591d94
- 00504d78 ["INT_ADD", "register:40f0:8", ["const:504d78:8", "const:4:8"]]
- 00504d78 ["CALL", null, ["callee:00501740:8"]]
+ 00506fa8 ["INT_ADD", "register:40f0:8", ["const:506fa8:8", "const:4:8"]]
+ 00506fa8 ["CALL", null, ["callee:00501740:8"]]
- 00504d78 bytes e6e9ff97
+ 00506fa8 bytes e6e9ff97
- 00504d88 ["INT_ADD", "register:40f0:8", ["const:504d88:8", "const:4:8"]]
- 00504d88 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00506fb8 ["INT_ADD", "register:40f0:8", ["const:506fb8:8", "const:4:8"]]
+ 00506fb8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00504d88 bytes 16511d94
+ 00506fb8 bytes d2561d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb9e91006ca66d4465aa7b105991201d"></a>

### [`00505100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505100.md) → [`00507330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/00507330.md) _ZN5Botan10Data_Store3addERKNSt6__ndk18multimapINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES8_NS1_4lessIS8_EENS6_INS1_4pai

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0053bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bee0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0053e110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e110.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050513c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505100.md#insn-0050513c)
- 新版 [`0050736c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/00507330.md#insn-0050736c)

~~~diff
- 0050513c ["INT_ADD", "register:40f0:8", ["const:50513c:8", "const:4:8"]]
- 0050513c ["CALL", null, ["callee:0053e110:8"]]
+ 0050736c ["INT_ADD", "register:40f0:8", ["const:50736c:8", "const:4:8"]]
+ 0050736c ["CALL", null, ["callee:0053e110:8"]]
- 0050513c bytes 69db0094
+ 0050736c bytes 69db0094
~~~


<a id="compare-38ebbbd26224237e69f5540cd1955ca3"></a>

### [`00505344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505344.md) → [`00507574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/00507574.md) _ZN5Botan7X509_DN13add_attributeERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md) [`00c5ae30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae30.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2d0.md) [`00c5e750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00505374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505344.md#insn-00505374) · [`00505384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505344.md#insn-00505384) · [`00505394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505344.md#insn-00505394)
- 新版 [`005075a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/00507574.md#insn-005075a4) · [`005075b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/00507574.md#insn-005075b4) · [`005075c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/00507574.md#insn-005075c4)

~~~diff
- 00505374 ["INT_ADD", "register:40f0:8", ["const:505374:8", "const:4:8"]]
- 00505374 ["CALL", null, ["callee:00c5d2d0:8"]]
+ 005075a4 ["INT_ADD", "register:40f0:8", ["const:5075a4:8", "const:4:8"]]
+ 005075a4 ["CALL", null, ["callee:00c5d2d0:8"]]
- 00505374 bytes 8f511d94
+ 005075a4 bytes 4b571d94
- 00505384 ["INT_ADD", "register:40f0:8", ["const:505384:8", "const:4:8"]]
- 00505384 ["CALL", null, ["callee:00c5e750:8"]]
+ 005075b4 ["INT_ADD", "register:40f0:8", ["const:5075b4:8", "const:4:8"]]
+ 005075b4 ["CALL", null, ["callee:00c5e750:8"]]
- 00505384 bytes ab561d94
+ 005075b4 bytes 675c1d94
- 00505394 ["INT_ADD", "register:40f0:8", ["const:505394:8", "const:4:8"]]
- 00505394 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005075c4 ["INT_ADD", "register:40f0:8", ["const:5075c4:8", "const:4:8"]]
+ 005075c4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00505394 bytes 934f1d94
+ 005075c4 bytes 4f551d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9ebdc7b31926fe2c31ae220391c78dc1"></a>

### [`00505644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505644.md) → [`00507874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/00507874.md) FUN_00507874

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0052d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md) [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) · 呼出先 2件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md)
- 新版 呼出元 2件 [`0052fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052fab0.md) [`005308d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005308d4.md) · 呼出先 2件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050565c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505644.md#insn-0050565c)
- 新版 [`0050788c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/00507874.md#insn-0050788c)

~~~diff
- 0050565c ["INT_ADD", "register:40f0:8", ["const:50565c:8", "const:4:8"]]
- 0050565c ["CALL", null, ["callee:0053d530:8"]]
+ 0050788c ["INT_ADD", "register:40f0:8", ["const:50788c:8", "const:4:8"]]
+ 0050788c ["CALL", null, ["callee:0053d530:8"]]
- 0050565c bytes 29d70094
+ 0050788c bytes 29d70094
~~~


<a id="compare-5b2a76a0af3316754547eb0b70e25f42"></a>

### [`00507e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507e24.md) → [`0050a054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a054.md) _ZNK5Botan16X509_Certificate16subject_alt_nameEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005076dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/005076dc.md) · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 1件 [`0050990c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00509/0050990c.md) · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00507e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507e24.md#insn-00507e2c)
- 新版 [`0050a05c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a054.md#insn-0050a05c)

~~~diff
- 00507e2c ["INT_ADD", "register:40f0:8", ["const:507e2c:8", "const:4:8"]]
- 00507e2c ["CALL", null, ["callee:00c5e640:8"]]
+ 0050a05c ["INT_ADD", "register:40f0:8", ["const:50a05c:8", "const:4:8"]]
+ 0050a05c ["CALL", null, ["callee:00c5e640:8"]]
- 00507e2c bytes bd4b1d94
+ 0050a05c bytes 79511d94
~~~


<a id="compare-a993352eb7084f448ecaf6ba39d2cb75"></a>

### [`00508174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508174.md) → [`0050a3a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a3a4.md) _ZNK5Botan7X509_DN13get_attributeERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ae90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae90.md) · 呼出先 7件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`0054b5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054b5e4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5e7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e7b0.md) · 呼出先 7件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md) [`0054d814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054d814.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005081a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508174.md#insn-005081a8) · [`005081b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508174.md#insn-005081b4) · [`005081c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508174.md#insn-005081c4)
- 新版 [`0050a3d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a3a4.md#insn-0050a3d8) · [`0050a3e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a3a4.md#insn-0050a3e4) · [`0050a3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a3a4.md#insn-0050a3f4)

~~~diff
- 005081a8 ["INT_ADD", "register:40f0:8", ["const:5081a8:8", "const:4:8"]]
- 005081a8 ["CALL", null, ["callee:00c5e7c0:8"]]
+ 0050a3d8 ["INT_ADD", "register:40f0:8", ["const:50a3d8:8", "const:4:8"]]
+ 0050a3d8 ["CALL", null, ["callee:00c5e7c0:8"]]
- 005081a8 bytes 3e4b1d94
+ 0050a3d8 bytes fa501d94
- 005081b4 ["INT_ADD", "register:40f0:8", ["const:5081b4:8", "const:4:8"]]
- 005081b4 ["CALL", null, ["callee:00c5d2d0:8"]]
+ 0050a3e4 ["INT_ADD", "register:40f0:8", ["const:50a3e4:8", "const:4:8"]]
+ 0050a3e4 ["CALL", null, ["callee:00c5d2d0:8"]]
- 005081b4 bytes ff451d94
+ 0050a3e4 bytes bb4b1d94
- 005081c4 ["INT_ADD", "register:40f0:8", ["const:5081c4:8", "const:4:8"]]
- 005081c4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0050a3f4 ["INT_ADD", "register:40f0:8", ["const:50a3f4:8", "const:4:8"]]
+ 0050a3f4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005081c4 bytes 07441d94
+ 0050a3f4 bytes c3491d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-23b2039c4dcaf688a80c2eccc60c0b86"></a>

### [`00508e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508e7c.md) → [`0050b0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b0ac.md) _ZNK5Botan7X509_DN14get_attributesEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ad50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad50.md) · 呼出先 4件 [`0054b3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054b3dc.md) [`0054b50c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054b50c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5e670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e670.md) · 呼出先 4件 [`0054d60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054d60c.md) [`0054d73c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054d73c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00508efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508e7c.md#insn-00508efc) · [`00508f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508e7c.md#insn-00508f08) · [`00508f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508e7c.md#insn-00508f18)
- 新版 [`0050b12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b0ac.md#insn-0050b12c) · [`0050b138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b0ac.md#insn-0050b138) · [`0050b148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b0ac.md#insn-0050b148)

~~~diff
- 00508efc ["INT_ADD", "register:40f0:8", ["const:508efc:8", "const:4:8"]]
- 00508efc ["CALL", null, ["callee:0054d73c:8"]]
+ 0050b12c ["INT_ADD", "register:40f0:8", ["const:50b12c:8", "const:4:8"]]
+ 0050b12c ["CALL", null, ["callee:0054d73c:8"]]
- 00508efc bytes 84090194
+ 0050b12c bytes 84090194
- 00508f08 ["INT_ADD", "register:40f0:8", ["const:508f08:8", "const:4:8"]]
- 00508f08 ["CALL", null, ["callee:0054d60c:8"]]
+ 0050b138 ["INT_ADD", "register:40f0:8", ["const:50b138:8", "const:4:8"]]
+ 0050b138 ["CALL", null, ["callee:0054d60c:8"]]
- 00508f08 bytes 35090194
+ 0050b138 bytes 35090194
- 00508f18 ["INT_ADD", "register:40f0:8", ["const:508f18:8", "const:4:8"]]
- 00508f18 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0050b148 ["INT_ADD", "register:40f0:8", ["const:50b148:8", "const:4:8"]]
+ 0050b148 ["CALL", null, ["callee:00c5cb00:8"]]
- 00508f18 bytes b2401d94
+ 0050b148 bytes 6e461d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-231333fdea44526774d91b5a52165ec4"></a>

### [`00509074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509074.md) → [`0050b2a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b2a4.md) FUN_0050b2a4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00509090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509074.md#insn-00509090)
- 新版 [`0050b2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b2a4.md#insn-0050b2c0)

~~~diff
- 00509090 ["INT_ADD", "register:40f0:8", ["const:509090:8", "const:4:8"]]
- 00509090 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0050b2c0 ["INT_ADD", "register:40f0:8", ["const:50b2c0:8", "const:4:8"]]
+ 0050b2c0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00509090 bytes 54401d94
+ 0050b2c0 bytes 10461d94
~~~


<a id="compare-5b2781b7aa1984c8eb17e5d5d9e0688d"></a>

### [`00509498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509498.md) → [`0050b6c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b6c8.md) FUN_0050b6c8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005094b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509498.md#insn-005094b4)
- 新版 [`0050b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b6c8.md#insn-0050b6e4)

~~~diff
- 005094b4 ["INT_ADD", "register:40f0:8", ["const:5094b4:8", "const:4:8"]]
- 005094b4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0050b6e4 ["INT_ADD", "register:40f0:8", ["const:50b6e4:8", "const:4:8"]]
+ 0050b6e4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005094b4 bytes 4b3f1d94
+ 0050b6e4 bytes 07451d94
~~~


<a id="compare-0f9f296c0576052b396fdbae00c067af"></a>

### [`00509b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509b10.md) → [`0050bd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050bd40.md) _ZN5BotanneERKNS_7X509_DNES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad40.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e660.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00509b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509b10.md#insn-00509b18)
- 新版 [`0050bd48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050bd40.md#insn-0050bd48)

~~~diff
- 00509b18 ["INT_ADD", "register:40f0:8", ["const:509b18:8", "const:4:8"]]
- 00509b18 ["CALL", null, ["callee:00c5e660:8"]]
+ 0050bd48 ["INT_ADD", "register:40f0:8", ["const:50bd48:8", "const:4:8"]]
+ 0050bd48 ["CALL", null, ["callee:00c5e660:8"]]
- 00509b18 bytes 8a441d94
+ 0050bd48 bytes 464a1d94
~~~


<a id="compare-3f8388c0fce9807a547b87c593730b41"></a>

### [`00509ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509ee8.md) → [`0050c118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050c/0050c118.md) _ZNK5Botan4OCSP7Request13base64_encodeEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f00.md) [`00c5aee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aee0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d820.md) [`00c5e800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e800.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00509f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509ee8.md#insn-00509f0c) · [`00509f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509ee8.md#insn-00509f1c) · [`00509f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509ee8.md#insn-00509f2c)
- 新版 [`0050c13c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050c/0050c118.md#insn-0050c13c) · [`0050c14c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050c/0050c118.md#insn-0050c14c) · [`0050c15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050c/0050c118.md#insn-0050c15c)

~~~diff
- 00509f0c ["INT_ADD", "register:40f0:8", ["const:509f0c:8", "const:4:8"]]
- 00509f0c ["CALL", null, ["callee:00c5e800:8"]]
+ 0050c13c ["INT_ADD", "register:40f0:8", ["const:50c13c:8", "const:4:8"]]
+ 0050c13c ["CALL", null, ["callee:00c5e800:8"]]
- 00509f0c bytes f5431d94
+ 0050c13c bytes b1491d94
- 00509f1c ["INT_ADD", "register:40f0:8", ["const:509f1c:8", "const:4:8"]]
- 00509f1c ["CALL", null, ["callee:00c5d820:8"]]
+ 0050c14c ["INT_ADD", "register:40f0:8", ["const:50c14c:8", "const:4:8"]]
+ 0050c14c ["CALL", null, ["callee:00c5d820:8"]]
- 00509f1c bytes f93f1d94
+ 0050c14c bytes b5451d94
- 00509f2c ["INT_ADD", "register:40f0:8", ["const:509f2c:8", "const:4:8"]]
- 00509f2c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0050c15c ["INT_ADD", "register:40f0:8", ["const:50c15c:8", "const:4:8"]]
+ 0050c15c ["CALL", null, ["callee:00c5cb00:8"]]
- 00509f2c bytes ad3c1d94
+ 0050c15c bytes 69421d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88734c2f30e621d65ea7939a11d2e311"></a>

### [`0050b6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b6cc.md) → [`0050d8fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d8fc.md) FUN_0050d8fc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005110c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/005110c8.md) · 呼出先 2件 [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005132f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/005132f8.md) · 呼出先 2件 [`0053d9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d9c4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050b6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b6cc.md#insn-0050b6e8) · [`0050b720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b6cc.md#insn-0050b720)
- 新版 [`0050d918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d8fc.md#insn-0050d918) · [`0050d950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d8fc.md#insn-0050d950)

~~~diff
- 0050b6e8 ["INT_ADD", "register:40f0:8", ["const:50b6e8:8", "const:4:8"]]
- 0050b6e8 ["CALL", null, ["callee:0053d9c4:8"]]
+ 0050d918 ["INT_ADD", "register:40f0:8", ["const:50d918:8", "const:4:8"]]
+ 0050d918 ["CALL", null, ["callee:0053d9c4:8"]]
- 0050b6e8 bytes 2bc00094
+ 0050d918 bytes 2bc00094
- 0050b720 ["INT_ADD", "register:40f0:8", ["const:50b720:8", "const:4:8"]]
- 0050b720 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0050d950 ["INT_ADD", "register:40f0:8", ["const:50d950:8", "const:4:8"]]
+ 0050d950 ["CALL", null, ["callee:00c5cb00:8"]]
- 0050b720 bytes b0361d94
+ 0050d950 bytes 6c3c1d94
~~~


<a id="compare-1cc6865d0396c83f6d1ca27ae86807ef"></a>

### [`0050b750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b750.md) → [`0050d980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d980.md) FUN_0050d980

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005409ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/005409ac.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00542bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542bdc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050b788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b750.md#insn-0050b788)
- 新版 [`0050d9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d980.md#insn-0050d9b8)

~~~diff
- 0050b788 ["INT_ADD", "register:40f0:8", ["const:50b788:8", "const:4:8"]]
- 0050b788 ["CALL", null, ["callee:00542bdc:8"]]
+ 0050d9b8 ["INT_ADD", "register:40f0:8", ["const:50d9b8:8", "const:4:8"]]
+ 0050d9b8 ["CALL", null, ["callee:00542bdc:8"]]
- 0050b788 bytes 89d40094
+ 0050d9b8 bytes 89d40094
~~~


<a id="compare-279897a5c96925a2afd49c690b6d3ee0"></a>

### [`0050b7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b7bc.md) → [`0050d9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d9ec.md) FUN_0050d9ec

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050b7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b7bc.md#insn-0050b7fc)
- 新版 [`0050da2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d9ec.md#insn-0050da2c)

~~~diff
- 0050b7fc ["COPY", "register:0:8", ["register:4040:8"]]
- 0050b7fc ["INT_ADD", "register:40f0:8", ["const:50b7fc:8", "const:4:8"]]
- 0050b7fc ["CALLIND", null, ["register:0:8"]]
+ 0050da2c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0050da2c ["INT_ADD", "register:40f0:8", ["const:50da2c:8", "const:4:8"]]
+ 0050da2c ["CALLIND", null, ["register:0:8"]]
- 0050b7fc bytes 00013fd6
+ 0050da2c bytes 00013fd6
~~~


<a id="compare-5a334b6fd984544c48ed1e1bee061aba"></a>

### [`0050c348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c348.md) → [`0050e578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050e578.md) _ZNK5Botan16X509_Certificate13allowed_usageENS_15Key_ConstraintsE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050c35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c348.md#insn-0050c35c) · [`0050c36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c348.md#insn-0050c36c)
- 新版 [`0050e58c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050e578.md#insn-0050e58c) · [`0050e59c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050e578.md#insn-0050e59c)

~~~diff
- 0050c35c ["INT_ADD", "register:40f0:8", ["const:50c35c:8", "const:4:8"]]
- 0050c35c ["CALL", null, ["callee:00c5e640:8"]]
+ 0050e58c ["INT_ADD", "register:40f0:8", ["const:50e58c:8", "const:4:8"]]
+ 0050e58c ["CALL", null, ["callee:00c5e640:8"]]
- 0050c35c bytes 713a1d94
+ 0050e58c bytes 2d401d94
- 0050c36c ["INT_ADD", "register:40f0:8", ["const:50c36c:8", "const:4:8"]]
- 0050c36c ["CALL", null, ["callee:00c5e640:8"]]
+ 0050e59c ["INT_ADD", "register:40f0:8", ["const:50e59c:8", "const:4:8"]]
+ 0050e59c ["CALL", null, ["callee:00c5e640:8"]]
- 0050c36c bytes 6d3a1d94
+ 0050e59c bytes 29401d94
~~~


<a id="compare-48bc32aeca0a993aae5f3f28c3844253"></a>

### [`0050c390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c390.md) → [`0050e5c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050e5c0.md) _ZNK5Botan16X509_Certificate22allowed_extended_usageERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5af70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5af70.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 1件 [`00c5e890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e890.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2d0.md) [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c390.md#insn-0050c3b8) · [`0050c3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c390.md#insn-0050c3c0) · [`0050c434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c390.md#insn-0050c434)
- 新版 [`0050e5e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050e5c0.md#insn-0050e5e8) · [`0050e5f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050e5c0.md#insn-0050e5f0) · [`0050e664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050e5c0.md#insn-0050e664)

~~~diff
- 0050c3b8 ["INT_ADD", "register:40f0:8", ["const:50c3b8:8", "const:4:8"]]
- 0050c3b8 ["CALL", null, ["callee:00c5d2d0:8"]]
+ 0050e5e8 ["INT_ADD", "register:40f0:8", ["const:50e5e8:8", "const:4:8"]]
+ 0050e5e8 ["CALL", null, ["callee:00c5d2d0:8"]]
- 0050c3b8 bytes 7e351d94
+ 0050e5e8 bytes 3a3b1d94
- 0050c3c0 ["INT_ADD", "register:40f0:8", ["const:50c3c0:8", "const:4:8"]]
- 0050c3c0 ["CALL", null, ["callee:00c5e640:8"]]
+ 0050e5f0 ["INT_ADD", "register:40f0:8", ["const:50e5f0:8", "const:4:8"]]
+ 0050e5f0 ["CALL", null, ["callee:00c5e640:8"]]
- 0050c3c0 bytes 583a1d94
+ 0050e5f0 bytes 14401d94
- 0050c434 ["INT_ADD", "register:40f0:8", ["const:50c434:8", "const:4:8"]]
- 0050c434 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0050e664 ["INT_ADD", "register:40f0:8", ["const:50e664:8", "const:4:8"]]
+ 0050e664 ["CALL", null, ["callee:00c5cb00:8"]]
- 0050c434 bytes 6b331d94
+ 0050e664 bytes 27391d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca2e1c9afa937cbb5904c167a25431f7"></a>

### [`0050cf7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050cf7c.md) → [`0050f1ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f1ac.md) _ZNK5Botan16X509_Certificate13raw_issuer_dnEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050cf84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050cf7c.md#insn-0050cf84)
- 新版 [`0050f1b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f1ac.md#insn-0050f1b4)

~~~diff
- 0050cf84 ["INT_ADD", "register:40f0:8", ["const:50cf84:8", "const:4:8"]]
- 0050cf84 ["CALL", null, ["callee:00c5e640:8"]]
+ 0050f1b4 ["INT_ADD", "register:40f0:8", ["const:50f1b4:8", "const:4:8"]]
+ 0050f1b4 ["CALL", null, ["callee:00c5e640:8"]]
- 0050cf84 bytes 67371d94
+ 0050f1b4 bytes 233d1d94
~~~


<a id="compare-12a0873d006f8a1f96bea42c0030e103"></a>

### [`0050cf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050cf94.md) → [`0050f1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f1c4.md) _ZNK5Botan4OCSP6CertID11encode_intoERNS_11DER_EncoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c599e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599e0.md) [`00c59a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a00.md) [`00c59b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b50.md) [`00c59e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e40.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5d300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d300.md) [`00c5d320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d320.md) [`00c5d470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d470.md) [`00c5d760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d760.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050cfb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050cf94.md#insn-0050cfb4) · [`0050cfc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050cf94.md#insn-0050cfc8) · [`0050cfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050cf94.md#insn-0050cfe0)
- 新版 [`0050f1e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f1c4.md#insn-0050f1e4) · [`0050f1f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f1c4.md#insn-0050f1f8) · [`0050f210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f1c4.md#insn-0050f210)

~~~diff
- 0050cfb4 ["INT_ADD", "register:40f0:8", ["const:50cfb4:8", "const:4:8"]]
- 0050cfb4 ["CALL", null, ["callee:00c5d300:8"]]
+ 0050f1e4 ["INT_ADD", "register:40f0:8", ["const:50f1e4:8", "const:4:8"]]
+ 0050f1e4 ["CALL", null, ["callee:00c5d300:8"]]
- 0050cfb4 bytes 8b321d94
+ 0050f1e4 bytes 47381d94
- 0050cfc8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0050cfc8 ["INT_ADD", "register:40f0:8", ["const:50cfc8:8", "const:4:8"]]
- 0050cfc8 ["CALLIND", null, ["register:0:8"]]
+ 0050f1f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0050f1f8 ["INT_ADD", "register:40f0:8", ["const:50f1f8:8", "const:4:8"]]
+ 0050f1f8 ["CALLIND", null, ["register:0:8"]]
- 0050cfc8 bytes 00013fd6
+ 0050f1f8 bytes 00013fd6
- 0050cfe0 ["INT_ADD", "register:40f0:8", ["const:50cfe0:8", "const:4:8"]]
- 0050cfe0 ["CALL", null, ["callee:00c5d470:8"]]
+ 0050f210 ["INT_ADD", "register:40f0:8", ["const:50f210:8", "const:4:8"]]
+ 0050f210 ["CALL", null, ["callee:00c5d470:8"]]
- 0050cfe0 bytes dc321d94
+ 0050f210 bytes 98381d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d54f2fcb08329105ef08d5a44de17edb"></a>

### [`0050e0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e0c0.md) → [`005102f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/005102f0.md) FUN_005102f0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050e0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e0c0.md#insn-0050e0dc) · [`0050e0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e0c0.md#insn-0050e0fc)
- 新版 [`0051030c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/005102f0.md#insn-0051030c) · [`0051032c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/005102f0.md#insn-0051032c)

~~~diff
- 0050e0dc ["INT_ADD", "register:40f0:8", ["const:50e0dc:8", "const:4:8"]]
- 0050e0dc ["CALL", null, ["callee:00c58950:8"]]
+ 0051030c ["INT_ADD", "register:40f0:8", ["const:51030c:8", "const:4:8"]]
+ 0051030c ["CALL", null, ["callee:00c58950:8"]]
- 0050e0dc bytes d11b1d94
+ 0051030c bytes 91211d94
- 0050e0fc ["COPY", "register:0:8", ["register:4040:8"]]
- 0050e0fc ["INT_ADD", "register:40f0:8", ["const:50e0fc:8", "const:4:8"]]
- 0050e0fc ["CALLIND", null, ["register:0:8"]]
+ 0051032c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0051032c ["INT_ADD", "register:40f0:8", ["const:51032c:8", "const:4:8"]]
+ 0051032c ["CALLIND", null, ["register:0:8"]]
- 0050e0fc bytes 00013fd6
+ 0051032c bytes 00013fd6
~~~


<a id="compare-0b6d0714aa81c5bb386cadfe4f7b29b5"></a>

### [`0050f3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f3dc.md) → [`0051160c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/0051160c.md) FUN_0051160c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0054a79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a79c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0054c9cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c9cc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050f3f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f3dc.md#insn-0050f3f8)
- 新版 [`00511628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/0051160c.md#insn-00511628)

~~~diff
- 0050f3f8 ["INT_ADD", "register:40f0:8", ["const:50f3f8:8", "const:4:8"]]
- 0050f3f8 ["CALL", null, ["callee:0054c9cc:8"]]
+ 00511628 ["INT_ADD", "register:40f0:8", ["const:511628:8", "const:4:8"]]
+ 00511628 ["CALL", null, ["callee:0054c9cc:8"]]
- 0050f3f8 bytes e9ec0094
+ 00511628 bytes e9ec0094
~~~


<a id="compare-be6e9a1849712a4f3d191d60bccae3d8"></a>

### [`0050f514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f514.md) → [`00511744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511744.md) _ZNK5Botan14PKCS10_Request18challenge_passwordEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c5aff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aff0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5e910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e910.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050f524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f514.md#insn-0050f524)
- 新版 [`00511754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511744.md#insn-00511754)

~~~diff
- 0050f524 ["INT_ADD", "register:40f0:8", ["const:50f524:8", "const:4:8"]]
- 0050f524 ["CALL", null, ["callee:00c5e910:8"]]
+ 00511754 ["INT_ADD", "register:40f0:8", ["const:511754:8", "const:4:8"]]
+ 00511754 ["CALL", null, ["callee:00c5e910:8"]]
- 0050f524 bytes b32e1d94
+ 00511754 bytes 6f341d94
~~~


<a id="compare-c34099b9ae208e6d5c7a23b72e344af0"></a>

### [`0050f568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f568.md) → [`00511798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511798.md) _ZNK5Botan14PKCS10_Request14raw_public_keyEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e910.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050f570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f568.md#insn-0050f570)
- 新版 [`005117a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511798.md#insn-005117a0)

~~~diff
- 0050f570 ["INT_ADD", "register:40f0:8", ["const:50f570:8", "const:4:8"]]
- 0050f570 ["CALL", null, ["callee:00c5e910:8"]]
+ 005117a0 ["INT_ADD", "register:40f0:8", ["const:5117a0:8", "const:4:8"]]
+ 005117a0 ["CALL", null, ["callee:00c5e910:8"]]
- 0050f570 bytes a02e1d94
+ 005117a0 bytes 5c341d94
~~~


<a id="compare-e8682a906380b1c9e82f01a80062cb5f"></a>

### [`0050f580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f580.md) → [`005117b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/005117b0.md) _ZNK5Botan14PKCS10_Request16subject_alt_nameEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e910.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050f588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f580.md#insn-0050f588)
- 新版 [`005117b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/005117b0.md#insn-005117b8)

~~~diff
- 0050f588 ["INT_ADD", "register:40f0:8", ["const:50f588:8", "const:4:8"]]
- 0050f588 ["CALL", null, ["callee:00c5e910:8"]]
+ 005117b8 ["INT_ADD", "register:40f0:8", ["const:5117b8:8", "const:4:8"]]
+ 005117b8 ["CALL", null, ["callee:00c5e910:8"]]
- 0050f588 bytes 9a2e1d94
+ 005117b8 bytes 56341d94
~~~


<a id="compare-e4b9a0a1321595f308fa454eff92cd93"></a>

### [`0050f598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f598.md) → [`005117c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/005117c8.md) _ZNK5Botan14PKCS10_Request10extensionsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e910.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050f5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f598.md#insn-0050f5a0)
- 新版 [`005117d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/005117c8.md#insn-005117d0)

~~~diff
- 0050f5a0 ["INT_ADD", "register:40f0:8", ["const:50f5a0:8", "const:4:8"]]
- 0050f5a0 ["CALL", null, ["callee:00c5e910:8"]]
+ 005117d0 ["INT_ADD", "register:40f0:8", ["const:5117d0:8", "const:4:8"]]
+ 005117d0 ["CALL", null, ["callee:00c5e910:8"]]
- 0050f5a0 bytes 942e1d94
+ 005117d0 bytes 50341d94
~~~


<a id="compare-a9e66a7aea85a92fb84c04ba024464ea"></a>

### [`0050f728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f728.md) → [`00511958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511958.md) _ZNK5Botan10Extensions3getERKNS_3OIDE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5adf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5adf0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e710.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050f738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f728.md#insn-0050f738) · [`0050f748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f728.md#insn-0050f748)
- 新版 [`00511968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511958.md#insn-00511968) · [`00511978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511958.md#insn-00511978)

~~~diff
- 0050f738 ["INT_ADD", "register:40f0:8", ["const:50f738:8", "const:4:8"]]
- 0050f738 ["CALL", null, ["callee:00c5e710:8"]]
+ 00511968 ["INT_ADD", "register:40f0:8", ["const:511968:8", "const:4:8"]]
+ 00511968 ["CALL", null, ["callee:00c5e710:8"]]
- 0050f738 bytes ae2d1d94
+ 00511968 bytes 6a331d94
- 0050f748 ["COPY", "register:0:8", ["register:4040:8"]]
- 0050f748 ["INT_ADD", "register:40f0:8", ["const:50f748:8", "const:4:8"]]
- 0050f748 ["CALLIND", null, ["register:0:8"]]
+ 00511978 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00511978 ["INT_ADD", "register:40f0:8", ["const:511978:8", "const:4:8"]]
+ 00511978 ["CALLIND", null, ["register:0:8"]]
- 0050f748 bytes 00013fd6
+ 00511978 bytes 00013fd6
~~~


<a id="compare-045700925efbcf549d176825c6662dfc"></a>

### [`00510280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510280.md) → [`005124b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/005124b0.md) _ZNK5Botan16X509_Certificate10is_CA_certEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00510288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510280.md#insn-00510288)
- 新版 [`005124b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/005124b0.md#insn-005124b8)

~~~diff
- 00510288 ["INT_ADD", "register:40f0:8", ["const:510288:8", "const:4:8"]]
- 00510288 ["CALL", null, ["callee:00c5e640:8"]]
+ 005124b8 ["INT_ADD", "register:40f0:8", ["const:5124b8:8", "const:4:8"]]
+ 005124b8 ["CALL", null, ["callee:00c5e640:8"]]
- 00510288 bytes a62a1d94
+ 005124b8 bytes 62301d94
~~~


<a id="compare-43658e5983244e973a8dfb26bf8db8c2"></a>

### [`00510298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510298.md) → [`005124c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/005124c8.md) FUN_005124c8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0050fdb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050fdb8.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 1件 [`00511fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511fe8.md) · 呼出先 5件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005102bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510298.md#insn-005102bc) · [`00510304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510298.md#insn-00510304) · [`00510324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510298.md#insn-00510324)
- 新版 [`005124ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/005124c8.md#insn-005124ec) · [`00512534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/005124c8.md#insn-00512534) · [`00512554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/005124c8.md#insn-00512554)

~~~diff
- 005102bc ["INT_ADD", "register:40f0:8", ["const:5102bc:8", "const:4:8"]]
- 005102bc ["CALL", null, ["callee:00c5cc30:8"]]
+ 005124ec ["INT_ADD", "register:40f0:8", ["const:5124ec:8", "const:4:8"]]
+ 005124ec ["CALL", null, ["callee:00c5cc30:8"]]
- 005102bc bytes 15241d94
+ 005124ec bytes d1291d94
- 00510304 ["INT_ADD", "register:40f0:8", ["const:510304:8", "const:4:8"]]
- 00510304 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00512534 ["INT_ADD", "register:40f0:8", ["const:512534:8", "const:4:8"]]
+ 00512534 ["CALL", null, ["callee:00c5cae0:8"]]
- 00510304 bytes af231d94
+ 00512534 bytes 6b291d94
- 00510324 ["INT_ADD", "register:40f0:8", ["const:510324:8", "const:4:8"]]
- 00510324 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00512554 ["INT_ADD", "register:40f0:8", ["const:512554:8", "const:4:8"]]
+ 00512554 ["CALL", null, ["callee:00c5cb90:8"]]
- 00510324 bytes d3231d94
+ 00512554 bytes 8f291d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dcd56a109b682447861d300c484d1a90"></a>

### [`0051038c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/0051038c.md) → [`005125bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/005125bc.md) FUN_005125bc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0061492c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/0061492c.md) [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) [`0073dbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073d/0073dbb8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 9件 [`00608f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00608/00608f30.md) [`00616978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00616/00616978.md) [`00651104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00651/00651104.md) [`006f49b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f4/006f49b8.md) [`0073fccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073f/0073fccc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005103a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/0051038c.md#insn-005103a8)
- 新版 [`005125d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/005125bc.md#insn-005125d8)

~~~diff
- 005103a8 ["INT_ADD", "register:40f0:8", ["const:5103a8:8", "const:4:8"]]
- 005103a8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005125d8 ["INT_ADD", "register:40f0:8", ["const:5125d8:8", "const:4:8"]]
+ 005125d8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005103a8 bytes 8e231d94
+ 005125d8 bytes 4a291d94
~~~


<a id="compare-fd9e70e066ebf7bb9c06b3fa0a448e2f"></a>

### [`005119a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/005119a8.md) → [`00513bd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/00513bd8.md) FUN_00513bd8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005110c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/005110c8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005132f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/005132f8.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005119f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/005119a8.md#insn-005119f0)
- 新版 [`00513c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/00513bd8.md#insn-00513c20)

~~~diff
- 005119f0 ["INT_ADD", "register:40f0:8", ["const:5119f0:8", "const:4:8"]]
- 005119f0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00513c20 ["INT_ADD", "register:40f0:8", ["const:513c20:8", "const:4:8"]]
+ 00513c20 ["CALL", null, ["callee:00c5cb00:8"]]
- 005119f0 bytes fc1d1d94
+ 00513c20 bytes b8231d94
~~~


<a id="compare-49d5bd5e313381bc6dfb8c04a432cca4"></a>

### [`00512034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512034.md) → [`00514264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514264.md) _ZNK5Botan7X509_CA7new_crlERNS_21RandomNumberGeneratorEj

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md) [`00c5b0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b0a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d1d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d1d0.md) [`00c5e9c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e9c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00512068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512034.md#insn-00512068) · [`00512090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512034.md#insn-00512090) · [`005120e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512034.md#insn-005120e0)
- 新版 [`00514298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514264.md#insn-00514298) · [`005142c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514264.md#insn-005142c0) · [`00514310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514264.md#insn-00514310)

~~~diff
- 00512068 ["INT_ADD", "register:40f0:8", ["const:512068:8", "const:4:8"]]
- 00512068 ["CALL", null, ["callee:00c5d1d0:8"]]
+ 00514298 ["INT_ADD", "register:40f0:8", ["const:514298:8", "const:4:8"]]
+ 00514298 ["CALL", null, ["callee:00c5d1d0:8"]]
- 00512068 bytes 121e1d94
+ 00514298 bytes ce231d94
- 00512090 ["INT_ADD", "register:40f0:8", ["const:512090:8", "const:4:8"]]
- 00512090 ["CALL", null, ["callee:00c5e9c0:8"]]
+ 005142c0 ["INT_ADD", "register:40f0:8", ["const:5142c0:8", "const:4:8"]]
+ 005142c0 ["CALL", null, ["callee:00c5e9c0:8"]]
- 00512090 bytes 04241d94
+ 005142c0 bytes c0291d94
- 005120e0 ["INT_ADD", "register:40f0:8", ["const:5120e0:8", "const:4:8"]]
- 005120e0 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00514310 ["INT_ADD", "register:40f0:8", ["const:514310:8", "const:4:8"]]
+ 00514310 ["CALL", null, ["callee:00c5cb30:8"]]
- 005120e0 bytes 4c1c1d94
+ 00514310 bytes 08221d94
~~~


<a id="compare-1c6947c236f050a915ca4e488802c226"></a>

### [`005120e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/005120e4.md) → [`00514314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514314.md) _ZNK5Botan7X509_CA7new_crlERNS_21RandomNumberGeneratorENSt6__ndk16chrono10time_pointINS4_12system_clockENS4_8durationIxNS3_5ratioILl1ELl1000

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b0a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e9c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e9c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051211c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/005120e4.md#insn-0051211c) · [`00512168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/005120e4.md#insn-00512168)
- 新版 [`0051434c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514314.md#insn-0051434c) · [`00514398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514314.md#insn-00514398)

~~~diff
- 0051211c ["INT_ADD", "register:40f0:8", ["const:51211c:8", "const:4:8"]]
- 0051211c ["CALL", null, ["callee:00c5e9c0:8"]]
+ 0051434c ["INT_ADD", "register:40f0:8", ["const:51434c:8", "const:4:8"]]
+ 0051434c ["CALL", null, ["callee:00c5e9c0:8"]]
- 0051211c bytes e1231d94
+ 0051434c bytes 9d291d94
- 00512168 ["INT_ADD", "register:40f0:8", ["const:512168:8", "const:4:8"]]
- 00512168 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00514398 ["INT_ADD", "register:40f0:8", ["const:514398:8", "const:4:8"]]
+ 00514398 ["CALL", null, ["callee:00c5cb30:8"]]
- 00512168 bytes 2a1c1d94
+ 00514398 bytes e6211d94
~~~


<a id="compare-1dbf40fb82156d24c397ce5fd344e922"></a>

### [`0051216c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/0051216c.md) → [`0051439c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/0051439c.md) _ZNK5Botan7X509_CA10update_crlERKNS_8X509_CRLERKNSt6__ndk16vectorINS_9CRL_EntryENS4_9allocatorIS6_EEEERNS_21RandomNumberGeneratorEj

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md) [`00c5b0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b0b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d1d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d1d0.md) [`00c5e9d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e9d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00512198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/0051216c.md#insn-00512198)
- 新版 [`005143c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/0051439c.md#insn-005143c8)

~~~diff
- 00512198 ["INT_ADD", "register:40f0:8", ["const:512198:8", "const:4:8"]]
- 00512198 ["CALL", null, ["callee:00c5d1d0:8"]]
+ 005143c8 ["INT_ADD", "register:40f0:8", ["const:5143c8:8", "const:4:8"]]
+ 005143c8 ["CALL", null, ["callee:00c5d1d0:8"]]
- 00512198 bytes c61d1d94
+ 005143c8 bytes 82231d94
~~~


<a id="compare-83253054f37a75125aa4f601440607dd"></a>

### [`00512a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512a00.md) → [`00514c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514c30.md) FUN_00514c30

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00512a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512a00.md#insn-00512a4c) · [`00512a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512a00.md#insn-00512a60) · [`00512a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512a00.md#insn-00512a68)
- 新版 [`00514c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514c30.md#insn-00514c7c) · [`00514c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514c30.md#insn-00514c90) · [`00514c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514c30.md#insn-00514c98)

~~~diff
- 00512a4c ["INT_ADD", "register:40f0:8", ["const:512a4c:8", "const:4:8"]]
- 00512a4c ["CALL", null, ["callee:00c58950:8"]]
+ 00514c7c ["INT_ADD", "register:40f0:8", ["const:514c7c:8", "const:4:8"]]
+ 00514c7c ["CALL", null, ["callee:00c58950:8"]]
- 00512a4c bytes 75091d94
+ 00514c7c bytes 350f1d94
- 00512a60 ["COPY", "register:0:8", ["register:4040:8"]]
- 00512a60 ["INT_ADD", "register:40f0:8", ["const:512a60:8", "const:4:8"]]
- 00512a60 ["CALLIND", null, ["register:0:8"]]
+ 00514c90 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00514c90 ["INT_ADD", "register:40f0:8", ["const:514c90:8", "const:4:8"]]
+ 00514c90 ["CALLIND", null, ["register:0:8"]]
- 00512a60 bytes 00013fd6
+ 00514c90 bytes 00013fd6
- 00512a68 ["INT_ADD", "register:40f0:8", ["const:512a68:8", "const:4:8"]]
- 00512a68 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00514c98 ["INT_ADD", "register:40f0:8", ["const:514c98:8", "const:4:8"]]
+ 00514c98 ["CALL", null, ["callee:00c5cad0:8"]]
- 00512a68 bytes d2191d94
+ 00514c98 bytes 8e1f1d94
~~~


<a id="compare-7db5a48eacbd98b08fb9723b51cbb887"></a>

### [`00512a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512a98.md) → [`00514cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514cc8.md) _ZNK5Botan8X509_CRL11get_revokedEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00512aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512a98.md#insn-00512aa0)
- 新版 [`00514cd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514cc8.md#insn-00514cd0)

~~~diff
- 00512aa0 ["INT_ADD", "register:40f0:8", ["const:512aa0:8", "const:4:8"]]
- 00512aa0 ["CALL", null, ["callee:00c5e6a0:8"]]
+ 00514cd0 ["INT_ADD", "register:40f0:8", ["const:514cd0:8", "const:4:8"]]
+ 00514cd0 ["CALL", null, ["callee:00c5e6a0:8"]]
- 00512aa0 bytes b8201d94
+ 00514cd0 bytes 74261d94
~~~


<a id="compare-5f6bf516522c407b3c87934a88e6b63a"></a>

### [`00512ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512ab0.md) → [`00514ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514ce0.md) _ZNK5Botan8X509_CRL10crl_numberEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00512ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512ab0.md#insn-00512ab8)
- 新版 [`00514ce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514ce0.md#insn-00514ce8)

~~~diff
- 00512ab8 ["INT_ADD", "register:40f0:8", ["const:512ab8:8", "const:4:8"]]
- 00512ab8 ["CALL", null, ["callee:00c5e6a0:8"]]
+ 00514ce8 ["INT_ADD", "register:40f0:8", ["const:514ce8:8", "const:4:8"]]
+ 00514ce8 ["CALL", null, ["callee:00c5e6a0:8"]]
- 00512ab8 bytes b2201d94
+ 00514ce8 bytes 6e261d94
~~~


<a id="compare-f971860df798dccb4728c03c85bfd69d"></a>

### [`00512b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512b1c.md) → [`00514d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514d4c.md) _ZN5Botan17choose_sig_formatERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorI

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`005103d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/005103d0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`00512600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/00512600.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00512b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512b1c.md#insn-00512b58) · [`00512b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512b1c.md#insn-00512b68) · [`00512bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512b1c.md#insn-00512bb8)
- 新版 [`00514d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514d4c.md#insn-00514d88) · [`00514d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514d4c.md#insn-00514d98) · [`00514de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514d4c.md#insn-00514de8)

~~~diff
- 00512b58 ["INT_ADD", "register:40f0:8", ["const:512b58:8", "const:4:8"]]
- 00512b58 ["CALL", null, ["callee:00512600:8"]]
+ 00514d88 ["INT_ADD", "register:40f0:8", ["const:514d88:8", "const:4:8"]]
+ 00514d88 ["CALL", null, ["callee:00512600:8"]]
- 00512b58 bytes 1ef6ff97
+ 00514d88 bytes 1ef6ff97
- 00512b68 ["INT_ADD", "register:40f0:8", ["const:512b68:8", "const:4:8"]]
- 00512b68 ["CALL", null, ["callee:0046fa30:8"]]
+ 00514d98 ["INT_ADD", "register:40f0:8", ["const:514d98:8", "const:4:8"]]
+ 00514d98 ["CALL", null, ["callee:0046fa30:8"]]
- 00512b68 bytes 266bfd97
+ 00514d98 bytes 266bfd97
- 00512bb8 ["INT_ADD", "register:40f0:8", ["const:512bb8:8", "const:4:8"]]
- 00512bb8 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00514de8 ["INT_ADD", "register:40f0:8", ["const:514de8:8", "const:4:8"]]
+ 00514de8 ["CALL", null, ["callee:00c5cb30:8"]]
- 00512bb8 bytes 96191d94
+ 00514de8 bytes 521f1d94
~~~


<a id="compare-db063f0a33a5fa06637465403f400bb3"></a>

### [`00512d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512d84.md) → [`00514fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514fb4.md) FUN_00514fb4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00512da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512d84.md#insn-00512da0) · [`00512dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512d84.md#insn-00512dc0)
- 新版 [`00514fd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514fb4.md#insn-00514fd0) · [`00514ff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514fb4.md#insn-00514ff0)

~~~diff
- 00512da0 ["INT_ADD", "register:40f0:8", ["const:512da0:8", "const:4:8"]]
- 00512da0 ["CALL", null, ["callee:00c58950:8"]]
+ 00514fd0 ["INT_ADD", "register:40f0:8", ["const:514fd0:8", "const:4:8"]]
+ 00514fd0 ["CALL", null, ["callee:00c58950:8"]]
- 00512da0 bytes a0081d94
+ 00514fd0 bytes 600e1d94
- 00512dc0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00512dc0 ["INT_ADD", "register:40f0:8", ["const:512dc0:8", "const:4:8"]]
- 00512dc0 ["CALLIND", null, ["register:0:8"]]
+ 00514ff0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00514ff0 ["INT_ADD", "register:40f0:8", ["const:514ff0:8", "const:4:8"]]
+ 00514ff0 ["CALLIND", null, ["register:0:8"]]
- 00512dc0 bytes 00013fd6
+ 00514ff0 bytes 00013fd6
~~~


<a id="compare-04b78367f6c3ca427eb46ad0ba218af9"></a>

### [`005132f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/005132f8.md) → [`00515528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/00515528.md) _ZNK5Botan8X509_CRL10is_revokedERKNS_16X509_CertificateE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b0d0.md) · 呼出先 10件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c5e9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e9f0.md) · 呼出先 10件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00513330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/005132f8.md#insn-00513330) · [`0051333c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/005132f8.md#insn-0051333c) · [`00513348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/005132f8.md#insn-00513348)
- 新版 [`00515560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/00515528.md#insn-00515560) · [`0051556c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/00515528.md#insn-0051556c) · [`00515578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/00515528.md#insn-00515578)

~~~diff
- 00513330 ["INT_ADD", "register:40f0:8", ["const:513330:8", "const:4:8"]]
- 00513330 ["CALL", null, ["callee:00c5e640:8"]]
+ 00515560 ["INT_ADD", "register:40f0:8", ["const:515560:8", "const:4:8"]]
+ 00515560 ["CALL", null, ["callee:00c5e640:8"]]
- 00513330 bytes 7c1e1d94
+ 00515560 bytes 38241d94
- 0051333c ["INT_ADD", "register:40f0:8", ["const:51333c:8", "const:4:8"]]
- 0051333c ["CALL", null, ["callee:00c5e6a0:8"]]
+ 0051556c ["INT_ADD", "register:40f0:8", ["const:51556c:8", "const:4:8"]]
+ 0051556c ["CALL", null, ["callee:00c5e6a0:8"]]
- 0051333c bytes 911e1d94
+ 0051556c bytes 4d241d94
- 00513348 ["INT_ADD", "register:40f0:8", ["const:513348:8", "const:4:8"]]
- 00513348 ["CALL", null, ["callee:00c5e660:8"]]
+ 00515578 ["INT_ADD", "register:40f0:8", ["const:515578:8", "const:4:8"]]
+ 00515578 ["CALL", null, ["callee:00c5e660:8"]]
- 00513348 bytes 7e1e1d94
+ 00515578 bytes 3a241d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7dd471b87ce9692e37977c234de6b56f"></a>

### [`00514184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514184.md) → [`005163b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/005163b4.md) FUN_005163b4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0054adbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054adbc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0054cfec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cfec.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005141a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514184.md#insn-005141a0)
- 新版 [`005163d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/005163b4.md#insn-005163d0)

~~~diff
- 005141a0 ["INT_ADD", "register:40f0:8", ["const:5141a0:8", "const:4:8"]]
- 005141a0 ["CALL", null, ["callee:0054cfec:8"]]
+ 005163d0 ["INT_ADD", "register:40f0:8", ["const:5163d0:8", "const:4:8"]]
+ 005163d0 ["CALL", null, ["callee:0054cfec:8"]]
- 005141a0 bytes 07db0094
+ 005163d0 bytes 07db0094
~~~


<a id="compare-dbb836ea6221dd475833b830b9b7c661"></a>

### [`005142bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005142bc.md) → [`005164ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/005164ec.md) _ZNK5Botan8X509_CRL10extensionsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005142c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005142bc.md#insn-005142c4)
- 新版 [`005164f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/005164ec.md#insn-005164f4)

~~~diff
- 005142c4 ["INT_ADD", "register:40f0:8", ["const:5142c4:8", "const:4:8"]]
- 005142c4 ["CALL", null, ["callee:00c5e6a0:8"]]
+ 005164f4 ["INT_ADD", "register:40f0:8", ["const:5164f4:8", "const:4:8"]]
+ 005164f4 ["CALL", null, ["callee:00c5e6a0:8"]]
- 005142c4 bytes af1a1d94
+ 005164f4 bytes 6b201d94
~~~


<a id="compare-a9b3c5a1436ece191b291387a3fe3a75"></a>

### [`005142d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005142d4.md) → [`00516504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516504.md) _ZNK5Botan8X509_CRL11next_updateEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005142dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005142d4.md#insn-005142dc)
- 新版 [`0051650c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516504.md#insn-0051650c)

~~~diff
- 005142dc ["INT_ADD", "register:40f0:8", ["const:5142dc:8", "const:4:8"]]
- 005142dc ["CALL", null, ["callee:00c5e6a0:8"]]
+ 0051650c ["INT_ADD", "register:40f0:8", ["const:51650c:8", "const:4:8"]]
+ 0051650c ["CALL", null, ["callee:00c5e6a0:8"]]
- 005142dc bytes a91a1d94
+ 0051650c bytes 65201d94
~~~


<a id="compare-b0ceb2cb4b033a6a1992bd83ce47d200"></a>

### [`005142ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005142ec.md) → [`0051651c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/0051651c.md) _ZNK5Botan8X509_CRL30crl_issuing_distribution_pointEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c5ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5e6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005142fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005142ec.md#insn-005142fc)
- 新版 [`0051652c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/0051651c.md#insn-0051652c)

~~~diff
- 005142fc ["INT_ADD", "register:40f0:8", ["const:5142fc:8", "const:4:8"]]
- 005142fc ["CALL", null, ["callee:00c5e6a0:8"]]
+ 0051652c ["INT_ADD", "register:40f0:8", ["const:51652c:8", "const:4:8"]]
+ 0051652c ["CALL", null, ["callee:00c5e6a0:8"]]
- 005142fc bytes a11a1d94
+ 0051652c bytes 5d201d94
~~~


<a id="compare-2b20d18c002a9f7f501fd1394bc56282"></a>

### [`00514428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514428.md) → [`00516658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516658.md) _ZN5Botan7X509_DN13add_attributeERKNS_3OIDERKNSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ae30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae30.md) · 呼出先 6件 [`004ff6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff6ec.md) [`0054b21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054b21c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c5e750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e750.md) · 呼出先 6件 [`0050191c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/0050191c.md) [`0054d44c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054d44c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00514478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514428.md#insn-00514478) · [`0051450c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514428.md#insn-0051450c) · [`0051454c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514428.md#insn-0051454c)
- 新版 [`005166a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516658.md#insn-005166a8) · [`0051673c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516658.md#insn-0051673c) · [`0051677c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516658.md#insn-0051677c)

~~~diff
- 00514478 ["INT_ADD", "register:40f0:8", ["const:514478:8", "const:4:8"]]
- 00514478 ["CALL", null, ["callee:0054d44c:8"]]
+ 005166a8 ["INT_ADD", "register:40f0:8", ["const:5166a8:8", "const:4:8"]]
+ 005166a8 ["CALL", null, ["callee:0054d44c:8"]]
- 00514478 bytes 69db0094
+ 005166a8 bytes 69db0094
- 0051450c ["INT_ADD", "register:40f0:8", ["const:51450c:8", "const:4:8"]]
- 0051450c ["CALL", null, ["callee:00c5cca0:8"]]
+ 0051673c ["INT_ADD", "register:40f0:8", ["const:51673c:8", "const:4:8"]]
+ 0051673c ["CALL", null, ["callee:00c5cca0:8"]]
- 0051450c bytes 9d131d94
+ 0051673c bytes 59191d94
- 0051454c ["INT_ADD", "register:40f0:8", ["const:51454c:8", "const:4:8"]]
- 0051454c ["CALL", null, ["callee:00c5d540:8"]]
+ 0051677c ["INT_ADD", "register:40f0:8", ["const:51677c:8", "const:4:8"]]
+ 0051677c ["CALL", null, ["callee:00c5d540:8"]]
- 0051454c bytes b5151d94
+ 0051677c bytes 711b1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-576a2d108199b149a296ff97b723387b"></a>

### [`0051473c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/0051473c.md) → [`0051696c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/0051696c.md) _ZNK5Botan7X509_DN8contentsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ace0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ace0.md) · 呼出先 5件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b30.md) [`00c59be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59be0.md)
- 新版 呼出元 1件 [`00c5e600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e600.md) · 呼出先 5件 [`00501740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d450.md) [`00c5d500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d500.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005147b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/0051473c.md#insn-005147b8) · [`005147dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/0051473c.md#insn-005147dc) · [`005147ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/0051473c.md#insn-005147ec)
- 新版 [`005169e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/0051696c.md#insn-005169e8) · [`00516a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/0051696c.md#insn-00516a0c) · [`00516a1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/0051696c.md#insn-00516a1c)

~~~diff
- 005147b8 ["INT_ADD", "register:40f0:8", ["const:5147b8:8", "const:4:8"]]
- 005147b8 ["CALL", null, ["callee:00c5d500:8"]]
+ 005169e8 ["INT_ADD", "register:40f0:8", ["const:5169e8:8", "const:4:8"]]
+ 005169e8 ["CALL", null, ["callee:00c5d500:8"]]
- 005147b8 bytes 0a151d94
+ 005169e8 bytes c61a1d94
- 005147dc ["INT_ADD", "register:40f0:8", ["const:5147dc:8", "const:4:8"]]
- 005147dc ["CALL", null, ["callee:00c5d450:8"]]
+ 00516a0c ["INT_ADD", "register:40f0:8", ["const:516a0c:8", "const:4:8"]]
+ 00516a0c ["CALL", null, ["callee:00c5d450:8"]]
- 005147dc bytes d5141d94
+ 00516a0c bytes 911a1d94
- 005147ec ["INT_ADD", "register:40f0:8", ["const:5147ec:8", "const:4:8"]]
- 005147ec ["CALL", null, ["callee:00c5cb00:8"]]
+ 00516a1c ["INT_ADD", "register:40f0:8", ["const:516a1c:8", "const:4:8"]]
+ 00516a1c ["CALL", null, ["callee:00c5cb00:8"]]
- 005147ec bytes 7d121d94
+ 00516a1c bytes 39181d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da1bbcf501ea703e1fcd976bd28bd26b"></a>

### [`00514898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514898.md) → [`00516ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516ac8.md) _ZNK5Botan7X509_DN9has_fieldERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b0f0.md) · 呼出先 5件 [`0054b5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054b5e4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md) [`00c5aea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aea0.md)
- 新版 呼出元 1件 [`00c5ea10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea10.md) · 呼出先 5件 [`0054d814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054d814.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2d0.md) [`00c5e7c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e7c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005148c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514898.md#insn-005148c4) · [`005148d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514898.md#insn-005148d0) · [`005148e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514898.md#insn-005148e0)
- 新版 [`00516af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516ac8.md#insn-00516af4) · [`00516b00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516ac8.md#insn-00516b00) · [`00516b10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516ac8.md#insn-00516b10)

~~~diff
- 005148c4 ["INT_ADD", "register:40f0:8", ["const:5148c4:8", "const:4:8"]]
- 005148c4 ["CALL", null, ["callee:00c5e7c0:8"]]
+ 00516af4 ["INT_ADD", "register:40f0:8", ["const:516af4:8", "const:4:8"]]
+ 00516af4 ["CALL", null, ["callee:00c5e7c0:8"]]
- 005148c4 bytes 77191d94
+ 00516af4 bytes 331f1d94
- 005148d0 ["INT_ADD", "register:40f0:8", ["const:5148d0:8", "const:4:8"]]
- 005148d0 ["CALL", null, ["callee:00c5d2d0:8"]]
+ 00516b00 ["INT_ADD", "register:40f0:8", ["const:516b00:8", "const:4:8"]]
+ 00516b00 ["CALL", null, ["callee:00c5d2d0:8"]]
- 005148d0 bytes 38141d94
+ 00516b00 bytes f4191d94
- 005148e0 ["INT_ADD", "register:40f0:8", ["const:5148e0:8", "const:4:8"]]
- 005148e0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00516b10 ["INT_ADD", "register:40f0:8", ["const:516b10:8", "const:4:8"]]
+ 00516b10 ["CALL", null, ["callee:00c5cb00:8"]]
- 005148e0 bytes 40121d94
+ 00516b10 bytes fc171d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-634e1609dc119ba64e3641d97c9ec428"></a>

### [`00514cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514cb4.md) → [`00516ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516ee4.md) _ZNK5Botan7X509_DN19get_first_attributeERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md) [`00c5aea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aea0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2d0.md) [`00c5e7c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e7c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00514ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514cb4.md#insn-00514ce4) · [`00514cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514cb4.md#insn-00514cf0) · [`00514d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514cb4.md#insn-00514d00)
- 新版 [`00516f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516ee4.md#insn-00516f14) · [`00516f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516ee4.md#insn-00516f20) · [`00516f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516ee4.md#insn-00516f30)

~~~diff
- 00514ce4 ["INT_ADD", "register:40f0:8", ["const:514ce4:8", "const:4:8"]]
- 00514ce4 ["CALL", null, ["callee:00c5e7c0:8"]]
+ 00516f14 ["INT_ADD", "register:40f0:8", ["const:516f14:8", "const:4:8"]]
+ 00516f14 ["CALL", null, ["callee:00c5e7c0:8"]]
- 00514ce4 bytes 6f181d94
+ 00516f14 bytes 2b1e1d94
- 00514cf0 ["INT_ADD", "register:40f0:8", ["const:514cf0:8", "const:4:8"]]
- 00514cf0 ["CALL", null, ["callee:00c5d2d0:8"]]
+ 00516f20 ["INT_ADD", "register:40f0:8", ["const:516f20:8", "const:4:8"]]
+ 00516f20 ["CALL", null, ["callee:00c5d2d0:8"]]
- 00514cf0 bytes 30131d94
+ 00516f20 bytes ec181d94
- 00514d00 ["INT_ADD", "register:40f0:8", ["const:514d00:8", "const:4:8"]]
- 00514d00 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00516f30 ["INT_ADD", "register:40f0:8", ["const:516f30:8", "const:4:8"]]
+ 00516f30 ["CALL", null, ["callee:00c5cb00:8"]]
- 00514d00 bytes 38111d94
+ 00516f30 bytes f4161d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec4b4d2c9141792db032581ab7ba8207"></a>

### [`00514e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514e78.md) → [`005170a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/005170a8.md) _ZN5BotanltERKNS_7X509_DNES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`005499d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005499d8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5ad50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad50.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0054bc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054bc08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c5e670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e670.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00514eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514e78.md#insn-00514eac) · [`00514eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514e78.md#insn-00514eb8) · [`00515014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514e78.md#insn-00515014)
- 新版 [`005170dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/005170a8.md#insn-005170dc) · [`005170e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/005170a8.md#insn-005170e8) · [`00517244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/005170a8.md#insn-00517244)

~~~diff
- 00514eac ["INT_ADD", "register:40f0:8", ["const:514eac:8", "const:4:8"]]
- 00514eac ["CALL", null, ["callee:00c5e670:8"]]
+ 005170dc ["INT_ADD", "register:40f0:8", ["const:5170dc:8", "const:4:8"]]
+ 005170dc ["CALL", null, ["callee:00c5e670:8"]]
- 00514eac bytes a9171d94
+ 005170dc bytes 651d1d94
- 00514eb8 ["INT_ADD", "register:40f0:8", ["const:514eb8:8", "const:4:8"]]
- 00514eb8 ["CALL", null, ["callee:00c5e670:8"]]
+ 005170e8 ["INT_ADD", "register:40f0:8", ["const:5170e8:8", "const:4:8"]]
+ 005170e8 ["CALL", null, ["callee:00c5e670:8"]]
- 00514eb8 bytes a6171d94
+ 005170e8 bytes 621d1d94
- 00515014 ["INT_ADD", "register:40f0:8", ["const:515014:8", "const:4:8"]]
- 00515014 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00517244 ["INT_ADD", "register:40f0:8", ["const:517244:8", "const:4:8"]]
+ 00517244 ["CALL", null, ["callee:00c5cca0:8"]]
- 00515014 bytes db101d94
+ 00517244 bytes 97161d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9371198373be7bb06badea3a1f9fe8c6"></a>

### [`00515470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515470.md) → [`005176a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/005176a0.md) FUN_005176a0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00515114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515114.md) · 呼出先 7件 [`0053d71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053d71c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md) [`00c599e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599e0.md)
- 新版 呼出元 1件 [`00517344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517344.md) · 呼出先 7件 [`0053f94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053f94c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2d0.md) [`00c5d300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005154a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515470.md#insn-005154a8) · [`00515588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515470.md#insn-00515588) · [`005155a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515470.md#insn-005155a8)
- 新版 [`005176d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/005176a0.md#insn-005176d8) · [`005177b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/005176a0.md#insn-005177b8) · [`005177d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/005176a0.md#insn-005177d8)

~~~diff
- 005154a8 ["INT_ADD", "register:40f0:8", ["const:5154a8:8", "const:4:8"]]
- 005154a8 ["CALL", null, ["callee:00c5d2d0:8"]]
+ 005176d8 ["INT_ADD", "register:40f0:8", ["const:5176d8:8", "const:4:8"]]
+ 005176d8 ["CALL", null, ["callee:00c5d2d0:8"]]
- 005154a8 bytes 42111d94
+ 005176d8 bytes fe161d94
- 00515588 ["INT_ADD", "register:40f0:8", ["const:515588:8", "const:4:8"]]
- 00515588 ["CALL", null, ["callee:0053f94c:8"]]
+ 005177b8 ["INT_ADD", "register:40f0:8", ["const:5177b8:8", "const:4:8"]]
+ 005177b8 ["CALL", null, ["callee:0053f94c:8"]]
- 00515588 bytes 65a00094
+ 005177b8 bytes 65a00094
- 005155a8 ["INT_ADD", "register:40f0:8", ["const:5155a8:8", "const:4:8"]]
- 005155a8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005177d8 ["INT_ADD", "register:40f0:8", ["const:5177d8:8", "const:4:8"]]
+ 005177d8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005155a8 bytes 0e0f1d94
+ 005177d8 bytes ca141d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d85ebc361192cdbf6019ac16dbe22d9"></a>

### [`005156e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/005156e0.md) → [`00517910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517910.md) FUN_00517910

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00508a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508a98.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`0050acc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050acc8.md) · 呼出先 3件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00515714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/005156e0.md#insn-00515714) · [`00515754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/005156e0.md#insn-00515754) · [`0051577c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/005156e0.md#insn-0051577c)
- 新版 [`00517944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517910.md#insn-00517944) · [`00517984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517910.md#insn-00517984) · [`005179ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517910.md#insn-005179ac)

~~~diff
- 00515714 ["INT_ADD", "register:40f0:8", ["const:515714:8", "const:4:8"]]
- 00515714 ["CALL", null, ["callee:00c5ea20:8"]]
+ 00517944 ["INT_ADD", "register:40f0:8", ["const:517944:8", "const:4:8"]]
+ 00517944 ["CALL", null, ["callee:00c5ea20:8"]]
- 00515714 bytes 7b161d94
+ 00517944 bytes 371c1d94
- 00515754 ["COPY", "register:0:8", ["register:4040:8"]]
- 00515754 ["INT_ADD", "register:40f0:8", ["const:515754:8", "const:4:8"]]
- 00515754 ["CALLIND", null, ["register:0:8"]]
+ 00517984 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00517984 ["INT_ADD", "register:40f0:8", ["const:517984:8", "const:4:8"]]
+ 00517984 ["CALLIND", null, ["register:0:8"]]
- 00515754 bytes 00013fd6
+ 00517984 bytes 00013fd6
- 0051577c ["INT_ADD", "register:40f0:8", ["const:51577c:8", "const:4:8"]]
- 0051577c ["CALL", null, ["callee:00c5cef0:8"]]
+ 005179ac ["INT_ADD", "register:40f0:8", ["const:5179ac:8", "const:4:8"]]
+ 005179ac ["CALL", null, ["callee:00c5cef0:8"]]
- 0051577c bytes 950f1d94
+ 005179ac bytes 51151d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-607a967dfe48e444c4069861a5c1664d"></a>

### [`00515824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515824.md) → [`00517a54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517a54.md) FUN_00517a54

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0054f7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f7a0.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0054b7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054b7a4.md) [`0054bb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bb40.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005519d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/005519d0.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0054d9d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054d9d4.md) [`0054dd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054dd70.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00515874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515824.md#insn-00515874) · [`005158a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515824.md#insn-005158a4) · [`005158c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515824.md#insn-005158c0)
- 新版 [`00517aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517a54.md#insn-00517aa4) · [`00517ad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517a54.md#insn-00517ad4) · [`00517af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517a54.md#insn-00517af0)

~~~diff
- 00515874 ["INT_ADD", "register:40f0:8", ["const:515874:8", "const:4:8"]]
- 00515874 ["CALL", null, ["callee:0043e144:8"]]
+ 00517aa4 ["INT_ADD", "register:40f0:8", ["const:517aa4:8", "const:4:8"]]
+ 00517aa4 ["CALL", null, ["callee:0043e144:8"]]
- 00515874 bytes a899fc97
+ 00517aa4 bytes a899fc97
- 005158a4 ["INT_ADD", "register:40f0:8", ["const:5158a4:8", "const:4:8"]]
- 005158a4 ["CALL", null, ["callee:0054d9d4:8"]]
+ 00517ad4 ["INT_ADD", "register:40f0:8", ["const:517ad4:8", "const:4:8"]]
+ 00517ad4 ["CALL", null, ["callee:0054d9d4:8"]]
- 005158a4 bytes c0d70094
+ 00517ad4 bytes c0d70094
- 005158c0 ["INT_ADD", "register:40f0:8", ["const:5158c0:8", "const:4:8"]]
- 005158c0 ["CALL", null, ["callee:0054dd70:8"]]
+ 00517af0 ["INT_ADD", "register:40f0:8", ["const:517af0:8", "const:4:8"]]
+ 00517af0 ["CALL", null, ["callee:0054dd70:8"]]
- 005158c0 bytes a0d80094
+ 00517af0 bytes a0d80094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff12de8c752241fe832d7cb1697c17f2"></a>

### [`00516f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516f34.md) → [`00519164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519164.md) FUN_00519164

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00503434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503434.md) [`0051173c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/0051173c.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00505664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505664.md) [`0051396c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/0051396c.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00516f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516f34.md#insn-00516f50) · [`00516f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516f34.md#insn-00516f64) · [`00516f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516f34.md#insn-00516f84)
- 新版 [`00519180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519164.md#insn-00519180) · [`00519194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519164.md#insn-00519194) · [`005191b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519164.md#insn-005191b4)

~~~diff
- 00516f50 ["INT_ADD", "register:40f0:8", ["const:516f50:8", "const:4:8"]]
- 00516f50 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00519180 ["INT_ADD", "register:40f0:8", ["const:519180:8", "const:4:8"]]
+ 00519180 ["CALL", null, ["callee:00c5cb00:8"]]
- 00516f50 bytes a4081d94
+ 00519180 bytes 600e1d94
- 00516f64 ["INT_ADD", "register:40f0:8", ["const:516f64:8", "const:4:8"]]
- 00516f64 ["CALL", null, ["callee:00c58950:8"]]
+ 00519194 ["INT_ADD", "register:40f0:8", ["const:519194:8", "const:4:8"]]
+ 00519194 ["CALL", null, ["callee:00c58950:8"]]
- 00516f64 bytes 2ff81c94
+ 00519194 bytes effd1c94
- 00516f84 ["COPY", "register:0:8", ["register:4040:8"]]
- 00516f84 ["INT_ADD", "register:40f0:8", ["const:516f84:8", "const:4:8"]]
- 00516f84 ["CALLIND", null, ["register:0:8"]]
+ 005191b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005191b4 ["INT_ADD", "register:40f0:8", ["const:5191b4:8", "const:4:8"]]
+ 005191b4 ["CALLIND", null, ["register:0:8"]]
- 00516f84 bytes 00013fd6
+ 005191b4 bytes 00013fd6
~~~


<a id="compare-f855128607b41d65ce385fad1502e35e"></a>

### [`00517404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517404.md) → [`00519634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519634.md) FUN_00519634

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00517450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517404.md#insn-00517450)
- 新版 [`00519680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519634.md#insn-00519680)

~~~diff
- 00517450 ["COPY", "register:0:8", ["register:4040:8"]]
- 00517450 ["INT_ADD", "register:40f0:8", ["const:517450:8", "const:4:8"]]
- 00517450 ["CALLIND", null, ["register:0:8"]]
+ 00519680 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00519680 ["INT_ADD", "register:40f0:8", ["const:519680:8", "const:4:8"]]
+ 00519680 ["CALLIND", null, ["register:0:8"]]
- 00517450 bytes 00013fd6
+ 00519680 bytes 00013fd6
~~~


<a id="compare-61d956d91e39e09e03b9011815d04f9c"></a>

### [`00517480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517480.md) → [`005196b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/005196b0.md) _ZNK5Botan10Extensions14extensions_rawEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 6件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0054c608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c608.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 6件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`0054e838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e838.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00517524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517480.md#insn-00517524) · [`0051753c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517480.md#insn-0051753c) · [`00517558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517480.md#insn-00517558)
- 新版 [`00519754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/005196b0.md#insn-00519754) · [`0051976c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/005196b0.md#insn-0051976c) · [`00519788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/005196b0.md#insn-00519788)

~~~diff
- 00517524 ["INT_ADD", "register:40f0:8", ["const:517524:8", "const:4:8"]]
- 00517524 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00519754 ["INT_ADD", "register:40f0:8", ["const:519754:8", "const:4:8"]]
+ 00519754 ["CALL", null, ["callee:00c5cae0:8"]]
- 00517524 bytes 27071d94
+ 00519754 bytes e30c1d94
- 0051753c ["INT_ADD", "register:40f0:8", ["const:51753c:8", "const:4:8"]]
- 0051753c ["CALL", null, ["callee:00c5cc50:8"]]
+ 0051976c ["INT_ADD", "register:40f0:8", ["const:51976c:8", "const:4:8"]]
+ 0051976c ["CALL", null, ["callee:00c5cc50:8"]]
- 0051753c bytes 7d071d94
+ 0051976c bytes 390d1d94
- 00517558 ["INT_ADD", "register:40f0:8", ["const:517558:8", "const:4:8"]]
- 00517558 ["CALL", null, ["callee:0054e838:8"]]
+ 00519788 ["INT_ADD", "register:40f0:8", ["const:519788:8", "const:4:8"]]
+ 00519788 ["CALL", null, ["callee:0054e838:8"]]
- 00517558 bytes 2cd40094
+ 00519788 bytes 2cd40094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10cd5fa3d1bcf295ff04ae2a47c68d59"></a>

### [`00517944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517944.md) → [`00519b74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519b74.md) FUN_00519b74

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00517960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517944.md#insn-00517960) · [`00517974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517944.md#insn-00517974) · [`005179a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517944.md#insn-005179a0)
- 新版 [`00519b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519b74.md#insn-00519b90) · [`00519ba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519b74.md#insn-00519ba4) · [`00519bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519b74.md#insn-00519bd0)

~~~diff
- 00517960 ["INT_ADD", "register:40f0:8", ["const:517960:8", "const:4:8"]]
- 00517960 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00519b90 ["INT_ADD", "register:40f0:8", ["const:519b90:8", "const:4:8"]]
+ 00519b90 ["CALL", null, ["callee:00c5cb00:8"]]
- 00517960 bytes 20061d94
+ 00519b90 bytes dc0b1d94
- 00517974 ["INT_ADD", "register:40f0:8", ["const:517974:8", "const:4:8"]]
- 00517974 ["CALL", null, ["callee:00c58950:8"]]
+ 00519ba4 ["INT_ADD", "register:40f0:8", ["const:519ba4:8", "const:4:8"]]
+ 00519ba4 ["CALL", null, ["callee:00c58950:8"]]
- 00517974 bytes abf51c94
+ 00519ba4 bytes 6bfb1c94
- 005179a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005179a0 ["INT_ADD", "register:40f0:8", ["const:5179a0:8", "const:4:8"]]
- 005179a0 ["CALLIND", null, ["register:0:8"]]
+ 00519bd0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00519bd0 ["INT_ADD", "register:40f0:8", ["const:519bd0:8", "const:4:8"]]
+ 00519bd0 ["CALLIND", null, ["register:0:8"]]
- 005179a0 bytes 00013fd6
+ 00519bd0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ace5f620eb6028cea383e7cd29d1cfad"></a>

### [`00519d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519d6c.md) → [`0051bf9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051bf9c.md) _ZNK5Botan14Cert_Extension24Subject_Alternative_Name11contents_toERNS_10Data_StoreES3_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bee0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aca0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053e110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e110.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e5c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e5c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00519d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519d6c.md#insn-00519d9c) · [`00519db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519d6c.md#insn-00519db8) · [`00519df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519d6c.md#insn-00519df4)
- 新版 [`0051bfcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051bf9c.md#insn-0051bfcc) · [`0051bfe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051bf9c.md#insn-0051bfe8) · [`0051c024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051bf9c.md#insn-0051c024)

~~~diff
- 00519d9c ["INT_ADD", "register:40f0:8", ["const:519d9c:8", "const:4:8"]]
- 00519d9c ["CALL", null, ["callee:00c5e5c0:8"]]
+ 0051bfcc ["INT_ADD", "register:40f0:8", ["const:51bfcc:8", "const:4:8"]]
+ 0051bfcc ["CALL", null, ["callee:00c5e5c0:8"]]
- 00519d9c bytes c1031d94
+ 0051bfcc bytes 7d091d94
- 00519db8 ["INT_ADD", "register:40f0:8", ["const:519db8:8", "const:4:8"]]
- 00519db8 ["CALL", null, ["callee:0046fa30:8"]]
+ 0051bfe8 ["INT_ADD", "register:40f0:8", ["const:51bfe8:8", "const:4:8"]]
+ 0051bfe8 ["CALL", null, ["callee:0046fa30:8"]]
- 00519db8 bytes 924efd97
+ 0051bfe8 bytes 924efd97
- 00519df4 ["INT_ADD", "register:40f0:8", ["const:519df4:8", "const:4:8"]]
- 00519df4 ["CALL", null, ["callee:0053e110:8"]]
+ 0051c024 ["INT_ADD", "register:40f0:8", ["const:51c024:8", "const:4:8"]]
+ 0051c024 ["CALL", null, ["callee:0053e110:8"]]
- 00519df4 bytes 3b880094
+ 0051c024 bytes 3b880094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d3a2f438f11ee1307e808ebe72669094"></a>

### [`00519e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519e54.md) → [`0051c084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c084.md) _ZNK5Botan14Cert_Extension23Issuer_Alternative_Name11contents_toERNS_10Data_StoreES3_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bee0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aca0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053e110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e110.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e5c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e5c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00519e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519e54.md#insn-00519e84) · [`00519ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519e54.md#insn-00519ea0) · [`00519edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519e54.md#insn-00519edc)
- 新版 [`0051c0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c084.md#insn-0051c0b4) · [`0051c0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c084.md#insn-0051c0d0) · [`0051c10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c084.md#insn-0051c10c)

~~~diff
- 00519e84 ["INT_ADD", "register:40f0:8", ["const:519e84:8", "const:4:8"]]
- 00519e84 ["CALL", null, ["callee:00c5e5c0:8"]]
+ 0051c0b4 ["INT_ADD", "register:40f0:8", ["const:51c0b4:8", "const:4:8"]]
+ 0051c0b4 ["CALL", null, ["callee:00c5e5c0:8"]]
- 00519e84 bytes 87031d94
+ 0051c0b4 bytes 43091d94
- 00519ea0 ["INT_ADD", "register:40f0:8", ["const:519ea0:8", "const:4:8"]]
- 00519ea0 ["CALL", null, ["callee:0046fa30:8"]]
+ 0051c0d0 ["INT_ADD", "register:40f0:8", ["const:51c0d0:8", "const:4:8"]]
+ 0051c0d0 ["CALL", null, ["callee:0046fa30:8"]]
- 00519ea0 bytes 584efd97
+ 0051c0d0 bytes 584efd97
- 00519edc ["INT_ADD", "register:40f0:8", ["const:519edc:8", "const:4:8"]]
- 00519edc ["CALL", null, ["callee:0053e110:8"]]
+ 0051c10c ["INT_ADD", "register:40f0:8", ["const:51c10c:8", "const:4:8"]]
+ 0051c10c ["CALL", null, ["callee:0053e110:8"]]
- 00519edc bytes 01880094
+ 0051c10c bytes 01880094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-697fc5141013b55aa1315f83fe726e5d"></a>

### [`0051ad44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051ad44.md) → [`0051cf74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051cf74.md) FUN_0051cf74

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0051a5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a5f0.md) · 呼出先 7件 [`0051b114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b114.md) [`0053dad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053dad0.md) [`0053db68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053db68.md) [`0053db7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053db7c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)
- 新版 呼出元 1件 [`0051c820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c820.md) · 呼出先 7件 [`0051d344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d344.md) [`0053fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fd00.md) [`0053fd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fd98.md) [`0053fdac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fdac.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051adbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051ad44.md#insn-0051adbc) · [`0051ade0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051ad44.md#insn-0051ade0) · [`0051ae2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051ad44.md#insn-0051ae2c)
- 新版 [`0051cfec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051cf74.md#insn-0051cfec) · [`0051d010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051cf74.md#insn-0051d010) · [`0051d05c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051cf74.md#insn-0051d05c)

~~~diff
- 0051adbc ["INT_ADD", "register:40f0:8", ["const:51adbc:8", "const:4:8"]]
- 0051adbc ["CALL", null, ["callee:00c5cae0:8"]]
+ 0051cfec ["INT_ADD", "register:40f0:8", ["const:51cfec:8", "const:4:8"]]
+ 0051cfec ["CALL", null, ["callee:00c5cae0:8"]]
- 0051adbc bytes 01f91c94
+ 0051cfec bytes bdfe1c94
- 0051ade0 ["INT_ADD", "register:40f0:8", ["const:51ade0:8", "const:4:8"]]
- 0051ade0 ["CALL", null, ["callee:0053fdac:8"]]
+ 0051d010 ["INT_ADD", "register:40f0:8", ["const:51d010:8", "const:4:8"]]
+ 0051d010 ["CALL", null, ["callee:0053fdac:8"]]
- 0051ade0 bytes 678b0094
+ 0051d010 bytes 678b0094
- 0051ae2c ["INT_ADD", "register:40f0:8", ["const:51ae2c:8", "const:4:8"]]
- 0051ae2c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0051d05c ["INT_ADD", "register:40f0:8", ["const:51d05c:8", "const:4:8"]]
+ 0051d05c ["CALL", null, ["callee:00c5cae0:8"]]
- 0051ae2c bytes e5f81c94
+ 0051d05c bytes a1fe1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa2c84f6c95e302a8fbee64ef70b088b"></a>

### [`0051af0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051af0c.md) → [`0051d13c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d13c.md) FUN_0051d13c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0051a5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a5f0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0051c820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c820.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051af5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051af0c.md#insn-0051af5c) · [`0051af6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051af0c.md#insn-0051af6c) · [`0051af7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051af0c.md#insn-0051af7c)
- 新版 [`0051d18c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d13c.md#insn-0051d18c) · [`0051d19c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d13c.md#insn-0051d19c) · [`0051d1ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d13c.md#insn-0051d1ac)

~~~diff
- 0051af5c ["INT_ADD", "register:40f0:8", ["const:51af5c:8", "const:4:8"]]
- 0051af5c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0051d18c ["INT_ADD", "register:40f0:8", ["const:51d18c:8", "const:4:8"]]
+ 0051d18c ["CALL", null, ["callee:00c5cb00:8"]]
- 0051af5c bytes a1f81c94
+ 0051d18c bytes 5dfe1c94
- 0051af6c ["INT_ADD", "register:40f0:8", ["const:51af6c:8", "const:4:8"]]
- 0051af6c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0051d19c ["INT_ADD", "register:40f0:8", ["const:51d19c:8", "const:4:8"]]
+ 0051d19c ["CALL", null, ["callee:00c5cb00:8"]]
- 0051af6c bytes 9df81c94
+ 0051d19c bytes 59fe1c94
- 0051af7c ["INT_ADD", "register:40f0:8", ["const:51af7c:8", "const:4:8"]]
- 0051af7c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0051d1ac ["INT_ADD", "register:40f0:8", ["const:51d1ac:8", "const:4:8"]]
+ 0051d1ac ["CALL", null, ["callee:00c5cb00:8"]]
- 0051af7c bytes 99f81c94
+ 0051d1ac bytes 55fe1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aea21b84253b76c5f5e0c0a58f4f752e"></a>

### [`0051b034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b034.md) → [`0051d264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d264.md) FUN_0051d264

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0051a5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a5f0.md) [`0053209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/0053209c.md) [`005320a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005320a4.md) [`0054d814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d814.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0051c820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c820.md) [`005342cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005342cc.md) [`005342d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005342d4.md) [`0054fa44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054fa44.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051b07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b034.md#insn-0051b07c) · [`0051b08c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b034.md#insn-0051b08c) · [`0051b09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b034.md#insn-0051b09c)
- 新版 [`0051d2ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d264.md#insn-0051d2ac) · [`0051d2bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d264.md#insn-0051d2bc) · [`0051d2cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d264.md#insn-0051d2cc)

~~~diff
- 0051b07c ["INT_ADD", "register:40f0:8", ["const:51b07c:8", "const:4:8"]]
- 0051b07c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0051d2ac ["INT_ADD", "register:40f0:8", ["const:51d2ac:8", "const:4:8"]]
+ 0051d2ac ["CALL", null, ["callee:00c5cb00:8"]]
- 0051b07c bytes 59f81c94
+ 0051d2ac bytes 15fe1c94
- 0051b08c ["INT_ADD", "register:40f0:8", ["const:51b08c:8", "const:4:8"]]
- 0051b08c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0051d2bc ["INT_ADD", "register:40f0:8", ["const:51d2bc:8", "const:4:8"]]
+ 0051d2bc ["CALL", null, ["callee:00c5cb00:8"]]
- 0051b08c bytes 55f81c94
+ 0051d2bc bytes 11fe1c94
- 0051b09c ["INT_ADD", "register:40f0:8", ["const:51b09c:8", "const:4:8"]]
- 0051b09c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0051d2cc ["INT_ADD", "register:40f0:8", ["const:51d2cc:8", "const:4:8"]]
+ 0051d2cc ["CALL", null, ["callee:00c5cb00:8"]]
- 0051b09c bytes 51f81c94
+ 0051d2cc bytes 0dfe1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-234cd55e21ee151a9e664e21f19ad2cc"></a>

### [`0051b114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b114.md) → [`0051d344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d344.md) FUN_0051d344

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0051ad44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051ad44.md) [`0053fc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fc80.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0051cf74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051cf74.md) [`00541eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541eb0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051b15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b114.md#insn-0051b15c) · [`0051b16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b114.md#insn-0051b16c)
- 新版 [`0051d38c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d344.md#insn-0051d38c) · [`0051d39c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d344.md#insn-0051d39c)

~~~diff
- 0051b15c ["INT_ADD", "register:40f0:8", ["const:51b15c:8", "const:4:8"]]
- 0051b15c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0051d38c ["INT_ADD", "register:40f0:8", ["const:51d38c:8", "const:4:8"]]
+ 0051d38c ["CALL", null, ["callee:00c5cb00:8"]]
- 0051b15c bytes 21f81c94
+ 0051d38c bytes ddfd1c94
- 0051b16c ["INT_ADD", "register:40f0:8", ["const:51b16c:8", "const:4:8"]]
- 0051b16c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0051d39c ["INT_ADD", "register:40f0:8", ["const:51d39c:8", "const:4:8"]]
+ 0051d39c ["CALL", null, ["callee:00c5cb00:8"]]
- 0051b16c bytes 1df81c94
+ 0051d39c bytes d9fd1c94
~~~


<a id="compare-dd77fb3603d19aba88840413b451b614"></a>

### [`0051bbd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051bbd8.md) → [`0051de08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051de08.md) _ZNK5Botan16X509_Certificate11is_criticalERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b180.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 1件 [`00c5eaa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eaa0.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2d0.md) [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051bbfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051bbd8.md#insn-0051bbfc) · [`0051bc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051bbd8.md#insn-0051bc0c) · [`0051bd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051bbd8.md#insn-0051bd0c)
- 新版 [`0051de2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051de08.md#insn-0051de2c) · [`0051de3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051de08.md#insn-0051de3c) · [`0051df3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051de08.md#insn-0051df3c)

~~~diff
- 0051bbfc ["INT_ADD", "register:40f0:8", ["const:51bbfc:8", "const:4:8"]]
- 0051bbfc ["CALL", null, ["callee:00c5e640:8"]]
+ 0051de2c ["INT_ADD", "register:40f0:8", ["const:51de2c:8", "const:4:8"]]
+ 0051de2c ["CALL", null, ["callee:00c5e640:8"]]
- 0051bbfc bytes 49fc1c94
+ 0051de2c bytes 05021d94
- 0051bc0c ["INT_ADD", "register:40f0:8", ["const:51bc0c:8", "const:4:8"]]
- 0051bc0c ["CALL", null, ["callee:00c5d2d0:8"]]
+ 0051de3c ["INT_ADD", "register:40f0:8", ["const:51de3c:8", "const:4:8"]]
+ 0051de3c ["CALL", null, ["callee:00c5d2d0:8"]]
- 0051bc0c bytes 69f71c94
+ 0051de3c bytes 25fd1c94
- 0051bd0c ["INT_ADD", "register:40f0:8", ["const:51bd0c:8", "const:4:8"]]
- 0051bd0c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0051df3c ["INT_ADD", "register:40f0:8", ["const:51df3c:8", "const:4:8"]]
+ 0051df3c ["CALL", null, ["callee:00c5cb00:8"]]
- 0051bd0c bytes 35f51c94
+ 0051df3c bytes f1fa1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-35e7b5c1f21b348e0db62ebf28f89deb"></a>

### [`0051bd44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051bd44.md) → [`0051df74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051df74.md) FUN_0051df74

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051bdac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051bd44.md#insn-0051bdac) · [`0051bde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051bd44.md#insn-0051bde0)
- 新版 [`0051dfdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051df74.md#insn-0051dfdc) · [`0051e010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051df74.md#insn-0051e010)

~~~diff
- 0051bdac ["INT_ADD", "register:40f0:8", ["const:51bdac:8", "const:4:8"]]
- 0051bdac ["CALL", null, ["callee:00c5cae0:8"]]
+ 0051dfdc ["INT_ADD", "register:40f0:8", ["const:51dfdc:8", "const:4:8"]]
+ 0051dfdc ["CALL", null, ["callee:00c5cae0:8"]]
- 0051bdac bytes 05f51c94
+ 0051dfdc bytes c1fa1c94
- 0051bde0 ["INT_ADD", "register:40f0:8", ["const:51bde0:8", "const:4:8"]]
- 0051bde0 ["CALL", null, ["callee:0043e144:8"]]
+ 0051e010 ["INT_ADD", "register:40f0:8", ["const:51e010:8", "const:4:8"]]
+ 0051e010 ["CALL", null, ["callee:0043e144:8"]]
- 0051bde0 bytes 4d80fc97
+ 0051e010 bytes 4d80fc97
~~~


<a id="compare-476dcc9eb764f7ce39a1ba4b92d35c3e"></a>

### [`0051be14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051be14.md) → [`0051e044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051e044.md) FUN_0051e044

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051be30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051be14.md#insn-0051be30)
- 新版 [`0051e060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051e044.md#insn-0051e060)

~~~diff
- 0051be30 ["INT_ADD", "register:40f0:8", ["const:51be30:8", "const:4:8"]]
- 0051be30 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0051e060 ["INT_ADD", "register:40f0:8", ["const:51e060:8", "const:4:8"]]
+ 0051e060 ["CALL", null, ["callee:00c5cb00:8"]]
- 0051be30 bytes ecf41c94
+ 0051e060 bytes a8fa1c94
~~~


<a id="compare-cb35bed270ef66a5f21c3974a0167c05"></a>

### [`0051c360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051c360.md) → [`0051e590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051e590.md) FUN_0051e590

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051c3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051c360.md#insn-0051c3a8)
- 新版 [`0051e5d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051e590.md#insn-0051e5d8)

~~~diff
- 0051c3a8 ["INT_ADD", "register:40f0:8", ["const:51c3a8:8", "const:4:8"]]
- 0051c3a8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0051e5d8 ["INT_ADD", "register:40f0:8", ["const:51e5d8:8", "const:4:8"]]
+ 0051e5d8 ["CALL", null, ["callee:00c5cb00:8"]]
- 0051c3a8 bytes 8ef31c94
+ 0051e5d8 bytes 4af91c94
~~~


<a id="compare-d063be1bc3b8a6a7dd5d6e30d10eaeec"></a>

### [`0051cb7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cb7c.md) → [`0051edac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051edac.md) _ZN5Botan14Cert_Extension20Certificate_Policies8validateERKNS_16X509_CertificateES4_RKNSt6__ndk16vectorINS5_10shared_ptrIS3_EENS5_9allocator

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0051cd04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cd04.md) [`00540c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c2c.md) [`0054d45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d45c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0051ef34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051ef34.md) [`00542e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542e5c.md) [`0054f68c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f68c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051cbb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cb7c.md#insn-0051cbb4) · [`0051cc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cb7c.md#insn-0051cc48) · [`0051cc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cb7c.md#insn-0051cc7c)
- 新版 [`0051ede4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051edac.md#insn-0051ede4) · [`0051ee78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051edac.md#insn-0051ee78) · [`0051eeac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051edac.md#insn-0051eeac)

~~~diff
- 0051cbb4 ["INT_ADD", "register:40f0:8", ["const:51cbb4:8", "const:4:8"]]
- 0051cbb4 ["CALL", null, ["callee:0051ef34:8"]]
+ 0051ede4 ["INT_ADD", "register:40f0:8", ["const:51ede4:8", "const:4:8"]]
+ 0051ede4 ["CALL", null, ["callee:0051ef34:8"]]
- 0051cbb4 bytes 54000094
+ 0051ede4 bytes 54000094
- 0051cc48 ["INT_ADD", "register:40f0:8", ["const:51cc48:8", "const:4:8"]]
- 0051cc48 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0051ee78 ["INT_ADD", "register:40f0:8", ["const:51ee78:8", "const:4:8"]]
+ 0051ee78 ["CALL", null, ["callee:00c5cae0:8"]]
- 0051cc48 bytes 5ef11c94
+ 0051ee78 bytes 1af71c94
- 0051cc7c ["INT_ADD", "register:40f0:8", ["const:51cc7c:8", "const:4:8"]]
- 0051cc7c ["CALL", null, ["callee:0043e144:8"]]
+ 0051eeac ["INT_ADD", "register:40f0:8", ["const:51eeac:8", "const:4:8"]]
+ 0051eeac ["CALL", null, ["callee:0043e144:8"]]
- 0051cc7c bytes a67cfc97
+ 0051eeac bytes a67cfc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3844d9ee0636590652eeb975ec8c5f2"></a>

### [`0051cd04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cd04.md) → [`0051ef34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051ef34.md) FUN_0051ef34

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0051cb7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cb7c.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0054cfa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cfa4.md) [`0054d340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d340.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0051edac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051edac.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0054f1d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f1d4.md) [`0054f570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f570.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051cd54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cd04.md#insn-0051cd54) · [`0051cd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cd04.md#insn-0051cd84) · [`0051cda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cd04.md#insn-0051cda0)
- 新版 [`0051ef84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051ef34.md#insn-0051ef84) · [`0051efb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051ef34.md#insn-0051efb4) · [`0051efd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051ef34.md#insn-0051efd0)

~~~diff
- 0051cd54 ["INT_ADD", "register:40f0:8", ["const:51cd54:8", "const:4:8"]]
- 0051cd54 ["CALL", null, ["callee:0043e144:8"]]
+ 0051ef84 ["INT_ADD", "register:40f0:8", ["const:51ef84:8", "const:4:8"]]
+ 0051ef84 ["CALL", null, ["callee:0043e144:8"]]
- 0051cd54 bytes 707cfc97
+ 0051ef84 bytes 707cfc97
- 0051cd84 ["INT_ADD", "register:40f0:8", ["const:51cd84:8", "const:4:8"]]
- 0051cd84 ["CALL", null, ["callee:0054f1d4:8"]]
+ 0051efb4 ["INT_ADD", "register:40f0:8", ["const:51efb4:8", "const:4:8"]]
+ 0051efb4 ["CALL", null, ["callee:0054f1d4:8"]]
- 0051cd84 bytes 88c00094
+ 0051efb4 bytes 88c00094
- 0051cda0 ["INT_ADD", "register:40f0:8", ["const:51cda0:8", "const:4:8"]]
- 0051cda0 ["CALL", null, ["callee:0054f570:8"]]
+ 0051efd0 ["INT_ADD", "register:40f0:8", ["const:51efd0:8", "const:4:8"]]
+ 0051efd0 ["CALL", null, ["callee:0054f570:8"]]
- 0051cda0 bytes 68c10094
+ 0051efd0 bytes 68c10094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-defb55757c5144774032715dfc8ea2da"></a>

### [`0051f3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f3b8.md) → [`005215e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/005215e8.md) _ZNK5Botan14Cert_Extension17Unknown_Extension12encode_innerEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 3件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051f3e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f3b8.md#insn-0051f3e8) · [`0051f400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f3b8.md#insn-0051f400) · [`0051f41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f3b8.md#insn-0051f41c)
- 新版 [`00521618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/005215e8.md#insn-00521618) · [`00521630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/005215e8.md#insn-00521630) · [`0052164c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/005215e8.md#insn-0052164c)

~~~diff
- 0051f3e8 ["INT_ADD", "register:40f0:8", ["const:51f3e8:8", "const:4:8"]]
- 0051f3e8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00521618 ["INT_ADD", "register:40f0:8", ["const:521618:8", "const:4:8"]]
+ 00521618 ["CALL", null, ["callee:00c5cae0:8"]]
- 0051f3e8 bytes 76e71c94
+ 00521618 bytes 32ed1c94
- 0051f400 ["INT_ADD", "register:40f0:8", ["const:51f400:8", "const:4:8"]]
- 0051f400 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00521630 ["INT_ADD", "register:40f0:8", ["const:521630:8", "const:4:8"]]
+ 00521630 ["CALL", null, ["callee:00c5cc50:8"]]
- 0051f400 bytes cce71c94
+ 00521630 bytes 88ed1c94
- 0051f41c ["INT_ADD", "register:40f0:8", ["const:51f41c:8", "const:4:8"]]
- 0051f41c ["CALL", null, ["callee:004a19cc:8"]]
+ 0052164c ["INT_ADD", "register:40f0:8", ["const:52164c:8", "const:4:8"]]
+ 0052164c ["CALL", null, ["callee:004a19cc:8"]]
- 0051f41c bytes e000fe97
+ 0052164c bytes e000fe97
~~~


<a id="compare-c83ce82a296807d6864228035c0a0fe1"></a>

### [`0051f464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f464.md) → [`00521694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521694.md) _ZNK5Botan11X509_Object11encode_intoERNS_11DER_EncoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c599e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599e0.md) [`00c599f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599f0.md) [`00c59a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a00.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5d300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d300.md) [`00c5d310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d310.md) [`00c5d320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d320.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051f48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f464.md#insn-0051f48c) · [`0051f49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f464.md#insn-0051f49c) · [`0051f4b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f464.md#insn-0051f4b8)
- 新版 [`005216bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521694.md#insn-005216bc) · [`005216cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521694.md#insn-005216cc) · [`005216e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521694.md#insn-005216e8)

~~~diff
- 0051f48c ["INT_ADD", "register:40f0:8", ["const:51f48c:8", "const:4:8"]]
- 0051f48c ["CALL", null, ["callee:00c5d300:8"]]
+ 005216bc ["INT_ADD", "register:40f0:8", ["const:5216bc:8", "const:4:8"]]
+ 005216bc ["CALL", null, ["callee:00c5d300:8"]]
- 0051f48c bytes 55e91c94
+ 005216bc bytes 11ef1c94
- 0051f49c ["INT_ADD", "register:40f0:8", ["const:51f49c:8", "const:4:8"]]
- 0051f49c ["CALL", null, ["callee:00c5d300:8"]]
+ 005216cc ["INT_ADD", "register:40f0:8", ["const:5216cc:8", "const:4:8"]]
+ 005216cc ["CALL", null, ["callee:00c5d300:8"]]
- 0051f49c bytes 51e91c94
+ 005216cc bytes 0def1c94
- 0051f4b8 ["INT_ADD", "register:40f0:8", ["const:51f4b8:8", "const:4:8"]]
- 0051f4b8 ["CALL", null, ["callee:00c5d310:8"]]
+ 005216e8 ["INT_ADD", "register:40f0:8", ["const:5216e8:8", "const:4:8"]]
+ 005216e8 ["CALL", null, ["callee:00c5d310:8"]]
- 0051f4b8 bytes 4ee91c94
+ 005216e8 bytes 0aef1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-456c06eedb5b58e0d29ca9270ff484bc"></a>

### [`0051f804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f804.md) → [`00521a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521a34.md) _ZNK5Botan11X509_Object10PEM_encodeEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7c0.md) [`00c5b1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b1b0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e0e0.md) [`00c5ead0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ead0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051f830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f804.md#insn-0051f830) · [`0051f844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f804.md#insn-0051f844) · [`0051f85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f804.md#insn-0051f85c)
- 新版 [`00521a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521a34.md#insn-00521a60) · [`00521a74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521a34.md#insn-00521a74) · [`00521a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521a34.md#insn-00521a8c)

~~~diff
- 0051f830 ["INT_ADD", "register:40f0:8", ["const:51f830:8", "const:4:8"]]
- 0051f830 ["CALL", null, ["callee:00c5ead0:8"]]
+ 00521a60 ["INT_ADD", "register:40f0:8", ["const:521a60:8", "const:4:8"]]
+ 00521a60 ["CALL", null, ["callee:00c5ead0:8"]]
- 0051f830 bytes 60ee1c94
+ 00521a60 bytes 1cf41c94
- 0051f844 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051f844 ["INT_ADD", "register:40f0:8", ["const:51f844:8", "const:4:8"]]
- 0051f844 ["CALLIND", null, ["register:0:8"]]
+ 00521a74 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00521a74 ["INT_ADD", "register:40f0:8", ["const:521a74:8", "const:4:8"]]
+ 00521a74 ["CALLIND", null, ["register:0:8"]]
- 0051f844 bytes 20013fd6
+ 00521a74 bytes 20013fd6
- 0051f85c ["INT_ADD", "register:40f0:8", ["const:51f85c:8", "const:4:8"]]
- 0051f85c ["CALL", null, ["callee:00c5e0e0:8"]]
+ 00521a8c ["INT_ADD", "register:40f0:8", ["const:521a8c:8", "const:4:8"]]
+ 00521a8c ["CALL", null, ["callee:00c5e0e0:8"]]
- 0051f85c bytes d9eb1c94
+ 00521a8c bytes 95f11c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c59f6061a06e01d3e2742c7c078b3ac"></a>

### [`00520320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520320.md) → [`00522550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/00522550.md) FUN_00522550

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052033c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520320.md#insn-0052033c) · [`0052034c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520320.md#insn-0052034c) · [`0052035c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520320.md#insn-0052035c)
- 新版 [`0052256c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/00522550.md#insn-0052256c) · [`0052257c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/00522550.md#insn-0052257c) · [`0052258c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/00522550.md#insn-0052258c)

~~~diff
- 0052033c ["INT_ADD", "register:40f0:8", ["const:52033c:8", "const:4:8"]]
- 0052033c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0052256c ["INT_ADD", "register:40f0:8", ["const:52256c:8", "const:4:8"]]
+ 0052256c ["CALL", null, ["callee:00c5cb00:8"]]
- 0052033c bytes a9e31c94
+ 0052256c bytes 65e91c94
- 0052034c ["INT_ADD", "register:40f0:8", ["const:52034c:8", "const:4:8"]]
- 0052034c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0052257c ["INT_ADD", "register:40f0:8", ["const:52257c:8", "const:4:8"]]
+ 0052257c ["CALL", null, ["callee:00c5cb00:8"]]
- 0052034c bytes a5e31c94
+ 0052257c bytes 61e91c94
- 0052035c ["INT_ADD", "register:40f0:8", ["const:52035c:8", "const:4:8"]]
- 0052035c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0052258c ["INT_ADD", "register:40f0:8", ["const:52258c:8", "const:4:8"]]
+ 0052258c ["CALL", null, ["callee:00c5cb00:8"]]
- 0052035c bytes a1e31c94
+ 0052258c bytes 5de91c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-50568718e1cf17fa7d320947eeb90424"></a>

### [`005203a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/005203a4.md) → [`005225d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/005225d4.md) _ZNK5Botan11X509_Object15check_signatureERKNS_10Public_KeyE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5afe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5afe0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e900.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005203ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/005203a4.md#insn-005203ac)
- 新版 [`005225dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/005225d4.md#insn-005225dc)

~~~diff
- 005203ac ["INT_ADD", "register:40f0:8", ["const:5203ac:8", "const:4:8"]]
- 005203ac ["CALL", null, ["callee:00c5e900:8"]]
+ 005225dc ["INT_ADD", "register:40f0:8", ["const:5225dc:8", "const:4:8"]]
+ 005225dc ["CALL", null, ["callee:00c5e900:8"]]
- 005203ac bytes 0deb1c94
+ 005225dc bytes c9f01c94
~~~


<a id="compare-e336f68a0d4e8dfff39590cff4b208d1"></a>

### [`00520f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520f2c.md) → [`0052315c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/0052315c.md) FUN_0052315c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00520f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520f2c.md#insn-00520f48) · [`00520f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520f2c.md#insn-00520f68)
- 新版 [`00523178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/0052315c.md#insn-00523178) · [`00523198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/0052315c.md#insn-00523198)

~~~diff
- 00520f48 ["INT_ADD", "register:40f0:8", ["const:520f48:8", "const:4:8"]]
- 00520f48 ["CALL", null, ["callee:00c58950:8"]]
+ 00523178 ["INT_ADD", "register:40f0:8", ["const:523178:8", "const:4:8"]]
+ 00523178 ["CALL", null, ["callee:00c58950:8"]]
- 00520f48 bytes 36d01c94
+ 00523178 bytes f6d51c94
- 00520f68 ["COPY", "register:0:8", ["register:4040:8"]]
- 00520f68 ["INT_ADD", "register:40f0:8", ["const:520f68:8", "const:4:8"]]
- 00520f68 ["CALLIND", null, ["register:0:8"]]
+ 00523198 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00523198 ["INT_ADD", "register:40f0:8", ["const:523198:8", "const:4:8"]]
+ 00523198 ["CALLIND", null, ["register:0:8"]]
- 00520f68 bytes 00013fd6
+ 00523198 bytes 00013fd6
~~~


<a id="compare-260fb649a6e2ac357840ef07c5055982"></a>

### [`00522b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522b98.md) → [`00524dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524dc8.md) FUN_00524dc8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0054d814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d814.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0054fa44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054fa44.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522b98.md#insn-00522bb4)
- 新版 [`00524de4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524dc8.md#insn-00524de4)

~~~diff
- 00522bb4 ["INT_ADD", "register:40f0:8", ["const:522bb4:8", "const:4:8"]]
- 00522bb4 ["CALL", null, ["callee:0054fa44:8"]]
+ 00524de4 ["INT_ADD", "register:40f0:8", ["const:524de4:8", "const:4:8"]]
+ 00524de4 ["CALL", null, ["callee:0054fa44:8"]]
- 00522bb4 bytes 18ab0094
+ 00524de4 bytes 18ab0094
~~~


<a id="compare-f5231b36ef9c6e516b9c39d8d95aa990"></a>

### [`00522cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522cd0.md) → [`00524f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524f00.md) _ZNK5Botan16X509_Certificate12x509_versionEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522cd0.md#insn-00522cd8)
- 新版 [`00524f08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524f00.md#insn-00524f08)

~~~diff
- 00522cd8 ["INT_ADD", "register:40f0:8", ["const:522cd8:8", "const:4:8"]]
- 00522cd8 ["CALL", null, ["callee:00c5e640:8"]]
+ 00524f08 ["INT_ADD", "register:40f0:8", ["const:524f08:8", "const:4:8"]]
+ 00524f08 ["CALL", null, ["callee:00c5e640:8"]]
- 00522cd8 bytes 12e01c94
+ 00524f08 bytes cee51c94
~~~


<a id="compare-3dce750aff996914047979febbc2168b"></a>

### [`00522ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522ce8.md) → [`00524f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524f18.md) _ZNK5Botan16X509_Certificate14is_self_signedEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522ce8.md#insn-00522cf0)
- 新版 [`00524f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524f18.md#insn-00524f20)

~~~diff
- 00522cf0 ["INT_ADD", "register:40f0:8", ["const:522cf0:8", "const:4:8"]]
- 00522cf0 ["CALL", null, ["callee:00c5e640:8"]]
+ 00524f20 ["INT_ADD", "register:40f0:8", ["const:524f20:8", "const:4:8"]]
+ 00524f20 ["CALL", null, ["callee:00c5e640:8"]]
- 00522cf0 bytes 0ce01c94
+ 00524f20 bytes c8e51c94
~~~


<a id="compare-a8a21b1688d573353efa3f048ceaebe1"></a>

### [`00522d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d00.md) → [`00524f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524f30.md) _ZNK5Botan16X509_Certificate10not_beforeEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d00.md#insn-00522d08)
- 新版 [`00524f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524f30.md#insn-00524f38)

~~~diff
- 00522d08 ["INT_ADD", "register:40f0:8", ["const:522d08:8", "const:4:8"]]
- 00522d08 ["CALL", null, ["callee:00c5e640:8"]]
+ 00524f38 ["INT_ADD", "register:40f0:8", ["const:524f38:8", "const:4:8"]]
+ 00524f38 ["CALL", null, ["callee:00c5e640:8"]]
- 00522d08 bytes 06e01c94
+ 00524f38 bytes c2e51c94
~~~



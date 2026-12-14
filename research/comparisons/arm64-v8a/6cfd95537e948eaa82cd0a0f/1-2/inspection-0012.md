# v16.0.4 → v16.1.0 · 要調査の変更候補 (12)

[一覧の目次](README.md)

<a id="compare-98298d799622233099070d47d42f126a"></a>

### [`0055aa64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa64.md) → [`0055cc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cc94.md) FUN_0055cc94

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005557e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005557e8.md) [`0055a2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a2b0.md) · 呼出先 10件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0055b2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b2e8.md) [`0055b4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b4a8.md) [`0055b4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b4bc.md) [`0055b4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b4d0.md)
- 新版 呼出元 2件 [`00557a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557a18.md) [`0055c4e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055c4e0.md) · 呼出先 10件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0055d518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d518.md) [`0055d6d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d6d8.md) [`0055d6ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d6ec.md) [`0055d700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d700.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055ab1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa64.md#insn-0055ab1c) · [`0055ab38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa64.md#insn-0055ab38) · [`0055ab48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa64.md#insn-0055ab48)
- 新版 [`0055cd4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cc94.md#insn-0055cd4c) · [`0055cd68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cc94.md#insn-0055cd68) · [`0055cd78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cc94.md#insn-0055cd78)

~~~diff
- 0055ab1c ["INT_ADD", "register:40f0:8", ["const:55ab1c:8", "const:4:8"]]
- 0055ab1c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0055cd4c ["INT_ADD", "register:40f0:8", ["const:55cd4c:8", "const:4:8"]]
+ 0055cd4c ["CALL", null, ["callee:00c5cae0:8"]]
- 0055ab1c bytes a9f91b94
+ 0055cd4c bytes 65ff1b94
- 0055ab38 ["INT_ADD", "register:40f0:8", ["const:55ab38:8", "const:4:8"]]
- 0055ab38 ["CALL", null, ["callee:00c5cce0:8"]]
+ 0055cd68 ["INT_ADD", "register:40f0:8", ["const:55cd68:8", "const:4:8"]]
+ 0055cd68 ["CALL", null, ["callee:00c5cce0:8"]]
- 0055ab38 bytes 22fa1b94
+ 0055cd68 bytes deff1b94
- 0055ab48 ["INT_ADD", "register:40f0:8", ["const:55ab48:8", "const:4:8"]]
- 0055ab48 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0055cd78 ["INT_ADD", "register:40f0:8", ["const:55cd78:8", "const:4:8"]]
+ 0055cd78 ["CALL", null, ["callee:00c5cae0:8"]]
- 0055ab48 bytes 9ef91b94
+ 0055cd78 bytes 5aff1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e11a462aa044c531a00bb81d338923c"></a>

### [`0055b2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b2e8.md) → [`0055d518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d518.md) FUN_0055d518

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0055aa64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa64.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0055cc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cc94.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055b414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b2e8.md#insn-0055b414) · [`0055b448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b2e8.md#insn-0055b448)
- 新版 [`0055d644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d518.md#insn-0055d644) · [`0055d678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d518.md#insn-0055d678)

~~~diff
- 0055b414 ["INT_ADD", "register:40f0:8", ["const:55b414:8", "const:4:8"]]
- 0055b414 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0055d644 ["INT_ADD", "register:40f0:8", ["const:55d644:8", "const:4:8"]]
+ 0055d644 ["CALL", null, ["callee:00c5cb00:8"]]
- 0055b414 bytes 73f71b94
+ 0055d644 bytes 2ffd1b94
- 0055b448 ["INT_ADD", "register:40f0:8", ["const:55b448:8", "const:4:8"]]
- 0055b448 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0055d678 ["INT_ADD", "register:40f0:8", ["const:55d678:8", "const:4:8"]]
+ 0055d678 ["CALL", null, ["callee:00c5cb30:8"]]
- 0055b448 bytes 72f71b94
+ 0055d678 bytes 2efd1b94
~~~


<a id="compare-be2dbed5ea6219bb55836d8873fffa90"></a>

### [`0055b44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b44c.md) → [`0055d67c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d67c.md) FUN_0055d67c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b44c.md#insn-0055b48c)
- 新版 [`0055d6bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d67c.md#insn-0055d6bc)

~~~diff
- 0055b48c ["INT_ADD", "register:40f0:8", ["const:55b48c:8", "const:4:8"]]
- 0055b48c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0055d6bc ["INT_ADD", "register:40f0:8", ["const:55d6bc:8", "const:4:8"]]
+ 0055d6bc ["CALL", null, ["callee:00c5cb00:8"]]
- 0055b48c bytes 55f71b94
+ 0055d6bc bytes 11fd1b94
~~~


<a id="compare-89fb231e9df36d7ad1a183f93ac3dd89"></a>

### [`0055b6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b6f0.md) → [`0055d920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d920.md) FUN_0055d920

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0055b5cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b5cc.md) [`0055c654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c654.md) [`0055c694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c694.md) · 呼出先 5件 [`0055b828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b828.md) [`005902c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005902c8.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 3件 [`0055d7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d7fc.md) [`0055e884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e884.md) [`0055e8c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e8c4.md) · 呼出先 5件 [`0055da58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055da58.md) [`005924f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/005924f8.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055b724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b6f0.md#insn-0055b724) · [`0055b744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b6f0.md#insn-0055b744) · [`0055b758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b6f0.md#insn-0055b758)
- 新版 [`0055d954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d920.md#insn-0055d954) · [`0055d974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d920.md#insn-0055d974) · [`0055d988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d920.md#insn-0055d988)

~~~diff
- 0055b724 ["INT_ADD", "register:40f0:8", ["const:55b724:8", "const:4:8"]]
- 0055b724 ["CALL", null, ["callee:005924f8:8"]]
+ 0055d954 ["INT_ADD", "register:40f0:8", ["const:55d954:8", "const:4:8"]]
+ 0055d954 ["CALL", null, ["callee:005924f8:8"]]
- 0055b724 bytes e9d20094
+ 0055d954 bytes e9d20094
- 0055b744 ["INT_ADD", "register:40f0:8", ["const:55b744:8", "const:4:8"]]
- 0055b744 ["CALL", null, ["callee:00c58950:8"]]
+ 0055d974 ["INT_ADD", "register:40f0:8", ["const:55d974:8", "const:4:8"]]
+ 0055d974 ["CALL", null, ["callee:00c58950:8"]]
- 0055b744 bytes 37e61b94
+ 0055d974 bytes f7eb1b94
- 0055b758 ["COPY", "register:0:8", ["register:4040:8"]]
- 0055b758 ["INT_ADD", "register:40f0:8", ["const:55b758:8", "const:4:8"]]
- 0055b758 ["CALLIND", null, ["register:0:8"]]
+ 0055d988 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0055d988 ["INT_ADD", "register:40f0:8", ["const:55d988:8", "const:4:8"]]
+ 0055d988 ["CALLIND", null, ["register:0:8"]]
- 0055b758 bytes 00013fd6
+ 0055d988 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41750a068765633935a1a34a14b1c94f"></a>

### [`0055b828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b828.md) → [`0055da58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055da58.md) FUN_0055da58

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0055b6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b6f0.md) · 呼出先 6件 [`0055ca4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ca4c.md) [`0055ca54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ca54.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0055d920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d920.md) · 呼出先 6件 [`0055ec7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ec7c.md) [`0055ec84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ec84.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055b874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b828.md#insn-0055b874) · [`0055b894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b828.md#insn-0055b894) · [`0055b8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b828.md#insn-0055b8b0)
- 新版 [`0055daa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055da58.md#insn-0055daa4) · [`0055dac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055da58.md#insn-0055dac4) · [`0055dae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055da58.md#insn-0055dae0)

~~~diff
- 0055b874 ["INT_ADD", "register:40f0:8", ["const:55b874:8", "const:4:8"]]
- 0055b874 ["CALL", null, ["callee:00c58920:8"]]
+ 0055daa4 ["INT_ADD", "register:40f0:8", ["const:55daa4:8", "const:4:8"]]
+ 0055daa4 ["CALL", null, ["callee:00c58920:8"]]
- 0055b874 bytes dfe51b94
+ 0055daa4 bytes 9feb1b94
- 0055b894 ["INT_ADD", "register:40f0:8", ["const:55b894:8", "const:4:8"]]
- 0055b894 ["CALL", null, ["callee:0055ec7c:8"]]
+ 0055dac4 ["INT_ADD", "register:40f0:8", ["const:55dac4:8", "const:4:8"]]
+ 0055dac4 ["CALL", null, ["callee:0055ec7c:8"]]
- 0055b894 bytes 6e040094
+ 0055dac4 bytes 6e040094
- 0055b8b0 ["INT_ADD", "register:40f0:8", ["const:55b8b0:8", "const:4:8"]]
- 0055b8b0 ["CALL", null, ["callee:0055ec84:8"]]
+ 0055dae0 ["INT_ADD", "register:40f0:8", ["const:55dae0:8", "const:4:8"]]
+ 0055dae0 ["CALL", null, ["callee:0055ec84:8"]]
- 0055b8b0 bytes 69040094
+ 0055dae0 bytes 69040094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34d342e8e748e6021170f58e80bc1dcd"></a>

### [`0055bb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055bb80.md) → [`0055ddb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055ddb0.md) FUN_0055ddb0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0055ea30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ea30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00560c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560c60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055bba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055bb80.md#insn-0055bba0)
- 新版 [`0055ddd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055ddb0.md#insn-0055ddd0)

~~~diff
- 0055bba0 ["INT_ADD", "register:40f0:8", ["const:55bba0:8", "const:4:8"]]
- 0055bba0 ["CALL", null, ["callee:00560c60:8"]]
+ 0055ddd0 ["INT_ADD", "register:40f0:8", ["const:55ddd0:8", "const:4:8"]]
+ 0055ddd0 ["CALL", null, ["callee:00560c60:8"]]
- 0055bba0 bytes a40b0094
+ 0055ddd0 bytes a40b0094
~~~


<a id="compare-3192f53dc4c8bdf95dccd0ed990db522"></a>

### [`0055bbe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055bbe4.md) → [`0055de14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055de14.md) FUN_0055de14

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0055ea30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ea30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00560c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560c60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055bc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055bbe4.md#insn-0055bc00)
- 新版 [`0055de30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055de14.md#insn-0055de30)

~~~diff
- 0055bc00 ["INT_ADD", "register:40f0:8", ["const:55bc00:8", "const:4:8"]]
- 0055bc00 ["CALL", null, ["callee:00560c60:8"]]
+ 0055de30 ["INT_ADD", "register:40f0:8", ["const:55de30:8", "const:4:8"]]
+ 0055de30 ["CALL", null, ["callee:00560c60:8"]]
- 0055bc00 bytes 8c0b0094
+ 0055de30 bytes 8c0b0094
~~~


<a id="compare-7ff96b2c0630db9be4d51f0416ae3193"></a>

### [`0055c654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c654.md) → [`0055e884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e884.md) FUN_0055e884

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0055b6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b6f0.md) [`0055e994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e994.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0055d920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d920.md) [`00560bc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560bc4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055c670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c654.md#insn-0055c670) · [`0055c67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c654.md#insn-0055c67c)
- 新版 [`0055e8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e884.md#insn-0055e8a0) · [`0055e8ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e884.md#insn-0055e8ac)

~~~diff
- 0055c670 ["INT_ADD", "register:40f0:8", ["const:55c670:8", "const:4:8"]]
- 0055c670 ["CALL", null, ["callee:00560bc4:8"]]
+ 0055e8a0 ["INT_ADD", "register:40f0:8", ["const:55e8a0:8", "const:4:8"]]
+ 0055e8a0 ["CALL", null, ["callee:00560bc4:8"]]
- 0055c670 bytes c9080094
+ 0055e8a0 bytes c9080094
- 0055c67c ["INT_ADD", "register:40f0:8", ["const:55c67c:8", "const:4:8"]]
- 0055c67c ["CALL", null, ["callee:0055d920:8"]]
+ 0055e8ac ["INT_ADD", "register:40f0:8", ["const:55e8ac:8", "const:4:8"]]
+ 0055e8ac ["CALL", null, ["callee:0055d920:8"]]
- 0055c67c bytes 1dfcff97
+ 0055e8ac bytes 1dfcff97
~~~


<a id="compare-aff99537d3c71f553b373810309ae099"></a>

### [`0055c694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c694.md) → [`0055e8c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e8c4.md) FUN_0055e8c4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0055b6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b6f0.md) [`0055e994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e994.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0055d920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d920.md) [`00560bc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560bc4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055c6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c694.md#insn-0055c6ac) · [`0055c6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c694.md#insn-0055c6b8)
- 新版 [`0055e8dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e8c4.md#insn-0055e8dc) · [`0055e8e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e8c4.md#insn-0055e8e8)

~~~diff
- 0055c6ac ["INT_ADD", "register:40f0:8", ["const:55c6ac:8", "const:4:8"]]
- 0055c6ac ["CALL", null, ["callee:00560bc4:8"]]
+ 0055e8dc ["INT_ADD", "register:40f0:8", ["const:55e8dc:8", "const:4:8"]]
+ 0055e8dc ["CALL", null, ["callee:00560bc4:8"]]
- 0055c6ac bytes ba080094
+ 0055e8dc bytes ba080094
- 0055c6b8 ["INT_ADD", "register:40f0:8", ["const:55c6b8:8", "const:4:8"]]
- 0055c6b8 ["CALL", null, ["callee:0055d920:8"]]
+ 0055e8e8 ["INT_ADD", "register:40f0:8", ["const:55e8e8:8", "const:4:8"]]
+ 0055e8e8 ["CALL", null, ["callee:0055d920:8"]]
- 0055c6b8 bytes 0efcff97
+ 0055e8e8 bytes 0efcff97
~~~


<a id="compare-8eb4b0f16598310c18b791f0b5f76593"></a>

### [`0055cb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cb34.md) → [`0055ed64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ed64.md) FUN_0055ed64

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0057fbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fbdc.md) [`00580814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580814.md) · 呼出先 2件 [`0055cd74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cd74.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00581e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/00581e0c.md) [`00582a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/00582a44.md) · 呼出先 2件 [`0055efa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055efa4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055cb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cb34.md#insn-0055cb68) · [`0055cb8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cb34.md#insn-0055cb8c)
- 新版 [`0055ed98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ed64.md#insn-0055ed98) · [`0055edbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ed64.md#insn-0055edbc)

~~~diff
- 0055cb68 ["INT_ADD", "register:40f0:8", ["const:55cb68:8", "const:4:8"]]
- 0055cb68 ["CALL", null, ["callee:0055efa4:8"]]
+ 0055ed98 ["INT_ADD", "register:40f0:8", ["const:55ed98:8", "const:4:8"]]
+ 0055ed98 ["CALL", null, ["callee:0055efa4:8"]]
- 0055cb68 bytes 83000094
+ 0055ed98 bytes 83000094
- 0055cb8c ["INT_ADD", "register:40f0:8", ["const:55cb8c:8", "const:4:8"]]
- 0055cb8c ["CALL", null, ["callee:00c5cb30:8"]]
+ 0055edbc ["INT_ADD", "register:40f0:8", ["const:55edbc:8", "const:4:8"]]
+ 0055edbc ["CALL", null, ["callee:00c5cb30:8"]]
- 0055cb8c bytes a1f11b94
+ 0055edbc bytes 5df71b94
~~~


<a id="compare-7da04ba78155d7387fc75324be13ee6a"></a>

### [`0055cbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cbf8.md) → [`0055ee28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ee28.md) FUN_0055ee28

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0055ca54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ca54.md) [`0055cd74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cd74.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 2件 [`0055ec84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ec84.md) [`0055efa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055efa4.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055cc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cbf8.md#insn-0055cc70) · [`0055cc94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cbf8.md#insn-0055cc94) · [`0055ccc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cbf8.md#insn-0055ccc0)
- 新版 [`0055eea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ee28.md#insn-0055eea0) · [`0055eec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ee28.md#insn-0055eec4) · [`0055eef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ee28.md#insn-0055eef0)

~~~diff
- 0055cc70 ["INT_ADD", "register:40f0:8", ["const:55cc70:8", "const:4:8"]]
- 0055cc70 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0055eea0 ["INT_ADD", "register:40f0:8", ["const:55eea0:8", "const:4:8"]]
+ 0055eea0 ["CALL", null, ["callee:00c5cae0:8"]]
- 0055cc70 bytes 54f11b94
+ 0055eea0 bytes 10f71b94
- 0055cc94 ["INT_ADD", "register:40f0:8", ["const:55cc94:8", "const:4:8"]]
- 0055cc94 ["CALL", null, ["callee:00c5cce0:8"]]
+ 0055eec4 ["INT_ADD", "register:40f0:8", ["const:55eec4:8", "const:4:8"]]
+ 0055eec4 ["CALL", null, ["callee:00c5cce0:8"]]
- 0055cc94 bytes cbf11b94
+ 0055eec4 bytes 87f71b94
- 0055ccc0 ["INT_ADD", "register:40f0:8", ["const:55ccc0:8", "const:4:8"]]
- 0055ccc0 ["CALL", null, ["callee:00c5cce0:8"]]
+ 0055eef0 ["INT_ADD", "register:40f0:8", ["const:55eef0:8", "const:4:8"]]
+ 0055eef0 ["CALL", null, ["callee:00c5cce0:8"]]
- 0055ccc0 bytes c0f11b94
+ 0055eef0 bytes 7cf71b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3e1e542467674e85fd8ec530945d575"></a>

### [`0055d0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d0a0.md) → [`0055f2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f2d0.md) FUN_0055f2d0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055d0bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d0a0.md#insn-0055d0bc) · [`0055d0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d0a0.md#insn-0055d0dc)
- 新版 [`0055f2ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f2d0.md#insn-0055f2ec) · [`0055f30c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f2d0.md#insn-0055f30c)

~~~diff
- 0055d0bc ["INT_ADD", "register:40f0:8", ["const:55d0bc:8", "const:4:8"]]
- 0055d0bc ["CALL", null, ["callee:00c58950:8"]]
+ 0055f2ec ["INT_ADD", "register:40f0:8", ["const:55f2ec:8", "const:4:8"]]
+ 0055f2ec ["CALL", null, ["callee:00c58950:8"]]
- 0055d0bc bytes d9df1b94
+ 0055f2ec bytes 99e51b94
- 0055d0dc ["COPY", "register:0:8", ["register:4040:8"]]
- 0055d0dc ["INT_ADD", "register:40f0:8", ["const:55d0dc:8", "const:4:8"]]
- 0055d0dc ["CALLIND", null, ["register:0:8"]]
+ 0055f30c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0055f30c ["INT_ADD", "register:40f0:8", ["const:55f30c:8", "const:4:8"]]
+ 0055f30c ["CALLIND", null, ["register:0:8"]]
- 0055d0dc bytes 00013fd6
+ 0055f30c bytes 00013fd6
~~~


<a id="compare-38d7d9cc21213c05be5f323ca2dc6cd9"></a>

### [`0055d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d1d8.md) → [`0055f408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f408.md) FUN_0055f408

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0055d3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d3a0.md) [`0055d500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d500.md) [`0055d660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d660.md) · 呼出先 2件 [`0053c4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c4e8.md) [`0055e140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e140.md)
- 新版 呼出元 3件 [`0055f5d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f5d0.md) [`0055f730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f730.md) [`0055f890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f890.md) · 呼出先 2件 [`0053e718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e718.md) [`00560370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560370.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055d210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d1d8.md#insn-0055d210) · [`0055d264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d1d8.md#insn-0055d264)
- 新版 [`0055f440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f408.md#insn-0055f440) · [`0055f494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f408.md#insn-0055f494)

~~~diff
- 0055d210 ["INT_ADD", "register:40f0:8", ["const:55d210:8", "const:4:8"]]
- 0055d210 ["CALL", null, ["callee:00560370:8"]]
+ 0055f440 ["INT_ADD", "register:40f0:8", ["const:55f440:8", "const:4:8"]]
+ 0055f440 ["CALL", null, ["callee:00560370:8"]]
- 0055d210 bytes cc030094
+ 0055f440 bytes cc030094
- 0055d264 ["INT_ADD", "register:40f0:8", ["const:55d264:8", "const:4:8"]]
- 0055d264 ["CALL", null, ["callee:0053e718:8"]]
+ 0055f494 ["INT_ADD", "register:40f0:8", ["const:55f494:8", "const:4:8"]]
+ 0055f494 ["CALL", null, ["callee:0053e718:8"]]
- 0055d264 bytes a17cff97
+ 0055f494 bytes a17cff97
~~~


<a id="compare-c25c005baa4238e5ec83069d0397270d"></a>

### [`0055d328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d328.md) → [`0055f558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f558.md) FUN_0055f558

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0046812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/0046812c.md) · 呼出先 3件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0046a35c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a35c.md) · 呼出先 3件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055d34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d328.md#insn-0055d34c) · [`0055d364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d328.md#insn-0055d364) · [`0055d388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d328.md#insn-0055d388)
- 新版 [`0055f57c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f558.md#insn-0055f57c) · [`0055f594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f558.md#insn-0055f594) · [`0055f5b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f558.md#insn-0055f5b8)

~~~diff
- 0055d34c ["INT_ADD", "register:40f0:8", ["const:55d34c:8", "const:4:8"]]
- 0055d34c ["CALL", null, ["callee:00c58920:8"]]
+ 0055f57c ["INT_ADD", "register:40f0:8", ["const:55f57c:8", "const:4:8"]]
+ 0055f57c ["CALL", null, ["callee:00c58920:8"]]
- 0055d34c bytes 29df1b94
+ 0055f57c bytes e9e41b94
- 0055d364 ["INT_ADD", "register:40f0:8", ["const:55d364:8", "const:4:8"]]
- 0055d364 ["CALL", null, ["callee:00c58950:8"]]
+ 0055f594 ["INT_ADD", "register:40f0:8", ["const:55f594:8", "const:4:8"]]
+ 0055f594 ["CALL", null, ["callee:00c58950:8"]]
- 0055d364 bytes 2fdf1b94
+ 0055f594 bytes efe41b94
- 0055d388 ["COPY", "register:0:8", ["register:4040:8"]]
- 0055d388 ["INT_ADD", "register:40f0:8", ["const:55d388:8", "const:4:8"]]
- 0055d388 ["CALLIND", null, ["register:0:8"]]
+ 0055f5b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0055f5b8 ["INT_ADD", "register:40f0:8", ["const:55f5b8:8", "const:4:8"]]
+ 0055f5b8 ["CALLIND", null, ["register:0:8"]]
- 0055d388 bytes 00013fd6
+ 0055f5b8 bytes 00013fd6
~~~


<a id="compare-503a153998b4c4895725a300bc3c88b3"></a>

### [`0055d3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d3a0.md) → [`0055f5d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f5d0.md) FUN_0055f5d0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0055d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d1d8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0055f408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f408.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055d3e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d3a0.md#insn-0055d3e8) · [`0055d40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d3a0.md#insn-0055d40c) · [`0055d430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d3a0.md#insn-0055d430)
- 新版 [`0055f618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f5d0.md#insn-0055f618) · [`0055f63c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f5d0.md#insn-0055f63c) · [`0055f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f5d0.md#insn-0055f660)

~~~diff
- 0055d3e8 ["INT_ADD", "register:40f0:8", ["const:55d3e8:8", "const:4:8"]]
- 0055d3e8 ["CALL", null, ["callee:0055f408:8"]]
+ 0055f618 ["INT_ADD", "register:40f0:8", ["const:55f618:8", "const:4:8"]]
+ 0055f618 ["CALL", null, ["callee:0055f408:8"]]
- 0055d3e8 bytes 7cffff97
+ 0055f618 bytes 7cffff97
- 0055d40c ["INT_ADD", "register:40f0:8", ["const:55d40c:8", "const:4:8"]]
- 0055d40c ["CALL", null, ["callee:00c58920:8"]]
+ 0055f63c ["INT_ADD", "register:40f0:8", ["const:55f63c:8", "const:4:8"]]
+ 0055f63c ["CALL", null, ["callee:00c58920:8"]]
- 0055d40c bytes f9de1b94
+ 0055f63c bytes b9e41b94
- 0055d430 ["COPY", "register:0:8", ["register:4040:8"]]
- 0055d430 ["INT_ADD", "register:40f0:8", ["const:55d430:8", "const:4:8"]]
- 0055d430 ["CALLIND", null, ["register:0:8"]]
+ 0055f660 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0055f660 ["INT_ADD", "register:40f0:8", ["const:55f660:8", "const:4:8"]]
+ 0055f660 ["CALLIND", null, ["register:0:8"]]
- 0055d430 bytes 00013fd6
+ 0055f660 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-739c2e2e206e0c9b32b05d3711cda690"></a>

### [`0055d4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d4b0.md) → [`0055f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f6e0.md) FUN_0055f6e0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055d4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d4b0.md#insn-0055d4cc) · [`0055d4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d4b0.md#insn-0055d4ec)
- 新版 [`0055f6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f6e0.md#insn-0055f6fc) · [`0055f71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f6e0.md#insn-0055f71c)

~~~diff
- 0055d4cc ["INT_ADD", "register:40f0:8", ["const:55d4cc:8", "const:4:8"]]
- 0055d4cc ["CALL", null, ["callee:00c58950:8"]]
+ 0055f6fc ["INT_ADD", "register:40f0:8", ["const:55f6fc:8", "const:4:8"]]
+ 0055f6fc ["CALL", null, ["callee:00c58950:8"]]
- 0055d4cc bytes d5de1b94
+ 0055f6fc bytes 95e41b94
- 0055d4ec ["COPY", "register:0:8", ["register:4040:8"]]
- 0055d4ec ["INT_ADD", "register:40f0:8", ["const:55d4ec:8", "const:4:8"]]
- 0055d4ec ["CALLIND", null, ["register:0:8"]]
+ 0055f71c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0055f71c ["INT_ADD", "register:40f0:8", ["const:55f71c:8", "const:4:8"]]
+ 0055f71c ["CALLIND", null, ["register:0:8"]]
- 0055d4ec bytes 00013fd6
+ 0055f71c bytes 00013fd6
~~~


<a id="compare-e90e16c1cb84338d02a149c4351189c5"></a>

### [`0055d500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d500.md) → [`0055f730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f730.md) FUN_0055f730

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0055d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d1d8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0055f408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f408.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055d56c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d500.md#insn-0055d56c) · [`0055d594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d500.md#insn-0055d594) · [`0055d5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d500.md#insn-0055d5d4)
- 新版 [`0055f79c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f730.md#insn-0055f79c) · [`0055f7c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f730.md#insn-0055f7c4) · [`0055f804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f730.md#insn-0055f804)

~~~diff
- 0055d56c ["INT_ADD", "register:40f0:8", ["const:55d56c:8", "const:4:8"]]
- 0055d56c ["CALL", null, ["callee:0055f408:8"]]
+ 0055f79c ["INT_ADD", "register:40f0:8", ["const:55f79c:8", "const:4:8"]]
+ 0055f79c ["CALL", null, ["callee:0055f408:8"]]
- 0055d56c bytes 1bffff97
+ 0055f79c bytes 1bffff97
- 0055d594 ["INT_ADD", "register:40f0:8", ["const:55d594:8", "const:4:8"]]
- 0055d594 ["CALL", null, ["callee:00c58920:8"]]
+ 0055f7c4 ["INT_ADD", "register:40f0:8", ["const:55f7c4:8", "const:4:8"]]
+ 0055f7c4 ["CALL", null, ["callee:00c58920:8"]]
- 0055d594 bytes 97de1b94
+ 0055f7c4 bytes 57e41b94
- 0055d5d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0055d5d4 ["INT_ADD", "register:40f0:8", ["const:55d5d4:8", "const:4:8"]]
- 0055d5d4 ["CALLIND", null, ["register:0:8"]]
+ 0055f804 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0055f804 ["INT_ADD", "register:40f0:8", ["const:55f804:8", "const:4:8"]]
+ 0055f804 ["CALLIND", null, ["register:0:8"]]
- 0055d5d4 bytes 00013fd6
+ 0055f804 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c5e20b334dfac7387cfdb312dc696f2"></a>

### [`0055d660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d660.md) → [`0055f890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f890.md) FUN_0055f890

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0055d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d1d8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0055f408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f408.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055d6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d660.md#insn-0055d6a0) · [`0055d6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d660.md#insn-0055d6c4) · [`0055d6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d660.md#insn-0055d6e4)
- 新版 [`0055f8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f890.md#insn-0055f8d0) · [`0055f8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f890.md#insn-0055f8f4) · [`0055f914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f890.md#insn-0055f914)

~~~diff
- 0055d6a0 ["INT_ADD", "register:40f0:8", ["const:55d6a0:8", "const:4:8"]]
- 0055d6a0 ["CALL", null, ["callee:0055f408:8"]]
+ 0055f8d0 ["INT_ADD", "register:40f0:8", ["const:55f8d0:8", "const:4:8"]]
+ 0055f8d0 ["CALL", null, ["callee:0055f408:8"]]
- 0055d6a0 bytes cefeff97
+ 0055f8d0 bytes cefeff97
- 0055d6c4 ["INT_ADD", "register:40f0:8", ["const:55d6c4:8", "const:4:8"]]
- 0055d6c4 ["CALL", null, ["callee:00c58920:8"]]
+ 0055f8f4 ["INT_ADD", "register:40f0:8", ["const:55f8f4:8", "const:4:8"]]
+ 0055f8f4 ["CALL", null, ["callee:00c58920:8"]]
- 0055d6c4 bytes 4bde1b94
+ 0055f8f4 bytes 0be41b94
- 0055d6e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0055d6e4 ["INT_ADD", "register:40f0:8", ["const:55d6e4:8", "const:4:8"]]
- 0055d6e4 ["CALLIND", null, ["register:0:8"]]
+ 0055f914 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0055f914 ["INT_ADD", "register:40f0:8", ["const:55f914:8", "const:4:8"]]
+ 0055f914 ["CALLIND", null, ["register:0:8"]]
- 0055d6e4 bytes 00013fd6
+ 0055f914 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e740cb26acc2d4e826e7e8de25d48d60"></a>

### [`0055d908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d908.md) → [`0055fb38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fb38.md) FUN_0055fb38

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055d924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d908.md#insn-0055d924) · [`0055d944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d908.md#insn-0055d944)
- 新版 [`0055fb54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fb38.md#insn-0055fb54) · [`0055fb74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fb38.md#insn-0055fb74)

~~~diff
- 0055d924 ["INT_ADD", "register:40f0:8", ["const:55d924:8", "const:4:8"]]
- 0055d924 ["CALL", null, ["callee:00c58950:8"]]
+ 0055fb54 ["INT_ADD", "register:40f0:8", ["const:55fb54:8", "const:4:8"]]
+ 0055fb54 ["CALL", null, ["callee:00c58950:8"]]
- 0055d924 bytes bfdd1b94
+ 0055fb54 bytes 7fe31b94
- 0055d944 ["COPY", "register:0:8", ["register:4040:8"]]
- 0055d944 ["INT_ADD", "register:40f0:8", ["const:55d944:8", "const:4:8"]]
- 0055d944 ["CALLIND", null, ["register:0:8"]]
+ 0055fb74 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0055fb74 ["INT_ADD", "register:40f0:8", ["const:55fb74:8", "const:4:8"]]
+ 0055fb74 ["CALLIND", null, ["register:0:8"]]
- 0055d944 bytes 00013fd6
+ 0055fb74 bytes 00013fd6
~~~


<a id="compare-9e259c06dfcd56f3781843cdc929ab8f"></a>

### [`0055d958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d958.md) → [`0055fb88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fb88.md) FUN_0055fb88

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 10件 [`0055decc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055decc.md) [`0055ea64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ea64.md) [`00590044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590044.md) [`0059010c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/0059010c.md) [`00590298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590298.md)
- 新版 呼出元 0件  · 呼出先 10件 [`005600fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005600fc.md) [`00560c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560c94.md) [`00592274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592274.md) [`0059233c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/0059233c.md) [`005924c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/005924c8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055d9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d958.md#insn-0055d9a0) · [`0055d9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d958.md#insn-0055d9d0) · [`0055d9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d958.md#insn-0055d9e8)
- 新版 [`0055fbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fb88.md#insn-0055fbd0) · [`0055fc00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fb88.md#insn-0055fc00) · [`0055fc18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fb88.md#insn-0055fc18)

~~~diff
- 0055d9a0 ["INT_ADD", "register:40f0:8", ["const:55d9a0:8", "const:4:8"]]
- 0055d9a0 ["CALL", null, ["callee:005600fc:8"]]
+ 0055fbd0 ["INT_ADD", "register:40f0:8", ["const:55fbd0:8", "const:4:8"]]
+ 0055fbd0 ["CALL", null, ["callee:005600fc:8"]]
- 0055d9a0 bytes 4b010094
+ 0055fbd0 bytes 4b010094
- 0055d9d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0055d9d0 ["INT_ADD", "register:40f0:8", ["const:55d9d0:8", "const:4:8"]]
- 0055d9d0 ["CALLIND", null, ["register:0:8"]]
+ 0055fc00 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0055fc00 ["INT_ADD", "register:40f0:8", ["const:55fc00:8", "const:4:8"]]
+ 0055fc00 ["CALLIND", null, ["register:0:8"]]
- 0055d9d0 bytes 00013fd6
+ 0055fc00 bytes 00013fd6
- 0055d9e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0055d9e8 ["INT_ADD", "register:40f0:8", ["const:55d9e8:8", "const:4:8"]]
- 0055d9e8 ["CALLIND", null, ["register:0:8"]]
+ 0055fc18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0055fc18 ["INT_ADD", "register:40f0:8", ["const:55fc18:8", "const:4:8"]]
+ 0055fc18 ["CALLIND", null, ["register:0:8"]]
- 0055d9e8 bytes 00013fd6
+ 0055fc18 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb789ac9a39dc5f13dd574cae21cbfa4"></a>

### [`0055db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md) → [`0055fd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fd60.md) FUN_0055fd60

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 12件 [`0055decc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055decc.md) [`0055ea64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ea64.md) [`00590044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590044.md) [`0059010c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/0059010c.md) [`005901d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005901d0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`005600fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005600fc.md) [`00560c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560c94.md) [`00592274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592274.md) [`0059233c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/0059233c.md) [`00592400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592400.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055db90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md#insn-0055db90) · [`0055dbe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md#insn-0055dbe4) · [`0055dbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md#insn-0055dbf0)
- 新版 [`0055fdc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fd60.md#insn-0055fdc0) · [`0055fe14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fd60.md#insn-0055fe14) · [`0055fe20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fd60.md#insn-0055fe20)

~~~diff
- 0055db90 ["INT_ADD", "register:40f0:8", ["const:55db90:8", "const:4:8"]]
- 0055db90 ["CALL", null, ["callee:005600fc:8"]]
+ 0055fdc0 ["INT_ADD", "register:40f0:8", ["const:55fdc0:8", "const:4:8"]]
+ 0055fdc0 ["CALL", null, ["callee:005600fc:8"]]
- 0055db90 bytes cf000094
+ 0055fdc0 bytes cf000094
- 0055dbe4 ["INT_ADD", "register:40f0:8", ["const:55dbe4:8", "const:4:8"]]
- 0055dbe4 ["CALL", null, ["callee:0059233c:8"]]
+ 0055fe14 ["INT_ADD", "register:40f0:8", ["const:55fe14:8", "const:4:8"]]
+ 0055fe14 ["CALL", null, ["callee:0059233c:8"]]
- 0055dbe4 bytes 4ac90094
+ 0055fe14 bytes 4ac90094
- 0055dbf0 ["INT_ADD", "register:40f0:8", ["const:55dbf0:8", "const:4:8"]]
- 0055dbf0 ["CALL", null, ["callee:005924c8:8"]]
+ 0055fe20 ["INT_ADD", "register:40f0:8", ["const:55fe20:8", "const:4:8"]]
+ 0055fe20 ["CALL", null, ["callee:005924c8:8"]]
- 0055dbf0 bytes aac90094
+ 0055fe20 bytes aac90094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8fe070e86365a29a9a89c81ec7447563"></a>

### [`0055dd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055dd0c.md) → [`0055ff3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055ff3c.md) FUN_0055ff3c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 10件 [`0055decc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055decc.md) [`0055ea64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ea64.md) [`0058ffb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058ffb0.md) [`00590044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590044.md) [`0059010c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/0059010c.md)
- 新版 呼出元 0件  · 呼出先 10件 [`005600fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005600fc.md) [`00560c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560c94.md) [`005921e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/005921e0.md) [`00592274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592274.md) [`0059233c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/0059233c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055dd44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055dd0c.md#insn-0055dd44) · [`0055dd8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055dd0c.md#insn-0055dd8c) · [`0055dd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055dd0c.md#insn-0055dd94)
- 新版 [`0055ff74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055ff3c.md#insn-0055ff74) · [`0055ffbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055ff3c.md#insn-0055ffbc) · [`0055ffc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055ff3c.md#insn-0055ffc4)

~~~diff
- 0055dd44 ["INT_ADD", "register:40f0:8", ["const:55dd44:8", "const:4:8"]]
- 0055dd44 ["CALL", null, ["callee:005600fc:8"]]
+ 0055ff74 ["INT_ADD", "register:40f0:8", ["const:55ff74:8", "const:4:8"]]
+ 0055ff74 ["CALL", null, ["callee:005600fc:8"]]
- 0055dd44 bytes 62000094
+ 0055ff74 bytes 62000094
- 0055dd8c ["INT_ADD", "register:40f0:8", ["const:55dd8c:8", "const:4:8"]]
- 0055dd8c ["CALL", null, ["callee:0059233c:8"]]
+ 0055ffbc ["INT_ADD", "register:40f0:8", ["const:55ffbc:8", "const:4:8"]]
+ 0055ffbc ["CALL", null, ["callee:0059233c:8"]]
- 0055dd8c bytes e0c80094
+ 0055ffbc bytes e0c80094
- 0055dd94 ["INT_ADD", "register:40f0:8", ["const:55dd94:8", "const:4:8"]]
- 0055dd94 ["CALL", null, ["callee:005921e0:8"]]
+ 0055ffc4 ["INT_ADD", "register:40f0:8", ["const:55ffc4:8", "const:4:8"]]
+ 0055ffc4 ["CALL", null, ["callee:005921e0:8"]]
- 0055dd94 bytes 87c80094
+ 0055ffc4 bytes 87c80094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf9518cde31cde27c32ba04abfb2aad3"></a>

### [`0055de7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055de7c.md) → [`005600ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005600ac.md) FUN_005600ac

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055de98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055de7c.md#insn-0055de98) · [`0055deb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055de7c.md#insn-0055deb8)
- 新版 [`005600c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005600ac.md#insn-005600c8) · [`005600e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005600ac.md#insn-005600e8)

~~~diff
- 0055de98 ["INT_ADD", "register:40f0:8", ["const:55de98:8", "const:4:8"]]
- 0055de98 ["CALL", null, ["callee:00c58950:8"]]
+ 005600c8 ["INT_ADD", "register:40f0:8", ["const:5600c8:8", "const:4:8"]]
+ 005600c8 ["CALL", null, ["callee:00c58950:8"]]
- 0055de98 bytes 62dc1b94
+ 005600c8 bytes 22e21b94
- 0055deb8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0055deb8 ["INT_ADD", "register:40f0:8", ["const:55deb8:8", "const:4:8"]]
- 0055deb8 ["CALLIND", null, ["register:0:8"]]
+ 005600e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005600e8 ["INT_ADD", "register:40f0:8", ["const:5600e8:8", "const:4:8"]]
+ 005600e8 ["CALLIND", null, ["register:0:8"]]
- 0055deb8 bytes 00013fd6
+ 005600e8 bytes 00013fd6
~~~


<a id="compare-0d6914926af291bf430b5b71f9124f6c"></a>

### [`0055decc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055decc.md) → [`005600fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005600fc.md) FUN_005600fc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0055d958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d958.md) [`0055db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md) [`0055dd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055dd0c.md) · 呼出先 4件 [`005902fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005902fc.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 3件 [`0055fb88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fb88.md) [`0055fd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fd60.md) [`0055ff3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055ff3c.md) · 呼出先 4件 [`0059252c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/0059252c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055df04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055decc.md#insn-0055df04) · [`0055df24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055decc.md#insn-0055df24) · [`0055df38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055decc.md#insn-0055df38)
- 新版 [`00560134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005600fc.md#insn-00560134) · [`00560154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005600fc.md#insn-00560154) · [`00560168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005600fc.md#insn-00560168)

~~~diff
- 0055df04 ["INT_ADD", "register:40f0:8", ["const:55df04:8", "const:4:8"]]
- 0055df04 ["CALL", null, ["callee:0059252c:8"]]
+ 00560134 ["INT_ADD", "register:40f0:8", ["const:560134:8", "const:4:8"]]
+ 00560134 ["CALL", null, ["callee:0059252c:8"]]
- 0055df04 bytes fec80094
+ 00560134 bytes fec80094
- 0055df24 ["INT_ADD", "register:40f0:8", ["const:55df24:8", "const:4:8"]]
- 0055df24 ["CALL", null, ["callee:00c58950:8"]]
+ 00560154 ["INT_ADD", "register:40f0:8", ["const:560154:8", "const:4:8"]]
+ 00560154 ["CALL", null, ["callee:00c58950:8"]]
- 0055df24 bytes 3fdc1b94
+ 00560154 bytes ffe11b94
- 0055df38 ["COPY", "register:0:8", ["register:4040:8"]]
- 0055df38 ["INT_ADD", "register:40f0:8", ["const:55df38:8", "const:4:8"]]
- 0055df38 ["CALLIND", null, ["register:0:8"]]
+ 00560168 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00560168 ["INT_ADD", "register:40f0:8", ["const:560168:8", "const:4:8"]]
+ 00560168 ["CALLIND", null, ["register:0:8"]]
- 0055df38 bytes 00013fd6
+ 00560168 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fef49a37478c741333454ec4ddc72e80"></a>

### [`0055e140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e140.md) → [`00560370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560370.md) FUN_00560370

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0055d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d1d8.md) · 呼出先 5件 [`0046c7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c7bc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`0055f408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f408.md) · 呼出先 5件 [`0046e9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046e9ec.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055e184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e140.md#insn-0055e184) · [`0055e1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e140.md#insn-0055e1cc) · [`0055e1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e140.md#insn-0055e1f4)
- 新版 [`005603b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560370.md#insn-005603b4) · [`005603fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560370.md#insn-005603fc) · [`00560424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560370.md#insn-00560424)

~~~diff
- 0055e184 ["INT_ADD", "register:40f0:8", ["const:55e184:8", "const:4:8"]]
- 0055e184 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005603b4 ["INT_ADD", "register:40f0:8", ["const:5603b4:8", "const:4:8"]]
+ 005603b4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0055e184 bytes 17ec1b94
+ 005603b4 bytes d3f11b94
- 0055e1cc ["INT_ADD", "register:40f0:8", ["const:55e1cc:8", "const:4:8"]]
- 0055e1cc ["CALL", null, ["callee:00c5cae0:8"]]
+ 005603fc ["INT_ADD", "register:40f0:8", ["const:5603fc:8", "const:4:8"]]
+ 005603fc ["CALL", null, ["callee:00c5cae0:8"]]
- 0055e1cc bytes fdeb1b94
+ 005603fc bytes b9f11b94
- 0055e1f4 ["INT_ADD", "register:40f0:8", ["const:55e1f4:8", "const:4:8"]]
- 0055e1f4 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00560424 ["INT_ADD", "register:40f0:8", ["const:560424:8", "const:4:8"]]
+ 00560424 ["CALL", null, ["callee:00c5cc50:8"]]
- 0055e1f4 bytes 4fec1b94
+ 00560424 bytes 0bf21b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f1afe25c3b6367ca75ab57c4e6b81c04"></a>

### [`0055e270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e270.md) → [`005604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005604a0.md) FUN_005604a0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0055d838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d838.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0046c7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c7bc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`0055fa68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fa68.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0046e9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046e9ec.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055e2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e270.md#insn-0055e2e4) · [`0055e35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e270.md#insn-0055e35c) · [`0055e39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e270.md#insn-0055e39c)
- 新版 [`00560514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005604a0.md#insn-00560514) · [`0056058c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005604a0.md#insn-0056058c) · [`005605cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005604a0.md#insn-005605cc)

~~~diff
- 0055e2e4 ["INT_ADD", "register:40f0:8", ["const:55e2e4:8", "const:4:8"]]
- 0055e2e4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00560514 ["INT_ADD", "register:40f0:8", ["const:560514:8", "const:4:8"]]
+ 00560514 ["CALL", null, ["callee:00c5cae0:8"]]
- 0055e2e4 bytes b7eb1b94
+ 00560514 bytes 73f11b94
- 0055e35c ["INT_ADD", "register:40f0:8", ["const:55e35c:8", "const:4:8"]]
- 0055e35c ["CALL", null, ["callee:00c5cc50:8"]]
+ 0056058c ["INT_ADD", "register:40f0:8", ["const:56058c:8", "const:4:8"]]
+ 0056058c ["CALL", null, ["callee:00c5cc50:8"]]
- 0055e35c bytes f5eb1b94
+ 0056058c bytes b1f11b94
- 0055e39c ["INT_ADD", "register:40f0:8", ["const:55e39c:8", "const:4:8"]]
- 0055e39c ["CALL", null, ["callee:0046e9ec:8"]]
+ 005605cc ["INT_ADD", "register:40f0:8", ["const:5605cc:8", "const:4:8"]]
+ 005605cc ["CALL", null, ["callee:0046e9ec:8"]]
- 0055e39c bytes 0839fc97
+ 005605cc bytes 0839fc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f55eb134e89d337159118e3faa10d9d"></a>

### [`0055e3a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e3a4.md) → [`005605d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005605d4.md) FUN_005605d4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0055d0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d0f0.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0046c7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c7bc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0055f320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f320.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0046e9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046e9ec.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e3a4.md#insn-0055e428) · [`0055e460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e3a4.md#insn-0055e460) · [`0055e4c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e3a4.md#insn-0055e4c8)
- 新版 [`00560658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005605d4.md#insn-00560658) · [`00560690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005605d4.md#insn-00560690) · [`005606f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005605d4.md#insn-005606f8)

~~~diff
- 0055e428 ["INT_ADD", "register:40f0:8", ["const:55e428:8", "const:4:8"]]
- 0055e428 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00560658 ["INT_ADD", "register:40f0:8", ["const:560658:8", "const:4:8"]]
+ 00560658 ["CALL", null, ["callee:00c5cae0:8"]]
- 0055e428 bytes 66eb1b94
+ 00560658 bytes 22f11b94
- 0055e460 ["INT_ADD", "register:40f0:8", ["const:55e460:8", "const:4:8"]]
- 0055e460 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00560690 ["INT_ADD", "register:40f0:8", ["const:560690:8", "const:4:8"]]
+ 00560690 ["CALL", null, ["callee:00c5cb90:8"]]
- 0055e460 bytes 84eb1b94
+ 00560690 bytes 40f11b94
- 0055e4c8 ["INT_ADD", "register:40f0:8", ["const:55e4c8:8", "const:4:8"]]
- 0055e4c8 ["CALL", null, ["callee:00c5cb90:8"]]
+ 005606f8 ["INT_ADD", "register:40f0:8", ["const:5606f8:8", "const:4:8"]]
+ 005606f8 ["CALL", null, ["callee:00c5cb90:8"]]
- 0055e4c8 bytes 6aeb1b94
+ 005606f8 bytes 26f11b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d680b5b084dd50d83cd977c2f7411d6"></a>

### [`0055e588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e588.md) → [`005607b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005607b8.md) FUN_005607b8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0055d0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d0f0.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0055f320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f320.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055e610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e588.md#insn-0055e610) · [`0055e64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e588.md#insn-0055e64c) · [`0055e6d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e588.md#insn-0055e6d4)
- 新版 [`00560840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005607b8.md#insn-00560840) · [`0056087c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005607b8.md#insn-0056087c) · [`00560904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005607b8.md#insn-00560904)

~~~diff
- 0055e610 ["INT_ADD", "register:40f0:8", ["const:55e610:8", "const:4:8"]]
- 0055e610 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00560840 ["INT_ADD", "register:40f0:8", ["const:560840:8", "const:4:8"]]
+ 00560840 ["CALL", null, ["callee:00c5cae0:8"]]
- 0055e610 bytes ecea1b94
+ 00560840 bytes a8f01b94
- 0055e64c ["INT_ADD", "register:40f0:8", ["const:55e64c:8", "const:4:8"]]
- 0055e64c ["CALL", null, ["callee:00c5cb90:8"]]
+ 0056087c ["INT_ADD", "register:40f0:8", ["const:56087c:8", "const:4:8"]]
+ 0056087c ["CALL", null, ["callee:00c5cb90:8"]]
- 0055e64c bytes 09eb1b94
+ 0056087c bytes c5f01b94
- 0055e6d4 ["INT_ADD", "register:40f0:8", ["const:55e6d4:8", "const:4:8"]]
- 0055e6d4 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00560904 ["INT_ADD", "register:40f0:8", ["const:560904:8", "const:4:8"]]
+ 00560904 ["CALL", null, ["callee:00c5cc50:8"]]
- 0055e6d4 bytes 17eb1b94
+ 00560904 bytes d3f01b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b8b188da219ae15be635b474b818708"></a>

### [`0055ea64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ea64.md) → [`00560c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560c94.md) FUN_00560c94

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0055d958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d958.md) [`0055db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md) [`0055dd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055dd0c.md) · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 3件 [`0055fb88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fb88.md) [`0055fd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fd60.md) [`0055ff3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055ff3c.md) · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055ea88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ea64.md#insn-0055ea88) · [`0055eaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ea64.md#insn-0055eaa8)
- 新版 [`00560cb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560c94.md#insn-00560cb8) · [`00560cd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560c94.md#insn-00560cd8)

~~~diff
- 0055ea88 ["COPY", "register:0:8", ["register:4040:8"]]
- 0055ea88 ["INT_ADD", "register:40f0:8", ["const:55ea88:8", "const:4:8"]]
- 0055ea88 ["CALLIND", null, ["register:0:8"]]
+ 00560cb8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00560cb8 ["INT_ADD", "register:40f0:8", ["const:560cb8:8", "const:4:8"]]
+ 00560cb8 ["CALLIND", null, ["register:0:8"]]
- 0055ea88 bytes 00013fd6
+ 00560cb8 bytes 00013fd6
- 0055eaa8 ["INT_ADD", "register:40f0:8", ["const:55eaa8:8", "const:4:8"]]
- 0055eaa8 ["CALL", null, ["callee:00c58920:8"]]
+ 00560cd8 ["INT_ADD", "register:40f0:8", ["const:560cd8:8", "const:4:8"]]
+ 00560cd8 ["CALL", null, ["callee:00c58920:8"]]
- 0055eaa8 bytes 52d91b94
+ 00560cd8 bytes 12df1b94
~~~


<a id="compare-edd4fe122d21583825af974d85b52886"></a>

### [`0055eac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055eac0.md) → [`00560cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560cf0.md) FUN_00560cf0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0048d6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d6e0.md) · 呼出先 4件 [`00581da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581da4.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0048f910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f910.md) · 呼出先 4件 [`00583fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/00583fd4.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055eaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055eac0.md#insn-0055eaf0) · [`0055eb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055eac0.md#insn-0055eb0c) · [`0055eb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055eac0.md#insn-0055eb20)
- 新版 [`00560d20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560cf0.md#insn-00560d20) · [`00560d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560cf0.md#insn-00560d3c) · [`00560d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560cf0.md#insn-00560d50)

~~~diff
- 0055eaf0 ["INT_ADD", "register:40f0:8", ["const:55eaf0:8", "const:4:8"]]
- 0055eaf0 ["CALL", null, ["callee:00583fd4:8"]]
+ 00560d20 ["INT_ADD", "register:40f0:8", ["const:560d20:8", "const:4:8"]]
+ 00560d20 ["CALL", null, ["callee:00583fd4:8"]]
- 0055eaf0 bytes ad8c0094
+ 00560d20 bytes ad8c0094
- 0055eb0c ["COPY", "register:0:8", ["register:4048:8"]]
- 0055eb0c ["INT_ADD", "register:40f0:8", ["const:55eb0c:8", "const:4:8"]]
- 0055eb0c ["CALLIND", null, ["register:0:8"]]
+ 00560d3c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00560d3c ["INT_ADD", "register:40f0:8", ["const:560d3c:8", "const:4:8"]]
+ 00560d3c ["CALLIND", null, ["register:0:8"]]
- 0055eb0c bytes 20013fd6
+ 00560d3c bytes 20013fd6
- 0055eb20 ["INT_ADD", "register:40f0:8", ["const:55eb20:8", "const:4:8"]]
- 0055eb20 ["CALL", null, ["callee:00c58950:8"]]
+ 00560d50 ["INT_ADD", "register:40f0:8", ["const:560d50:8", "const:4:8"]]
+ 00560d50 ["CALL", null, ["callee:00c58950:8"]]
- 0055eb20 bytes 40d91b94
+ 00560d50 bytes 00df1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b739be9b83a40e11b67951d2f9c59896"></a>

### [`0055ebe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ebe4.md) → [`00560e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560e14.md) FUN_00560e14

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`00465cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00465/00465cac.md) [`0048d62c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d62c.md) [`005adbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md) [`005aece4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md) · 呼出先 4件 [`00581da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581da4.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 4件 [`00467edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00467/00467edc.md) [`0048f85c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f85c.md) [`005afe10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afe10.md) [`005b0f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0f14.md) · 呼出先 4件 [`00583fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/00583fd4.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055ec20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ebe4.md#insn-0055ec20) · [`0055ec30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ebe4.md#insn-0055ec30) · [`0055ec4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ebe4.md#insn-0055ec4c)
- 新版 [`00560e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560e14.md#insn-00560e50) · [`00560e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560e14.md#insn-00560e60) · [`00560e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560e14.md#insn-00560e7c)

~~~diff
- 0055ec20 ["COPY", "register:0:8", ["register:4040:8"]]
- 0055ec20 ["INT_ADD", "register:40f0:8", ["const:55ec20:8", "const:4:8"]]
- 0055ec20 ["CALLIND", null, ["register:0:8"]]
+ 00560e50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00560e50 ["INT_ADD", "register:40f0:8", ["const:560e50:8", "const:4:8"]]
+ 00560e50 ["CALLIND", null, ["register:0:8"]]
- 0055ec20 bytes 00013fd6
+ 00560e50 bytes 00013fd6
- 0055ec30 ["INT_ADD", "register:40f0:8", ["const:55ec30:8", "const:4:8"]]
- 0055ec30 ["CALL", null, ["callee:00583fd4:8"]]
+ 00560e60 ["INT_ADD", "register:40f0:8", ["const:560e60:8", "const:4:8"]]
+ 00560e60 ["CALL", null, ["callee:00583fd4:8"]]
- 0055ec30 bytes 5d8c0094
+ 00560e60 bytes 5d8c0094
- 0055ec4c ["COPY", "register:0:8", ["register:4048:8"]]
- 0055ec4c ["INT_ADD", "register:40f0:8", ["const:55ec4c:8", "const:4:8"]]
- 0055ec4c ["CALLIND", null, ["register:0:8"]]
+ 00560e7c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00560e7c ["INT_ADD", "register:40f0:8", ["const:560e7c:8", "const:4:8"]]
+ 00560e7c ["CALLIND", null, ["register:0:8"]]
- 0055ec4c bytes 20013fd6
+ 00560e7c bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a3492b738f5c965d72eaa110695dfd3"></a>

### [`0055ed38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ed38.md) → [`00560f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560f68.md) FUN_00560f68

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00765568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00765/00765568.md) [`00765b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00765/00765b68.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 4件 [`00581e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581e18.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 3件 [`00767614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00767/00767614.md) [`00767c14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00767/00767c14.md) [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) · 呼出先 4件 [`00584048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584048.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055ed84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ed38.md#insn-0055ed84) · [`0055eda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ed38.md#insn-0055eda0) · [`0055edb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ed38.md#insn-0055edb4)
- 新版 [`00560fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560f68.md#insn-00560fb4) · [`00560fd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560f68.md#insn-00560fd0) · [`00560fe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560f68.md#insn-00560fe4)

~~~diff
- 0055ed84 ["INT_ADD", "register:40f0:8", ["const:55ed84:8", "const:4:8"]]
- 0055ed84 ["CALL", null, ["callee:00584048:8"]]
+ 00560fb4 ["INT_ADD", "register:40f0:8", ["const:560fb4:8", "const:4:8"]]
+ 00560fb4 ["CALL", null, ["callee:00584048:8"]]
- 0055ed84 bytes 258c0094
+ 00560fb4 bytes 258c0094
- 0055eda0 ["COPY", "register:0:8", ["register:4048:8"]]
- 0055eda0 ["INT_ADD", "register:40f0:8", ["const:55eda0:8", "const:4:8"]]
- 0055eda0 ["CALLIND", null, ["register:0:8"]]
+ 00560fd0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00560fd0 ["INT_ADD", "register:40f0:8", ["const:560fd0:8", "const:4:8"]]
+ 00560fd0 ["CALLIND", null, ["register:0:8"]]
- 0055eda0 bytes 20013fd6
+ 00560fd0 bytes 20013fd6
- 0055edb4 ["INT_ADD", "register:40f0:8", ["const:55edb4:8", "const:4:8"]]
- 0055edb4 ["CALL", null, ["callee:00c58950:8"]]
+ 00560fe4 ["INT_ADD", "register:40f0:8", ["const:560fe4:8", "const:4:8"]]
+ 00560fe4 ["CALL", null, ["callee:00c58950:8"]]
- 0055edb4 bytes 9bd81b94
+ 00560fe4 bytes 5bde1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14805c62c7cb4a505e39e8d540d64b26"></a>

### [`0055ee8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ee8c.md) → [`005610bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/005610bc.md) FUN_005610bc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004502cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004502cc.md) · 呼出先 4件 [`00581e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581e18.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`004524fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/004524fc.md) · 呼出先 4件 [`00584048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584048.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055eed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ee8c.md#insn-0055eed0) · [`0055eee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ee8c.md#insn-0055eee4) · [`0055ef00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ee8c.md#insn-0055ef00)
- 新版 [`00561100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/005610bc.md#insn-00561100) · [`00561114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/005610bc.md#insn-00561114) · [`00561130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/005610bc.md#insn-00561130)

~~~diff
- 0055eed0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0055eed0 ["INT_ADD", "register:40f0:8", ["const:55eed0:8", "const:4:8"]]
- 0055eed0 ["CALLIND", null, ["register:0:8"]]
+ 00561100 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00561100 ["INT_ADD", "register:40f0:8", ["const:561100:8", "const:4:8"]]
+ 00561100 ["CALLIND", null, ["register:0:8"]]
- 0055eed0 bytes 00013fd6
+ 00561100 bytes 00013fd6
- 0055eee4 ["INT_ADD", "register:40f0:8", ["const:55eee4:8", "const:4:8"]]
- 0055eee4 ["CALL", null, ["callee:00584048:8"]]
+ 00561114 ["INT_ADD", "register:40f0:8", ["const:561114:8", "const:4:8"]]
+ 00561114 ["CALL", null, ["callee:00584048:8"]]
- 0055eee4 bytes cd8b0094
+ 00561114 bytes cd8b0094
- 0055ef00 ["COPY", "register:0:8", ["register:4048:8"]]
- 0055ef00 ["INT_ADD", "register:40f0:8", ["const:55ef00:8", "const:4:8"]]
- 0055ef00 ["CALLIND", null, ["register:0:8"]]
+ 00561130 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00561130 ["INT_ADD", "register:40f0:8", ["const:561130:8", "const:4:8"]]
+ 00561130 ["CALLIND", null, ["register:0:8"]]
- 0055ef00 bytes 20013fd6
+ 00561130 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dde6ed1d18a303fae5f011276893edbd"></a>

### [`0055f050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f050.md) → [`00561280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561280.md) FUN_00561280

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055f06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f050.md#insn-0055f06c)
- 新版 [`0056129c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561280.md#insn-0056129c)

~~~diff
- 0055f06c ["INT_ADD", "register:40f0:8", ["const:55f06c:8", "const:4:8"]]
- 0055f06c ["CALL", null, ["callee:00c58920:8"]]
+ 0056129c ["INT_ADD", "register:40f0:8", ["const:56129c:8", "const:4:8"]]
+ 0056129c ["CALL", null, ["callee:00c58920:8"]]
- 0055f06c bytes e1d71b94
+ 0056129c bytes a1dd1b94
~~~


<a id="compare-b9bed55fa7c1c81e1cbf762c582a49a5"></a>

### [`0055f408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f408.md) → [`00561638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561638.md) FUN_00561638

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0048db8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048db8c.md) [`0048dc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048dc8c.md) · 呼出先 5件 [`00581ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581ad4.md) [`00597988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597988.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`0048fdbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048fdbc.md) [`0048febc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048febc.md) · 呼出先 5件 [`00583d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/00583d04.md) [`00599bb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bb8.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055f450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f408.md#insn-0055f450) · [`0055f468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f408.md#insn-0055f468) · [`0055f484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f408.md#insn-0055f484)
- 新版 [`00561680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561638.md#insn-00561680) · [`00561698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561638.md#insn-00561698) · [`005616b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561638.md#insn-005616b4)

~~~diff
- 0055f450 ["COPY", "register:0:8", ["register:4040:8"]]
- 0055f450 ["INT_ADD", "register:40f0:8", ["const:55f450:8", "const:4:8"]]
- 0055f450 ["CALLIND", null, ["register:0:8"]]
+ 00561680 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00561680 ["INT_ADD", "register:40f0:8", ["const:561680:8", "const:4:8"]]
+ 00561680 ["CALLIND", null, ["register:0:8"]]
- 0055f450 bytes 00013fd6
+ 00561680 bytes 00013fd6
- 0055f468 ["INT_ADD", "register:40f0:8", ["const:55f468:8", "const:4:8"]]
- 0055f468 ["CALL", null, ["callee:00583d04:8"]]
+ 00561698 ["INT_ADD", "register:40f0:8", ["const:561698:8", "const:4:8"]]
+ 00561698 ["CALL", null, ["callee:00583d04:8"]]
- 0055f468 bytes 9b890094
+ 00561698 bytes 9b890094
- 0055f484 ["COPY", "register:0:8", ["register:4048:8"]]
- 0055f484 ["INT_ADD", "register:40f0:8", ["const:55f484:8", "const:4:8"]]
- 0055f484 ["CALLIND", null, ["register:0:8"]]
+ 005616b4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005616b4 ["INT_ADD", "register:40f0:8", ["const:5616b4:8", "const:4:8"]]
+ 005616b4 ["CALLIND", null, ["register:0:8"]]
- 0055f484 bytes 20013fd6
+ 005616b4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54df0b392f826f5df819618b6d2cfe5c"></a>

### [`0055ffec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055ffec.md) → [`0056221c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/0056221c.md) FUN_0056221c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046de70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046de70.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004700a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/004700a0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056001c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055ffec.md#insn-0056001c) · [`00560040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055ffec.md#insn-00560040)
- 新版 [`0056224c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/0056221c.md#insn-0056224c) · [`00562270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/0056221c.md#insn-00562270)

~~~diff
- 0056001c ["INT_ADD", "register:40f0:8", ["const:56001c:8", "const:4:8"]]
- 0056001c ["CALL", null, ["callee:004700a0:8"]]
+ 0056224c ["INT_ADD", "register:40f0:8", ["const:56224c:8", "const:4:8"]]
+ 0056224c ["CALL", null, ["callee:004700a0:8"]]
- 0056001c bytes 9537fc97
+ 0056224c bytes 9537fc97
- 00560040 ["INT_ADD", "register:40f0:8", ["const:560040:8", "const:4:8"]]
- 00560040 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00562270 ["INT_ADD", "register:40f0:8", ["const:562270:8", "const:4:8"]]
+ 00562270 ["CALL", null, ["callee:00c5cb30:8"]]
- 00560040 bytes 74e41b94
+ 00562270 bytes 30ea1b94
~~~


<a id="compare-f932530b4d5b6f3bd83ea3a07ec17768"></a>

### [`00560044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560044.md) → [`00562274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562274.md) FUN_00562274

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046de70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046de70.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004700a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/004700a0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00560074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560044.md#insn-00560074) · [`00560098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560044.md#insn-00560098)
- 新版 [`005622a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562274.md#insn-005622a4) · [`005622c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562274.md#insn-005622c8)

~~~diff
- 00560074 ["INT_ADD", "register:40f0:8", ["const:560074:8", "const:4:8"]]
- 00560074 ["CALL", null, ["callee:004700a0:8"]]
+ 005622a4 ["INT_ADD", "register:40f0:8", ["const:5622a4:8", "const:4:8"]]
+ 005622a4 ["CALL", null, ["callee:004700a0:8"]]
- 00560074 bytes 7f37fc97
+ 005622a4 bytes 7f37fc97
- 00560098 ["INT_ADD", "register:40f0:8", ["const:560098:8", "const:4:8"]]
- 00560098 ["CALL", null, ["callee:00c5cb30:8"]]
+ 005622c8 ["INT_ADD", "register:40f0:8", ["const:5622c8:8", "const:4:8"]]
+ 005622c8 ["CALL", null, ["callee:00c5cb30:8"]]
- 00560098 bytes 5ee41b94
+ 005622c8 bytes 1aea1b94
~~~


<a id="compare-b6635eb56b353c0a1800faaa64f95e5c"></a>

### [`0056022c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/0056022c.md) → [`0056245c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/0056245c.md) FUN_0056245c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005608dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005608dc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00562b0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562b0c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00560260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/0056022c.md#insn-00560260) · [`00560284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/0056022c.md#insn-00560284)
- 新版 [`00562490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/0056245c.md#insn-00562490) · [`005624b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/0056245c.md#insn-005624b4)

~~~diff
- 00560260 ["INT_ADD", "register:40f0:8", ["const:560260:8", "const:4:8"]]
- 00560260 ["CALL", null, ["callee:00562b0c:8"]]
+ 00562490 ["INT_ADD", "register:40f0:8", ["const:562490:8", "const:4:8"]]
+ 00562490 ["CALL", null, ["callee:00562b0c:8"]]
- 00560260 bytes 9f010094
+ 00562490 bytes 9f010094
- 00560284 ["INT_ADD", "register:40f0:8", ["const:560284:8", "const:4:8"]]
- 00560284 ["CALL", null, ["callee:00c5cb30:8"]]
+ 005624b4 ["INT_ADD", "register:40f0:8", ["const:5624b4:8", "const:4:8"]]
+ 005624b4 ["CALL", null, ["callee:00c5cb30:8"]]
- 00560284 bytes e3e31b94
+ 005624b4 bytes 9fe91b94
~~~


<a id="compare-5335ee86c28dde2cac00409d550c07f2"></a>

### [`005607d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607d8.md) → [`00562a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562a08.md) FUN_00562a08

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0055f8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8e8.md) [`0055f988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f988.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`00561b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561b18.md) [`00561bb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561bb8.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005607f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607d8.md#insn-005607f4) · [`00560814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607d8.md#insn-00560814)
- 新版 [`00562a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562a08.md#insn-00562a24) · [`00562a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562a08.md#insn-00562a44)

~~~diff
- 005607f4 ["INT_ADD", "register:40f0:8", ["const:5607f4:8", "const:4:8"]]
- 005607f4 ["CALL", null, ["callee:00c58950:8"]]
+ 00562a24 ["INT_ADD", "register:40f0:8", ["const:562a24:8", "const:4:8"]]
+ 00562a24 ["CALL", null, ["callee:00c58950:8"]]
- 005607f4 bytes 0bd21b94
+ 00562a24 bytes cbd71b94
- 00560814 ["COPY", "register:0:8", ["register:4040:8"]]
- 00560814 ["INT_ADD", "register:40f0:8", ["const:560814:8", "const:4:8"]]
- 00560814 ["CALLIND", null, ["register:0:8"]]
+ 00562a44 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00562a44 ["INT_ADD", "register:40f0:8", ["const:562a44:8", "const:4:8"]]
+ 00562a44 ["CALLIND", null, ["register:0:8"]]
- 00560814 bytes 00013fd6
+ 00562a44 bytes 00013fd6
~~~


<a id="compare-b2db904093e1e977d37c7934879dbf33"></a>

### [`005608dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005608dc.md) → [`00562b0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562b0c.md) FUN_00562b0c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0056022c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/0056022c.md) · 呼出先 1件 [`00c5b310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b310.md)
- 新版 呼出元 1件 [`0056245c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/0056245c.md) · 呼出先 1件 [`00c5ec30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00560a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005608dc.md#insn-00560a70)
- 新版 [`00562ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562b0c.md#insn-00562ca0)

~~~diff
- 00560a70 ["INT_ADD", "register:40f0:8", ["const:560a70:8", "const:4:8"]]
- 00560a70 ["CALL", null, ["callee:00c5ec30:8"]]
+ 00562ca0 ["INT_ADD", "register:40f0:8", ["const:562ca0:8", "const:4:8"]]
+ 00562ca0 ["CALL", null, ["callee:00c5ec30:8"]]
- 00560a70 bytes 28ea1b94
+ 00562ca0 bytes e4ef1b94
~~~


<a id="compare-c02416a388bda3b1ae7c067e6f78f867"></a>

### [`00560e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560e78.md) → [`005630a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005630a8.md) FUN_005630a8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00874948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00874/00874948.md) · 呼出先 2件 [`00561250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561250.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00877134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00877/00877134.md) · 呼出先 2件 [`00563480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563480.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00560e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560e78.md#insn-00560e98) · [`00560ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560e78.md#insn-00560ea8)
- 新版 [`005630c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005630a8.md#insn-005630c8) · [`005630d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005630a8.md#insn-005630d8)

~~~diff
- 00560e98 ["INT_ADD", "register:40f0:8", ["const:560e98:8", "const:4:8"]]
- 00560e98 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005630c8 ["INT_ADD", "register:40f0:8", ["const:5630c8:8", "const:4:8"]]
+ 005630c8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00560e98 bytes cae01b94
+ 005630c8 bytes 86e61b94
- 00560ea8 ["INT_ADD", "register:40f0:8", ["const:560ea8:8", "const:4:8"]]
- 00560ea8 ["CALL", null, ["callee:00563480:8"]]
+ 005630d8 ["INT_ADD", "register:40f0:8", ["const:5630d8:8", "const:4:8"]]
+ 005630d8 ["CALL", null, ["callee:00563480:8"]]
- 00560ea8 bytes ea000094
+ 005630d8 bytes ea000094
~~~


<a id="compare-e74b63e41df028a625ca9d8228c8d6ec"></a>

### [`005611b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/005611b8.md) → [`005633e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005633e8.md) FUN_005633e8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00560c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560c14.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00562e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562e44.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005611f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/005611b8.md#insn-005611f4)
- 新版 [`00563424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005633e8.md#insn-00563424)

~~~diff
- 005611f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 005611f4 ["INT_ADD", "register:40f0:8", ["const:5611f4:8", "const:4:8"]]
- 005611f4 ["CALLIND", null, ["register:0:8"]]
+ 00563424 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00563424 ["INT_ADD", "register:40f0:8", ["const:563424:8", "const:4:8"]]
+ 00563424 ["CALLIND", null, ["register:0:8"]]
- 005611f4 bytes 00013fd6
+ 00563424 bytes 00013fd6
~~~


<a id="compare-b02b37089c8a44fddf024562cd455d18"></a>

### [`00561208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561208.md) → [`00563438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563438.md) FUN_00563438

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00561224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561208.md#insn-00561224)
- 新版 [`00563454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563438.md#insn-00563454)

~~~diff
- 00561224 ["INT_ADD", "register:40f0:8", ["const:561224:8", "const:4:8"]]
- 00561224 ["CALL", null, ["callee:0045c314:8"]]
+ 00563454 ["INT_ADD", "register:40f0:8", ["const:563454:8", "const:4:8"]]
+ 00563454 ["CALL", null, ["callee:0045c314:8"]]
- 00561224 bytes b0e3fb97
+ 00563454 bytes b0e3fb97
~~~


<a id="compare-1b4e9a70514492895150a393aa27ebaa"></a>

### [`00561384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561384.md) → [`005635b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005635b4.md) FUN_005635b4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00456b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/00456b78.md) · 呼出先 2件 [`00563100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563100.md) [`00563338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563338.md)
- 新版 呼出元 1件 [`00458da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00458/00458da8.md) · 呼出先 2件 [`00565330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565330.md) [`00565568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565568.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005613a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561384.md#insn-005613a4) · [`005613b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561384.md#insn-005613b8)
- 新版 [`005635d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005635b4.md#insn-005635d4) · [`005635e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005635b4.md#insn-005635e8)

~~~diff
- 005613a4 ["INT_ADD", "register:40f0:8", ["const:5613a4:8", "const:4:8"]]
- 005613a4 ["CALL", null, ["callee:00565568:8"]]
+ 005635d4 ["INT_ADD", "register:40f0:8", ["const:5635d4:8", "const:4:8"]]
+ 005635d4 ["CALL", null, ["callee:00565568:8"]]
- 005613a4 bytes e5070094
+ 005635d4 bytes e5070094
- 005613b8 ["INT_ADD", "register:40f0:8", ["const:5613b8:8", "const:4:8"]]
- 005613b8 ["CALL", null, ["callee:00565330:8"]]
+ 005635e8 ["INT_ADD", "register:40f0:8", ["const:5635e8:8", "const:4:8"]]
+ 005635e8 ["CALL", null, ["callee:00565330:8"]]
- 005613b8 bytes 52070094
+ 005635e8 bytes 52070094
~~~


<a id="compare-d88471070e517e8b682d636435931b93"></a>

### [`005613d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/005613d4.md) → [`00563604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563604.md) FUN_00563604

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0045477c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/0045477c.md) [`00456b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/00456b78.md) · 呼出先 2件 [`00563408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563408.md) [`00563650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563650.md)
- 新版 呼出元 2件 [`004569ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00456/004569ac.md) [`00458da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00458/00458da8.md) · 呼出先 2件 [`00565638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565638.md) [`00565880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565880.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005613f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/005613d4.md#insn-005613f4) · [`00561408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/005613d4.md#insn-00561408)
- 新版 [`00563624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563604.md#insn-00563624) · [`00563638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563604.md#insn-00563638)

~~~diff
- 005613f4 ["INT_ADD", "register:40f0:8", ["const:5613f4:8", "const:4:8"]]
- 005613f4 ["CALL", null, ["callee:00565880:8"]]
+ 00563624 ["INT_ADD", "register:40f0:8", ["const:563624:8", "const:4:8"]]
+ 00563624 ["CALL", null, ["callee:00565880:8"]]
- 005613f4 bytes 97080094
+ 00563624 bytes 97080094
- 00561408 ["INT_ADD", "register:40f0:8", ["const:561408:8", "const:4:8"]]
- 00561408 ["CALL", null, ["callee:00565638:8"]]
+ 00563638 ["INT_ADD", "register:40f0:8", ["const:563638:8", "const:4:8"]]
+ 00563638 ["CALL", null, ["callee:00565638:8"]]
- 00561408 bytes 00080094
+ 00563638 bytes 00080094
~~~


<a id="compare-b321fb503980a8aa8c57c4914015f87a"></a>

### [`005622fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005622fc.md) → [`0056452c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/0056452c.md) FUN_0056452c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00562318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005622fc.md#insn-00562318)
- 新版 [`00564548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/0056452c.md#insn-00564548)

~~~diff
- 00562318 ["INT_ADD", "register:40f0:8", ["const:562318:8", "const:4:8"]]
- 00562318 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00564548 ["INT_ADD", "register:40f0:8", ["const:564548:8", "const:4:8"]]
+ 00564548 ["CALL", null, ["callee:00c5cb00:8"]]
- 00562318 bytes b2db1b94
+ 00564548 bytes 6ee11b94
~~~


<a id="compare-83c1559685aa0191d57660b744be2bc1"></a>

### [`00562a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562a64.md) → [`00564c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/00564c94.md) FUN_00564c94

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 20件 [`00562340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562340.md) [`00563c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563c0c.md) [`0064b5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064b/0064b5a8.md) [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) [`006d06b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d0/006d06b8.md) · 呼出先 10件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 20件 [`00564570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/00564570.md) [`00565e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565e3c.md) [`0064d600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0064d/0064d600.md) [`00651104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00651/00651104.md) [`006d279c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d2/006d279c.md) · 呼出先 10件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00562b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562a64.md#insn-00562b44) · [`00562b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562a64.md#insn-00562b58) · [`00562bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562a64.md#insn-00562bf4)
- 新版 [`00564d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/00564c94.md#insn-00564d74) · [`00564d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/00564c94.md#insn-00564d88) · [`00564e24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/00564c94.md#insn-00564e24)

~~~diff
- 00562b44 ["INT_ADD", "register:40f0:8", ["const:562b44:8", "const:4:8"]]
- 00562b44 ["CALL", null, ["callee:00c5cc20:8"]]
+ 00564d74 ["INT_ADD", "register:40f0:8", ["const:564d74:8", "const:4:8"]]
+ 00564d74 ["CALL", null, ["callee:00c5cc20:8"]]
- 00562b44 bytes efd91b94
+ 00564d74 bytes abdf1b94
- 00562b58 ["INT_ADD", "register:40f0:8", ["const:562b58:8", "const:4:8"]]
- 00562b58 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00564d88 ["INT_ADD", "register:40f0:8", ["const:564d88:8", "const:4:8"]]
+ 00564d88 ["CALL", null, ["callee:00c5cca0:8"]]
- 00562b58 bytes 0ada1b94
+ 00564d88 bytes c6df1b94
- 00562bf4 ["INT_ADD", "register:40f0:8", ["const:562bf4:8", "const:4:8"]]
- 00562bf4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00564e24 ["INT_ADD", "register:40f0:8", ["const:564e24:8", "const:4:8"]]
+ 00564e24 ["CALL", null, ["callee:00c5cae0:8"]]
- 00562bf4 bytes 73d91b94
+ 00564e24 bytes 2fdf1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a401fb55fc80ff1b1525a8434d9a142d"></a>

### [`00562ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562ff4.md) → [`00565224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565224.md) FUN_00565224

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00563060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563060.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00565290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565290.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056301c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562ff4.md#insn-0056301c)
- 新版 [`0056524c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565224.md#insn-0056524c)

~~~diff
- 0056301c ["INT_ADD", "register:40f0:8", ["const:56301c:8", "const:4:8"]]
- 0056301c ["CALL", null, ["callee:00565290:8"]]
+ 0056524c ["INT_ADD", "register:40f0:8", ["const:56524c:8", "const:4:8"]]
+ 0056524c ["CALL", null, ["callee:00565290:8"]]
- 0056301c bytes 11000094
+ 0056524c bytes 11000094
~~~


<a id="compare-3f9b3bb833fe3cf2363abcd6922d653e"></a>

### [`00563060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563060.md) → [`00565290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565290.md) FUN_00565290

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`00562ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562ff4.md) [`00563100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563100.md) [`00563408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563408.md) [`00563794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563794.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`00565224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565224.md) [`00565330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565330.md) [`00565638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565638.md) [`005659c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/005659c4.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00563098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563060.md#insn-00563098) · [`005630a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563060.md#insn-005630a8) · [`005630b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563060.md#insn-005630b8)
- 新版 [`005652c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565290.md#insn-005652c8) · [`005652d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565290.md#insn-005652d8) · [`005652e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565290.md#insn-005652e8)

~~~diff
- 00563098 ["INT_ADD", "register:40f0:8", ["const:563098:8", "const:4:8"]]
- 00563098 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005652c8 ["INT_ADD", "register:40f0:8", ["const:5652c8:8", "const:4:8"]]
+ 005652c8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00563098 bytes 52d81b94
+ 005652c8 bytes 0ede1b94
- 005630a8 ["INT_ADD", "register:40f0:8", ["const:5630a8:8", "const:4:8"]]
- 005630a8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005652d8 ["INT_ADD", "register:40f0:8", ["const:5652d8:8", "const:4:8"]]
+ 005652d8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005630a8 bytes 4ed81b94
+ 005652d8 bytes 0ade1b94
- 005630b8 ["INT_ADD", "register:40f0:8", ["const:5630b8:8", "const:4:8"]]
- 005630b8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005652e8 ["INT_ADD", "register:40f0:8", ["const:5652e8:8", "const:4:8"]]
+ 005652e8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005630b8 bytes 4ad81b94
+ 005652e8 bytes 06de1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89da0e93065f07ece748f26b5f8086bd"></a>

### [`00563100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563100.md) → [`00565330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565330.md) FUN_00565330

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00561384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561384.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0056304c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/0056304c.md) [`00563060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563060.md) [`00563338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563338.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`005635b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005635b4.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0056527c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/0056527c.md) [`00565290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565290.md) [`00565568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565568.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005631c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563100.md#insn-005631c4) · [`005631f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563100.md#insn-005631f4) · [`00563288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563100.md#insn-00563288)
- 新版 [`005653f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565330.md#insn-005653f4) · [`00565424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565330.md#insn-00565424) · [`005654b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565330.md#insn-005654b8)

~~~diff
- 005631c4 ["INT_ADD", "register:40f0:8", ["const:5631c4:8", "const:4:8"]]
- 005631c4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005653f4 ["INT_ADD", "register:40f0:8", ["const:5653f4:8", "const:4:8"]]
+ 005653f4 ["CALL", null, ["callee:00c5cae0:8"]]
- 005631c4 bytes ffd71b94
+ 005653f4 bytes bbdd1b94
- 005631f4 ["INT_ADD", "register:40f0:8", ["const:5631f4:8", "const:4:8"]]
- 005631f4 ["CALL", null, ["callee:00565568:8"]]
+ 00565424 ["INT_ADD", "register:40f0:8", ["const:565424:8", "const:4:8"]]
+ 00565424 ["CALL", null, ["callee:00565568:8"]]
- 005631f4 bytes 51000094
+ 00565424 bytes 51000094
- 00563288 ["INT_ADD", "register:40f0:8", ["const:563288:8", "const:4:8"]]
- 00563288 ["CALL", null, ["callee:00565290:8"]]
+ 005654b8 ["INT_ADD", "register:40f0:8", ["const:5654b8:8", "const:4:8"]]
+ 005654b8 ["CALL", null, ["callee:00565290:8"]]
- 00563288 bytes 76ffff97
+ 005654b8 bytes 76ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7fd5d460669fd204c3e82e53f9b3c17b"></a>

### [`00563338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563338.md) → [`00565568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565568.md) FUN_00565568

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00561384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561384.md) [`00563100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563100.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00597978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597978.md)
- 新版 呼出元 2件 [`005635b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005635b4.md) [`00565330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565330.md) · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00599ba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599ba8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056335c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563338.md#insn-0056335c) · [`00563384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563338.md#insn-00563384) · [`005633b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563338.md#insn-005633b8)
- 新版 [`0056558c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565568.md#insn-0056558c) · [`005655b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565568.md#insn-005655b4) · [`005655e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565568.md#insn-005655e8)

~~~diff
- 0056335c ["INT_ADD", "register:40f0:8", ["const:56335c:8", "const:4:8"]]
- 0056335c ["CALL", null, ["callee:00599ba8:8"]]
+ 0056558c ["INT_ADD", "register:40f0:8", ["const:56558c:8", "const:4:8"]]
+ 0056558c ["CALL", null, ["callee:00599ba8:8"]]
- 0056335c bytes 87d10094
+ 0056558c bytes 87d10094
- 00563384 ["INT_ADD", "register:40f0:8", ["const:563384:8", "const:4:8"]]
- 00563384 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005655b4 ["INT_ADD", "register:40f0:8", ["const:5655b4:8", "const:4:8"]]
+ 005655b4 ["CALL", null, ["callee:0043e0c0:8"]]
- 00563384 bytes c362fb97
+ 005655b4 bytes c362fb97
- 005633b8 ["INT_ADD", "register:40f0:8", ["const:5633b8:8", "const:4:8"]]
- 005633b8 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005655e8 ["INT_ADD", "register:40f0:8", ["const:5655e8:8", "const:4:8"]]
+ 005655e8 ["CALL", null, ["callee:0043e0c0:8"]]
- 005633b8 bytes b662fb97
+ 005655e8 bytes b662fb97
~~~


<a id="compare-c043a0ea32590d91bc65e895ff7bc1c1"></a>

### [`00563408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563408.md) → [`00565638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565638.md) FUN_00565638

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005613d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/005613d4.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0056304c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/0056304c.md) [`00563060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563060.md) [`00563650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563650.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00563604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563604.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0056527c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/0056527c.md) [`00565290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565290.md) [`00565880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565880.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005634d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563408.md#insn-005634d4) · [`00563508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563408.md#insn-00563508) · [`0056359c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563408.md#insn-0056359c)
- 新版 [`00565704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565638.md#insn-00565704) · [`00565738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565638.md#insn-00565738) · [`005657cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565638.md#insn-005657cc)

~~~diff
- 005634d4 ["INT_ADD", "register:40f0:8", ["const:5634d4:8", "const:4:8"]]
- 005634d4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00565704 ["INT_ADD", "register:40f0:8", ["const:565704:8", "const:4:8"]]
+ 00565704 ["CALL", null, ["callee:00c5cae0:8"]]
- 005634d4 bytes 3bd71b94
+ 00565704 bytes f7dc1b94
- 00563508 ["INT_ADD", "register:40f0:8", ["const:563508:8", "const:4:8"]]
- 00563508 ["CALL", null, ["callee:00565880:8"]]
+ 00565738 ["INT_ADD", "register:40f0:8", ["const:565738:8", "const:4:8"]]
+ 00565738 ["CALL", null, ["callee:00565880:8"]]
- 00563508 bytes 52000094
+ 00565738 bytes 52000094
- 0056359c ["INT_ADD", "register:40f0:8", ["const:56359c:8", "const:4:8"]]
- 0056359c ["CALL", null, ["callee:00565290:8"]]
+ 005657cc ["INT_ADD", "register:40f0:8", ["const:5657cc:8", "const:4:8"]]
+ 005657cc ["CALL", null, ["callee:00565290:8"]]
- 0056359c bytes b1feff97
+ 005657cc bytes b1feff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea817300efa1113448eefae21e808733"></a>

### [`00563650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563650.md) → [`00565880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565880.md) FUN_00565880

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005613d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/005613d4.md) [`00563408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563408.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 2件 [`00563604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563604.md) [`00565638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565638.md) · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00563684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563650.md#insn-00563684) · [`005636ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563650.md#insn-005636ac) · [`005636d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563650.md#insn-005636d4)
- 新版 [`005658b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565880.md#insn-005658b4) · [`005658dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565880.md#insn-005658dc) · [`00565904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565880.md#insn-00565904)

~~~diff
- 00563684 ["INT_ADD", "register:40f0:8", ["const:563684:8", "const:4:8"]]
- 00563684 ["CALL", null, ["callee:00c58920:8"]]
+ 005658b4 ["INT_ADD", "register:40f0:8", ["const:5658b4:8", "const:4:8"]]
+ 005658b4 ["CALL", null, ["callee:00c58920:8"]]
- 00563684 bytes 5bc61b94
+ 005658b4 bytes 1bcc1b94
- 005636ac ["INT_ADD", "register:40f0:8", ["const:5636ac:8", "const:4:8"]]
- 005636ac ["CALL", null, ["callee:0043e0c0:8"]]
+ 005658dc ["INT_ADD", "register:40f0:8", ["const:5658dc:8", "const:4:8"]]
+ 005658dc ["CALL", null, ["callee:0043e0c0:8"]]
- 005636ac bytes f961fb97
+ 005658dc bytes f961fb97
- 005636d4 ["INT_ADD", "register:40f0:8", ["const:5636d4:8", "const:4:8"]]
- 005636d4 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00565904 ["INT_ADD", "register:40f0:8", ["const:565904:8", "const:4:8"]]
+ 00565904 ["CALL", null, ["callee:0043e0c0:8"]]
- 005636d4 bytes ef61fb97
+ 00565904 bytes ef61fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4134f05e62a47c3555c883f6c0f67834"></a>

### [`00563794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563794.md) → [`005659c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/005659c4.md) FUN_005659c4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00563060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563060.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00565290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565290.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005637cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563794.md#insn-005637cc)
- 新版 [`005659fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/005659c4.md#insn-005659fc)

~~~diff
- 005637cc ["INT_ADD", "register:40f0:8", ["const:5637cc:8", "const:4:8"]]
- 005637cc ["CALL", null, ["callee:00565290:8"]]
+ 005659fc ["INT_ADD", "register:40f0:8", ["const:5659fc:8", "const:4:8"]]
+ 005659fc ["CALL", null, ["callee:00565290:8"]]
- 005637cc bytes 25feff97
+ 005659fc bytes 25feff97
~~~


<a id="compare-f045ec0f5c9fe3b8f0ba9fde2a0fc609"></a>

### [`00563a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563a7c.md) → [`00565cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565cac.md) FUN_00565cac

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00563a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563a7c.md#insn-00563a98)
- 新版 [`00565cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565cac.md#insn-00565cc8)

~~~diff
- 00563a98 ["INT_ADD", "register:40f0:8", ["const:563a98:8", "const:4:8"]]
- 00563a98 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00565cc8 ["INT_ADD", "register:40f0:8", ["const:565cc8:8", "const:4:8"]]
+ 00565cc8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00563a98 bytes d2d51b94
+ 00565cc8 bytes 8edb1b94
~~~


<a id="compare-22e58fc41e77e59ce5bb63f99f7f5ade"></a>

### [`00563ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563ac0.md) → [`00565cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565cf0.md) FUN_00565cf0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005620a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005620a4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005642d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005642d4.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00563adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563ac0.md#insn-00563adc) · [`00563aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563ac0.md#insn-00563aec)
- 新版 [`00565d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565cf0.md#insn-00565d0c) · [`00565d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565cf0.md#insn-00565d1c)

~~~diff
- 00563adc ["INT_ADD", "register:40f0:8", ["const:563adc:8", "const:4:8"]]
- 00563adc ["CALL", null, ["callee:00c5cb00:8"]]
+ 00565d0c ["INT_ADD", "register:40f0:8", ["const:565d0c:8", "const:4:8"]]
+ 00565d0c ["CALL", null, ["callee:00c5cb00:8"]]
- 00563adc bytes c1d51b94
+ 00565d0c bytes 7ddb1b94
- 00563aec ["INT_ADD", "register:40f0:8", ["const:563aec:8", "const:4:8"]]
- 00563aec ["CALL", null, ["callee:00c5cb00:8"]]
+ 00565d1c ["INT_ADD", "register:40f0:8", ["const:565d1c:8", "const:4:8"]]
+ 00565d1c ["CALL", null, ["callee:00c5cb00:8"]]
- 00563aec bytes bdd51b94
+ 00565d1c bytes 79db1b94
~~~


<a id="compare-dc2eea9cbb1a675f1bb8960b366debf5"></a>

### [`00563e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563e74.md) → [`005660a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/005660a4.md) FUN_005660a4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00563c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563c0c.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00549444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549444.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00565e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565e3c.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0054b674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b674.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00563ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563e74.md#insn-00563ec4) · [`00563ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563e74.md#insn-00563ef0) · [`00563efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563e74.md#insn-00563efc)
- 新版 [`005660f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/005660a4.md#insn-005660f4) · [`00566120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/005660a4.md#insn-00566120) · [`0056612c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/005660a4.md#insn-0056612c)

~~~diff
- 00563ec4 ["INT_ADD", "register:40f0:8", ["const:563ec4:8", "const:4:8"]]
- 00563ec4 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005660f4 ["INT_ADD", "register:40f0:8", ["const:5660f4:8", "const:4:8"]]
+ 005660f4 ["CALL", null, ["callee:0043e0c0:8"]]
- 00563ec4 bytes f35ffb97
+ 005660f4 bytes f35ffb97
- 00563ef0 ["INT_ADD", "register:40f0:8", ["const:563ef0:8", "const:4:8"]]
- 00563ef0 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00566120 ["INT_ADD", "register:40f0:8", ["const:566120:8", "const:4:8"]]
+ 00566120 ["CALL", null, ["callee:0043e0c0:8"]]
- 00563ef0 bytes e85ffb97
+ 00566120 bytes e85ffb97
- 00563efc ["INT_ADD", "register:40f0:8", ["const:563efc:8", "const:4:8"]]
- 00563efc ["CALL", null, ["callee:0054b674:8"]]
+ 0056612c ["INT_ADD", "register:40f0:8", ["const:56612c:8", "const:4:8"]]
+ 0056612c ["CALL", null, ["callee:0054b674:8"]]
- 00563efc bytes 5295ff97
+ 0056612c bytes 5295ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-280e5e18a8042aa0c83c8fa04c8fc193"></a>

### [`00563f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563f84.md) → [`005661b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/005661b4.md) FUN_005661b4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00547f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547f20.md) [`00564650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564650.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0054a150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a150.md) [`00566880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566880.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00563f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563f84.md#insn-00563f98) · [`00563fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563f84.md#insn-00563fb4)
- 新版 [`005661c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/005661b4.md#insn-005661c8) · [`005661e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/005661b4.md#insn-005661e4)

~~~diff
- 00563f98 ["INT_ADD", "register:40f0:8", ["const:563f98:8", "const:4:8"]]
- 00563f98 ["CALL", null, ["callee:0054a150:8"]]
+ 005661c8 ["INT_ADD", "register:40f0:8", ["const:5661c8:8", "const:4:8"]]
+ 005661c8 ["CALL", null, ["callee:0054a150:8"]]
- 00563f98 bytes e28fff97
+ 005661c8 bytes e28fff97
- 00563fb4 ["INT_ADD", "register:40f0:8", ["const:563fb4:8", "const:4:8"]]
- 00563fb4 ["CALL", null, ["callee:00566880:8"]]
+ 005661e4 ["INT_ADD", "register:40f0:8", ["const:5661e4:8", "const:4:8"]]
+ 005661e4 ["CALL", null, ["callee:00566880:8"]]
- 00563fb4 bytes a7010094
+ 005661e4 bytes a7010094
~~~


<a id="compare-3d7bab2c6780c4d6f18d4a09eb4a49f4"></a>

### [`00563fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563fd0.md) → [`00566200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566200.md) FUN_00566200

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00494138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494138.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00496368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496368.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00563fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563fd0.md#insn-00563fe8)
- 新版 [`00566218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566200.md#insn-00566218)

~~~diff
- 00563fe8 ["INT_ADD", "register:40f0:8", ["const:563fe8:8", "const:4:8"]]
- 00563fe8 ["CALL", null, ["callee:00496368:8"]]
+ 00566218 ["INT_ADD", "register:40f0:8", ["const:566218:8", "const:4:8"]]
+ 00566218 ["CALL", null, ["callee:00496368:8"]]
- 00563fe8 bytes 54c0fc97
+ 00566218 bytes 54c0fc97
~~~


<a id="compare-01df38187a448d476dd13141d2bba1bf"></a>

### [`0056403c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/0056403c.md) → [`0056626c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/0056626c.md) FUN_0056626c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00548408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548408.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md) [`0054a638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a638.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00564054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/0056403c.md#insn-00564054) · [`005640b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/0056403c.md#insn-005640b4) · [`005640c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/0056403c.md#insn-005640c8)
- 新版 [`00566284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/0056626c.md#insn-00566284) · [`005662e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/0056626c.md#insn-005662e4) · [`005662f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/0056626c.md#insn-005662f8)

~~~diff
- 00564054 ["INT_ADD", "register:40f0:8", ["const:564054:8", "const:4:8"]]
- 00564054 ["CALL", null, ["callee:0054a638:8"]]
+ 00566284 ["INT_ADD", "register:40f0:8", ["const:566284:8", "const:4:8"]]
+ 00566284 ["CALL", null, ["callee:0054a638:8"]]
- 00564054 bytes ed90ff97
+ 00566284 bytes ed90ff97
- 005640b4 ["INT_ADD", "register:40f0:8", ["const:5640b4:8", "const:4:8"]]
- 005640b4 ["CALL", null, ["callee:0054331c:8"]]
+ 005662e4 ["INT_ADD", "register:40f0:8", ["const:5662e4:8", "const:4:8"]]
+ 005662e4 ["CALL", null, ["callee:0054331c:8"]]
- 005640b4 bytes 0e74ff97
+ 005662e4 bytes 0e74ff97
- 005640c8 ["INT_ADD", "register:40f0:8", ["const:5640c8:8", "const:4:8"]]
- 005640c8 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005662f8 ["INT_ADD", "register:40f0:8", ["const:5662f8:8", "const:4:8"]]
+ 005662f8 ["CALL", null, ["callee:0043e0c0:8"]]
- 005640c8 bytes 725ffb97
+ 005662f8 bytes 725ffb97
~~~


<a id="compare-633e15e256e20f432c27827f2d50b59c"></a>

### [`00564134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564134.md) → [`00566364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566364.md) FUN_00566364

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005646f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005646f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00566920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00564140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564134.md#insn-00564140)
- 新版 [`00566370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566364.md#insn-00566370)

~~~diff
- 00564140 ["INT_ADD", "register:40f0:8", ["const:564140:8", "const:4:8"]]
- 00564140 ["CALL", null, ["callee:00566920:8"]]
+ 00566370 ["INT_ADD", "register:40f0:8", ["const:566370:8", "const:4:8"]]
+ 00566370 ["CALL", null, ["callee:00566920:8"]]
- 00564140 bytes 6c010094
+ 00566370 bytes 6c010094
~~~


<a id="compare-2dd89f5191c8f0b1b7396e71151aa69b"></a>

### [`005641a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005641a0.md) → [`005663d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/005663d0.md) FUN_005663d0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 11件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`005648f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005648f8.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`00566b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566b28.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00564248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005641a0.md#insn-00564248) · [`0056427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005641a0.md#insn-0056427c) · [`005642e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005641a0.md#insn-005642e0)
- 新版 [`00566478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/005663d0.md#insn-00566478) · [`005664ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/005663d0.md#insn-005664ac) · [`00566510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/005663d0.md#insn-00566510)

~~~diff
- 00564248 ["INT_ADD", "register:40f0:8", ["const:564248:8", "const:4:8"]]
- 00564248 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00566478 ["INT_ADD", "register:40f0:8", ["const:566478:8", "const:4:8"]]
+ 00566478 ["CALL", null, ["callee:0043e0c0:8"]]
- 00564248 bytes 125ffb97
+ 00566478 bytes 125ffb97
- 0056427c ["INT_ADD", "register:40f0:8", ["const:56427c:8", "const:4:8"]]
- 0056427c ["CALL", null, ["callee:0043e0c0:8"]]
+ 005664ac ["INT_ADD", "register:40f0:8", ["const:5664ac:8", "const:4:8"]]
+ 005664ac ["CALL", null, ["callee:0043e0c0:8"]]
- 0056427c bytes 055ffb97
+ 005664ac bytes 055ffb97
- 005642e0 ["INT_ADD", "register:40f0:8", ["const:5642e0:8", "const:4:8"]]
- 005642e0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00566510 ["INT_ADD", "register:40f0:8", ["const:566510:8", "const:4:8"]]
+ 00566510 ["CALL", null, ["callee:00c5cae0:8"]]
- 005642e0 bytes b8d31b94
+ 00566510 bytes 74d91b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2fba0182a102c9a644f23038e30f58ee"></a>

### [`00564650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564650.md) → [`00566880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566880.md) FUN_00566880

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00563f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563f84.md) [`00585270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585270.md) [`00865c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00865/00865c7c.md) [`00890660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/00890660.md) · 呼出先 2件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`005661b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/005661b4.md) [`005874a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005874a0.md) [`0086846c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00868/0086846c.md) [`00892e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00892/00892e3c.md) · 呼出先 2件 [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005646b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564650.md#insn-005646b4) · [`005646c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564650.md#insn-005646c4) · [`005646d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564650.md#insn-005646d4)
- 新版 [`005668e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566880.md#insn-005668e4) · [`005668f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566880.md#insn-005668f4) · [`00566904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566880.md#insn-00566904)

~~~diff
- 005646b4 ["INT_ADD", "register:40f0:8", ["const:5646b4:8", "const:4:8"]]
- 005646b4 ["CALL", null, ["callee:00496bb0:8"]]
+ 005668e4 ["INT_ADD", "register:40f0:8", ["const:5668e4:8", "const:4:8"]]
+ 005668e4 ["CALL", null, ["callee:00496bb0:8"]]
- 005646b4 bytes b3c0fc97
+ 005668e4 bytes b3c0fc97
- 005646c4 ["INT_ADD", "register:40f0:8", ["const:5646c4:8", "const:4:8"]]
- 005646c4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005668f4 ["INT_ADD", "register:40f0:8", ["const:5668f4:8", "const:4:8"]]
+ 005668f4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005646c4 bytes c7d21b94
+ 005668f4 bytes 83d81b94
- 005646d4 ["INT_ADD", "register:40f0:8", ["const:5646d4:8", "const:4:8"]]
- 005646d4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00566904 ["INT_ADD", "register:40f0:8", ["const:566904:8", "const:4:8"]]
+ 00566904 ["CALL", null, ["callee:00c5cb00:8"]]
- 005646d4 bytes c3d21b94
+ 00566904 bytes 7fd81b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-311fcc19437f4dad893e1111c7da1608"></a>

### [`005646f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005646f0.md) → [`00566920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566920.md) FUN_00566920

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00564134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564134.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00566364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566364.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056476c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005646f0.md#insn-0056476c) · [`00564794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005646f0.md#insn-00564794) · [`00564800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005646f0.md#insn-00564800)
- 新版 [`0056699c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566920.md#insn-0056699c) · [`005669c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566920.md#insn-005669c4) · [`00566a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566920.md#insn-00566a30)

~~~diff
- 0056476c ["INT_ADD", "register:40f0:8", ["const:56476c:8", "const:4:8"]]
- 0056476c ["CALL", null, ["callee:00c5cca0:8"]]
+ 0056699c ["INT_ADD", "register:40f0:8", ["const:56699c:8", "const:4:8"]]
+ 0056699c ["CALL", null, ["callee:00c5cca0:8"]]
- 0056476c bytes 05d31b94
+ 0056699c bytes c1d81b94
- 00564794 ["INT_ADD", "register:40f0:8", ["const:564794:8", "const:4:8"]]
- 00564794 ["CALL", null, ["callee:00c5cca0:8"]]
+ 005669c4 ["INT_ADD", "register:40f0:8", ["const:5669c4:8", "const:4:8"]]
+ 005669c4 ["CALL", null, ["callee:00c5cca0:8"]]
- 00564794 bytes fbd21b94
+ 005669c4 bytes b7d81b94
- 00564800 ["INT_ADD", "register:40f0:8", ["const:564800:8", "const:4:8"]]
- 00564800 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00566a30 ["INT_ADD", "register:40f0:8", ["const:566a30:8", "const:4:8"]]
+ 00566a30 ["CALL", null, ["callee:00c5cca0:8"]]
- 00564800 bytes e0d21b94
+ 00566a30 bytes 9cd81b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9855baeacf0baaab8ea9ae775164def7"></a>

### [`00564d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564d44.md) → [`00566f74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566f74.md) FUN_00566f74

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00564d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564d44.md#insn-00564d80) · [`00564da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564d44.md#insn-00564da4) · [`00564df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564d44.md#insn-00564df0)
- 新版 [`00566fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566f74.md#insn-00566fb0) · [`00566fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566f74.md#insn-00566fd4) · [`00567020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566f74.md#insn-00567020)

~~~diff
- 00564d80 ["COPY", "register:0:8", ["register:4048:8"]]
- 00564d80 ["INT_ADD", "register:40f0:8", ["const:564d80:8", "const:4:8"]]
- 00564d80 ["CALLIND", null, ["register:0:8"]]
+ 00566fb0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00566fb0 ["INT_ADD", "register:40f0:8", ["const:566fb0:8", "const:4:8"]]
+ 00566fb0 ["CALLIND", null, ["register:0:8"]]
- 00564d80 bytes 20013fd6
+ 00566fb0 bytes 20013fd6
- 00564da4 ["COPY", "register:0:8", ["register:4048:8"]]
- 00564da4 ["INT_ADD", "register:40f0:8", ["const:564da4:8", "const:4:8"]]
- 00564da4 ["CALLIND", null, ["register:0:8"]]
+ 00566fd4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00566fd4 ["INT_ADD", "register:40f0:8", ["const:566fd4:8", "const:4:8"]]
+ 00566fd4 ["CALLIND", null, ["register:0:8"]]
- 00564da4 bytes 20013fd6
+ 00566fd4 bytes 20013fd6
- 00564df0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00564df0 ["INT_ADD", "register:40f0:8", ["const:564df0:8", "const:4:8"]]
- 00564df0 ["CALLIND", null, ["register:0:8"]]
+ 00567020 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00567020 ["INT_ADD", "register:40f0:8", ["const:567020:8", "const:4:8"]]
+ 00567020 ["CALLIND", null, ["register:0:8"]]
- 00564df0 bytes 00013fd6
+ 00567020 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0bb81b6f53c63a2c044449ef64d11ff"></a>

### [`005654b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005654b4.md) → [`005676e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/005676e4.md) FUN_005676e4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005654f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005654b4.md#insn-005654f0) · [`00565540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005654b4.md#insn-00565540) · [`005655b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005654b4.md#insn-005655b0)
- 新版 [`00567720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/005676e4.md#insn-00567720) · [`00567770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/005676e4.md#insn-00567770) · [`005677e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/005676e4.md#insn-005677e0)

~~~diff
- 005654f0 ["COPY", "register:0:8", ["register:4048:8"]]
- 005654f0 ["INT_ADD", "register:40f0:8", ["const:5654f0:8", "const:4:8"]]
- 005654f0 ["CALLIND", null, ["register:0:8"]]
+ 00567720 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00567720 ["INT_ADD", "register:40f0:8", ["const:567720:8", "const:4:8"]]
+ 00567720 ["CALLIND", null, ["register:0:8"]]
- 005654f0 bytes 20013fd6
+ 00567720 bytes 20013fd6
- 00565540 ["COPY", "register:0:8", ["register:4048:8"]]
- 00565540 ["INT_ADD", "register:40f0:8", ["const:565540:8", "const:4:8"]]
- 00565540 ["CALLIND", null, ["register:0:8"]]
+ 00567770 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00567770 ["INT_ADD", "register:40f0:8", ["const:567770:8", "const:4:8"]]
+ 00567770 ["CALLIND", null, ["register:0:8"]]
- 00565540 bytes 20013fd6
+ 00567770 bytes 20013fd6
- 005655b0 ["INT_ADD", "register:40f0:8", ["const:5655b0:8", "const:4:8"]]
- 005655b0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005677e0 ["INT_ADD", "register:40f0:8", ["const:5677e0:8", "const:4:8"]]
+ 005677e0 ["CALL", null, ["callee:00c5cb00:8"]]
- 005655b0 bytes 0ccf1b94
+ 005677e0 bytes c8d41b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec043f90dc98bdb9d29ff6869a904eb1"></a>

### [`005658f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005658f4.md) → [`00567b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567b24.md) FUN_00567b24

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0056a4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a4e4.md) [`0056ba40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056ba40.md) [`0056bb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bb0c.md) [`0056bd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bd94.md) · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md)
- 新版 呼出元 4件 [`0056c714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c714.md) [`0056dc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dc70.md) [`0056dd3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dd3c.md) [`0056dfc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dfc4.md) · 呼出先 2件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5ec50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00565918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005658f4.md#insn-00565918) · [`0056594c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005658f4.md#insn-0056594c) · [`00565964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005658f4.md#insn-00565964)
- 新版 [`00567b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567b24.md#insn-00567b48) · [`00567b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567b24.md#insn-00567b7c) · [`00567b94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567b24.md#insn-00567b94)

~~~diff
- 00565918 ["INT_ADD", "register:40f0:8", ["const:565918:8", "const:4:8"]]
- 00565918 ["CALL", null, ["callee:00c5d2b0:8"]]
+ 00567b48 ["INT_ADD", "register:40f0:8", ["const:567b48:8", "const:4:8"]]
+ 00567b48 ["CALL", null, ["callee:00c5d2b0:8"]]
- 00565918 bytes 1ed01b94
+ 00567b48 bytes dad51b94
- 0056594c ["INT_ADD", "register:40f0:8", ["const:56594c:8", "const:4:8"]]
- 0056594c ["CALL", null, ["callee:00c5d2b0:8"]]
+ 00567b7c ["INT_ADD", "register:40f0:8", ["const:567b7c:8", "const:4:8"]]
+ 00567b7c ["CALL", null, ["callee:00c5d2b0:8"]]
- 0056594c bytes 11d01b94
+ 00567b7c bytes cdd51b94
- 00565964 ["INT_ADD", "register:40f0:8", ["const:565964:8", "const:4:8"]]
- 00565964 ["CALL", null, ["callee:00c5d2b0:8"]]
+ 00567b94 ["INT_ADD", "register:40f0:8", ["const:567b94:8", "const:4:8"]]
+ 00567b94 ["CALL", null, ["callee:00c5d2b0:8"]]
- 00565964 bytes 0bd01b94
+ 00567b94 bytes c7d51b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da37afd98013d56d5c77640c8dab53c0"></a>

### [`00568c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568c98.md) → [`0056aec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056a/0056aec8.md) FUN_0056aec8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) [`00569e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569e5c.md) · 呼出先 1件 [`00c5b380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b380.md)
- 新版 呼出元 2件 [`005691a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md) [`0056c08c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c08c.md) · 呼出先 1件 [`00c5eca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00568cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568c98.md#insn-00568cd4)
- 新版 [`0056af04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056a/0056aec8.md#insn-0056af04)

~~~diff
- 00568cd4 ["INT_ADD", "register:40f0:8", ["const:568cd4:8", "const:4:8"]]
- 00568cd4 ["CALL", null, ["callee:00c5eca0:8"]]
+ 0056af04 ["INT_ADD", "register:40f0:8", ["const:56af04:8", "const:4:8"]]
+ 0056af04 ["CALL", null, ["callee:00c5eca0:8"]]
- 00568cd4 bytes abc91b94
+ 0056af04 bytes 67cf1b94
~~~


<a id="compare-cc81ff6517b41686e9274d80ad4be18a"></a>

### [`0056962c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/0056962c.md) → [`0056b85c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056b85c.md) FUN_0056b85c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) · 呼出先 3件 [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) [`00566c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566c88.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0056af1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056a/0056af1c.md) · 呼出先 3件 [`00567ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567ff8.md) [`00568eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00568/00568eb8.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056965c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/0056962c.md#insn-0056965c) · [`00569674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/0056962c.md#insn-00569674) · [`005696a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/0056962c.md#insn-005696a0)
- 新版 [`0056b88c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056b85c.md#insn-0056b88c) · [`0056b8a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056b85c.md#insn-0056b8a4) · [`0056b8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056b85c.md#insn-0056b8d0)

~~~diff
- 0056965c ["INT_ADD", "register:40f0:8", ["const:56965c:8", "const:4:8"]]
- 0056965c ["CALL", null, ["callee:00567ff8:8"]]
+ 0056b88c ["INT_ADD", "register:40f0:8", ["const:56b88c:8", "const:4:8"]]
+ 0056b88c ["CALL", null, ["callee:00567ff8:8"]]
- 0056965c bytes dbf1ff97
+ 0056b88c bytes dbf1ff97
- 00569674 ["INT_ADD", "register:40f0:8", ["const:569674:8", "const:4:8"]]
- 00569674 ["CALL", null, ["callee:00568eb8:8"]]
+ 0056b8a4 ["INT_ADD", "register:40f0:8", ["const:56b8a4:8", "const:4:8"]]
+ 0056b8a4 ["CALL", null, ["callee:00568eb8:8"]]
- 00569674 bytes 85f5ff97
+ 0056b8a4 bytes 85f5ff97
- 005696a0 ["INT_ADD", "register:40f0:8", ["const:5696a0:8", "const:4:8"]]
- 005696a0 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0056b8d0 ["INT_ADD", "register:40f0:8", ["const:56b8d0:8", "const:4:8"]]
+ 0056b8d0 ["CALL", null, ["callee:00c5cb30:8"]]
- 005696a0 bytes dcbe1b94
+ 0056b8d0 bytes 98c41b94
~~~


<a id="compare-86c7cb9694de608200603928e56a8e34"></a>

### [`005696a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/005696a4.md) → [`0056b8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056b8d4.md) FUN_0056b8d4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) [`0056cdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cdd0.md) · 呼出先 4件 [`0056d5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d5e0.md) [`0056d650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md) [`0056d7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d7a8.md) [`00c5b3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3a0.md)
- 新版 呼出元 2件 [`0056af1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056a/0056af1c.md) [`0056f000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f000.md) · 呼出先 4件 [`0056f810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f810.md) [`0056f880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f880.md) [`0056f9d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f9d8.md) [`00c5ecc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005696d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/005696a4.md#insn-005696d0) · [`00569764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/005696a4.md#insn-00569764) · [`005697a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/005696a4.md#insn-005697a0)
- 新版 [`0056b900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056b8d4.md#insn-0056b900) · [`0056b994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056b8d4.md#insn-0056b994) · [`0056b9d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056b8d4.md#insn-0056b9d0)

~~~diff
- 005696d0 ["INT_ADD", "register:40f0:8", ["const:5696d0:8", "const:4:8"]]
- 005696d0 ["CALL", null, ["callee:0056f880:8"]]
+ 0056b900 ["INT_ADD", "register:40f0:8", ["const:56b900:8", "const:4:8"]]
+ 0056b900 ["CALL", null, ["callee:0056f880:8"]]
- 005696d0 bytes e00f0094
+ 0056b900 bytes e00f0094
- 00569764 ["INT_ADD", "register:40f0:8", ["const:569764:8", "const:4:8"]]
- 00569764 ["CALL", null, ["callee:00c5ecc0:8"]]
+ 0056b994 ["INT_ADD", "register:40f0:8", ["const:56b994:8", "const:4:8"]]
+ 0056b994 ["CALL", null, ["callee:00c5ecc0:8"]]
- 00569764 bytes 0fc71b94
+ 0056b994 bytes cbcc1b94
- 005697a0 ["INT_ADD", "register:40f0:8", ["const:5697a0:8", "const:4:8"]]
- 005697a0 ["CALL", null, ["callee:00c5ecc0:8"]]
+ 0056b9d0 ["INT_ADD", "register:40f0:8", ["const:56b9d0:8", "const:4:8"]]
+ 0056b9d0 ["CALL", null, ["callee:00c5ecc0:8"]]
- 005697a0 bytes 00c71b94
+ 0056b9d0 bytes bccc1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-055c44e152e5759c8be77374a5646b31"></a>

### [`00569850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569850.md) → [`0056ba80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056ba80.md) FUN_0056ba80

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) [`0056bc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bc7c.md) [`0056c5ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c5ac.md) · 呼出先 4件 [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) [`00566c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566c88.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md)
- 新版 呼出元 3件 [`0056af1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056a/0056af1c.md) [`0056deac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056deac.md) [`0056e7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e7dc.md) · 呼出先 4件 [`00567ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567ff8.md) [`00568eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00568/00568eb8.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5ecb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005698dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569850.md#insn-005698dc) · [`005698f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569850.md#insn-005698f8) · [`00569930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569850.md#insn-00569930)
- 新版 [`0056bb0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056ba80.md#insn-0056bb0c) · [`0056bb28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056ba80.md#insn-0056bb28) · [`0056bb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056ba80.md#insn-0056bb60)

~~~diff
- 005698dc ["INT_ADD", "register:40f0:8", ["const:5698dc:8", "const:4:8"]]
- 005698dc ["CALL", null, ["callee:00c5ecb0:8"]]
+ 0056bb0c ["INT_ADD", "register:40f0:8", ["const:56bb0c:8", "const:4:8"]]
+ 0056bb0c ["CALL", null, ["callee:00c5ecb0:8"]]
- 005698dc bytes adc61b94
+ 0056bb0c bytes 69cc1b94
- 005698f8 ["INT_ADD", "register:40f0:8", ["const:5698f8:8", "const:4:8"]]
- 005698f8 ["CALL", null, ["callee:00c5ecb0:8"]]
+ 0056bb28 ["INT_ADD", "register:40f0:8", ["const:56bb28:8", "const:4:8"]]
+ 0056bb28 ["CALL", null, ["callee:00c5ecb0:8"]]
- 005698f8 bytes a6c61b94
+ 0056bb28 bytes 62cc1b94
- 00569930 ["INT_ADD", "register:40f0:8", ["const:569930:8", "const:4:8"]]
- 00569930 ["CALL", null, ["callee:00567ff8:8"]]
+ 0056bb60 ["INT_ADD", "register:40f0:8", ["const:56bb60:8", "const:4:8"]]
+ 0056bb60 ["CALL", null, ["callee:00567ff8:8"]]
- 00569930 bytes 26f1ff97
+ 0056bb60 bytes 26f1ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-609d1fca4d32004de6d22b2ca2261807"></a>

### [`00569978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569978.md) → [`0056bba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056bba8.md) FUN_0056bba8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) [`00569e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569e5c.md) · 呼出先 1件 [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md)
- 新版 呼出元 2件 [`0056af1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056a/0056af1c.md) [`0056c08c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c08c.md) · 呼出先 1件 [`00c5ecb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005699f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569978.md#insn-005699f0)
- 新版 [`0056bc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056bba8.md#insn-0056bc20)

~~~diff
- 005699f0 ["INT_ADD", "register:40f0:8", ["const:5699f0:8", "const:4:8"]]
- 005699f0 ["CALL", null, ["callee:00c5ecb0:8"]]
+ 0056bc20 ["INT_ADD", "register:40f0:8", ["const:56bc20:8", "const:4:8"]]
+ 0056bc20 ["CALL", null, ["callee:00c5ecb0:8"]]
- 005699f0 bytes 68c61b94
+ 0056bc20 bytes 24cc1b94
~~~


<a id="compare-a5569b92cfa8a7b16a467ac7f1ab2c00"></a>

### [`00569a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569a28.md) → [`0056bc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056bc58.md) FUN_0056bc58

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) [`0056bd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bd94.md) · 呼出先 6件 [`00569e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569e5c.md) [`0056a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a380.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b380.md) [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md)
- 新版 呼出元 2件 [`0056af1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056a/0056af1c.md) [`0056dfc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dfc4.md) · 呼出先 6件 [`0056c08c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c08c.md) [`0056c5b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c5b0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5eca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eca0.md) [`00c5ecb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00569a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569a28.md#insn-00569a88) · [`00569b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569a28.md#insn-00569b14) · [`00569b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569a28.md#insn-00569b30)
- 新版 [`0056bcb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056bc58.md#insn-0056bcb8) · [`0056bd44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056bc58.md#insn-0056bd44) · [`0056bd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056bc58.md#insn-0056bd60)

~~~diff
- 00569a88 ["INT_ADD", "register:40f0:8", ["const:569a88:8", "const:4:8"]]
- 00569a88 ["CALL", null, ["callee:00c5eca0:8"]]
+ 0056bcb8 ["INT_ADD", "register:40f0:8", ["const:56bcb8:8", "const:4:8"]]
+ 0056bcb8 ["CALL", null, ["callee:00c5eca0:8"]]
- 00569a88 bytes 3ec61b94
+ 0056bcb8 bytes facb1b94
- 00569b14 ["INT_ADD", "register:40f0:8", ["const:569b14:8", "const:4:8"]]
- 00569b14 ["CALL", null, ["callee:00c5ecb0:8"]]
+ 0056bd44 ["INT_ADD", "register:40f0:8", ["const:56bd44:8", "const:4:8"]]
+ 0056bd44 ["CALL", null, ["callee:00c5ecb0:8"]]
- 00569b14 bytes 1fc61b94
+ 0056bd44 bytes dbcb1b94
- 00569b30 ["INT_ADD", "register:40f0:8", ["const:569b30:8", "const:4:8"]]
- 00569b30 ["CALL", null, ["callee:00c5ecb0:8"]]
+ 0056bd60 ["INT_ADD", "register:40f0:8", ["const:56bd60:8", "const:4:8"]]
+ 0056bd60 ["CALL", null, ["callee:00c5ecb0:8"]]
- 00569b30 bytes 18c61b94
+ 0056bd60 bytes d4cb1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c3e207a42280d83f792950c3da5cd3f7"></a>

### [`0056a2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a2e4.md) → [`0056c514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c514.md) FUN_0056c514

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 2件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3b0.md)
- 新版 呼出元 1件 [`005691a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md) · 呼出先 2件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056a338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a2e4.md#insn-0056a338) · [`0056a35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a2e4.md#insn-0056a35c)
- 新版 [`0056c568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c514.md#insn-0056c568) · [`0056c58c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c514.md#insn-0056c58c)

~~~diff
- 0056a338 ["INT_ADD", "register:40f0:8", ["const:56a338:8", "const:4:8"]]
- 0056a338 ["CALL", null, ["callee:00c5ecd0:8"]]
+ 0056c568 ["INT_ADD", "register:40f0:8", ["const:56c568:8", "const:4:8"]]
+ 0056c568 ["CALL", null, ["callee:00c5ecd0:8"]]
- 0056a338 bytes 1ec41b94
+ 0056c568 bytes dac91b94
- 0056a35c ["INT_ADD", "register:40f0:8", ["const:56a35c:8", "const:4:8"]]
- 0056a35c ["CALL", null, ["callee:00c5cc50:8"]]
+ 0056c58c ["INT_ADD", "register:40f0:8", ["const:56c58c:8", "const:4:8"]]
+ 0056c58c ["CALL", null, ["callee:00c5cc50:8"]]
- 0056a35c bytes f5bb1b94
+ 0056c58c bytes b1c11b94
~~~


<a id="compare-41548cf398fc1f21e33e268d1db93896"></a>

### [`0056a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a380.md) → [`0056c5b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c5b0.md) FUN_0056c5b0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) [`00569a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569a28.md) [`0056d7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d7a8.md) · 呼出先 1件 [`00c5b3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3a0.md)
- 新版 呼出元 3件 [`005691a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md) [`0056bc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056bc58.md) [`0056f9d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f9d8.md) · 呼出先 1件 [`00c5ecc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056a3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a380.md#insn-0056a3c0) · [`0056a3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a380.md#insn-0056a3dc) · [`0056a470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a380.md#insn-0056a470)
- 新版 [`0056c5f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c5b0.md#insn-0056c5f0) · [`0056c60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c5b0.md#insn-0056c60c) · [`0056c6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c5b0.md#insn-0056c6a0)

~~~diff
- 0056a3c0 ["INT_ADD", "register:40f0:8", ["const:56a3c0:8", "const:4:8"]]
- 0056a3c0 ["CALL", null, ["callee:00c5ecc0:8"]]
+ 0056c5f0 ["INT_ADD", "register:40f0:8", ["const:56c5f0:8", "const:4:8"]]
+ 0056c5f0 ["CALL", null, ["callee:00c5ecc0:8"]]
- 0056a3c0 bytes f8c31b94
+ 0056c5f0 bytes b4c91b94
- 0056a3dc ["INT_ADD", "register:40f0:8", ["const:56a3dc:8", "const:4:8"]]
- 0056a3dc ["CALL", null, ["callee:00c5ecc0:8"]]
+ 0056c60c ["INT_ADD", "register:40f0:8", ["const:56c60c:8", "const:4:8"]]
+ 0056c60c ["CALL", null, ["callee:00c5ecc0:8"]]
- 0056a3dc bytes f1c31b94
+ 0056c60c bytes adc91b94
- 0056a470 ["INT_ADD", "register:40f0:8", ["const:56a470:8", "const:4:8"]]
- 0056a470 ["CALL", null, ["callee:00c5ecc0:8"]]
+ 0056c6a0 ["INT_ADD", "register:40f0:8", ["const:56c6a0:8", "const:4:8"]]
+ 0056c6a0 ["CALL", null, ["callee:00c5ecc0:8"]]
- 0056a470 bytes ccc31b94
+ 0056c6a0 bytes 88c91b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5ba68a83cc87c9dc5361af0b630d032"></a>

### [`0056a4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a4e4.md) → [`0056c714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c714.md) FUN_0056c714

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0056bd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bd94.md) · 呼出先 8件 [`005658f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005658f4.md) [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) [`00566c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566c88.md) [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0056dfc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dfc4.md) · 呼出先 8件 [`00567b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567b24.md) [`00567ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567ff8.md) [`00568eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00568/00568eb8.md) [`005691a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056a530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a4e4.md#insn-0056a530) · [`0056a580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a4e4.md#insn-0056a580) · [`0056a5cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a4e4.md#insn-0056a5cc)
- 新版 [`0056c760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c714.md#insn-0056c760) · [`0056c7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c714.md#insn-0056c7b0) · [`0056c7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c714.md#insn-0056c7fc)

~~~diff
- 0056a530 ["INT_ADD", "register:40f0:8", ["const:56a530:8", "const:4:8"]]
- 0056a530 ["CALL", null, ["callee:00c5cce0:8"]]
+ 0056c760 ["INT_ADD", "register:40f0:8", ["const:56c760:8", "const:4:8"]]
+ 0056c760 ["CALL", null, ["callee:00c5cce0:8"]]
- 0056a530 bytes a4bb1b94
+ 0056c760 bytes 60c11b94
- 0056a580 ["INT_ADD", "register:40f0:8", ["const:56a580:8", "const:4:8"]]
- 0056a580 ["CALL", null, ["callee:005691a0:8"]]
+ 0056c7b0 ["INT_ADD", "register:40f0:8", ["const:56c7b0:8", "const:4:8"]]
+ 0056c7b0 ["CALL", null, ["callee:005691a0:8"]]
- 0056a580 bytes 7cf2ff97
+ 0056c7b0 bytes 7cf2ff97
- 0056a5cc ["INT_ADD", "register:40f0:8", ["const:56a5cc:8", "const:4:8"]]
- 0056a5cc ["CALL", null, ["callee:00567b24:8"]]
+ 0056c7fc ["INT_ADD", "register:40f0:8", ["const:56c7fc:8", "const:4:8"]]
+ 0056c7fc ["CALL", null, ["callee:00567b24:8"]]
- 0056a5cc bytes caecff97
+ 0056c7fc bytes caecff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f9b792d16922cfe16245386f947ce051"></a>

### [`0056ac84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ac84.md) → [`0056ceb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056ceb4.md) FUN_0056ceb4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0056bc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bc7c.md) · 呼出先 4件 [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) [`00566c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566c88.md) [`0056a678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a678.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0056deac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056deac.md) · 呼出先 4件 [`00567ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567ff8.md) [`00568eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00568/00568eb8.md) [`0056c8a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c8a8.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056ad28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ac84.md#insn-0056ad28) · [`0056ad5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ac84.md#insn-0056ad5c) · [`0056ad74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ac84.md#insn-0056ad74)
- 新版 [`0056cf58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056ceb4.md#insn-0056cf58) · [`0056cf8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056ceb4.md#insn-0056cf8c) · [`0056cfa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056ceb4.md#insn-0056cfa4)

~~~diff
- 0056ad28 ["INT_ADD", "register:40f0:8", ["const:56ad28:8", "const:4:8"]]
- 0056ad28 ["CALL", null, ["callee:0056c8a8:8"]]
+ 0056cf58 ["INT_ADD", "register:40f0:8", ["const:56cf58:8", "const:4:8"]]
+ 0056cf58 ["CALL", null, ["callee:0056c8a8:8"]]
- 0056ad28 bytes 54feff97
+ 0056cf58 bytes 54feff97
- 0056ad5c ["INT_ADD", "register:40f0:8", ["const:56ad5c:8", "const:4:8"]]
- 0056ad5c ["CALL", null, ["callee:00567ff8:8"]]
+ 0056cf8c ["INT_ADD", "register:40f0:8", ["const:56cf8c:8", "const:4:8"]]
+ 0056cf8c ["CALL", null, ["callee:00567ff8:8"]]
- 0056ad5c bytes 1becff97
+ 0056cf8c bytes 1becff97
- 0056ad74 ["INT_ADD", "register:40f0:8", ["const:56ad74:8", "const:4:8"]]
- 0056ad74 ["CALL", null, ["callee:00568eb8:8"]]
+ 0056cfa4 ["INT_ADD", "register:40f0:8", ["const:56cfa4:8", "const:4:8"]]
+ 0056cfa4 ["CALL", null, ["callee:00568eb8:8"]]
- 0056ad74 bytes c5efff97
+ 0056cfa4 bytes c5efff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36627b3da6adda2c04dcd305b5b63452"></a>

### [`0056ae40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ae40.md) → [`0056d070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d070.md) FUN_0056d070

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005715f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715f4.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00573824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573824.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056ae8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ae40.md#insn-0056ae8c) · [`0056aea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ae40.md#insn-0056aea0) · [`0056aea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ae40.md#insn-0056aea8)
- 新版 [`0056d0bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d070.md#insn-0056d0bc) · [`0056d0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d070.md#insn-0056d0d0) · [`0056d0d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d070.md#insn-0056d0d8)

~~~diff
- 0056ae8c ["INT_ADD", "register:40f0:8", ["const:56ae8c:8", "const:4:8"]]
- 0056ae8c ["CALL", null, ["callee:00c58950:8"]]
+ 0056d0bc ["INT_ADD", "register:40f0:8", ["const:56d0bc:8", "const:4:8"]]
+ 0056d0bc ["CALL", null, ["callee:00c58950:8"]]
- 0056ae8c bytes 65a81b94
+ 0056d0bc bytes 25ae1b94
- 0056aea0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056aea0 ["INT_ADD", "register:40f0:8", ["const:56aea0:8", "const:4:8"]]
- 0056aea0 ["CALLIND", null, ["register:0:8"]]
+ 0056d0d0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056d0d0 ["INT_ADD", "register:40f0:8", ["const:56d0d0:8", "const:4:8"]]
+ 0056d0d0 ["CALLIND", null, ["register:0:8"]]
- 0056aea0 bytes 00013fd6
+ 0056d0d0 bytes 00013fd6
- 0056aea8 ["INT_ADD", "register:40f0:8", ["const:56aea8:8", "const:4:8"]]
- 0056aea8 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0056d0d8 ["INT_ADD", "register:40f0:8", ["const:56d0d8:8", "const:4:8"]]
+ 0056d0d8 ["CALL", null, ["callee:00c5cad0:8"]]
- 0056aea8 bytes c2b81b94
+ 0056d0d8 bytes 7ebe1b94
~~~


<a id="compare-ad67d4d1c220d5749bf76a6fa87971e2"></a>

### [`0056b2dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b2dc.md) → [`0056d50c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d50c.md) FUN_0056d50c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0056aed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056aed8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0056d108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d108.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056b314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b2dc.md#insn-0056b314) · [`0056b328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b2dc.md#insn-0056b328) · [`0056b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b2dc.md#insn-0056b330)
- 新版 [`0056d544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d50c.md#insn-0056d544) · [`0056d558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d50c.md#insn-0056d558) · [`0056d560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d50c.md#insn-0056d560)

~~~diff
- 0056b314 ["INT_ADD", "register:40f0:8", ["const:56b314:8", "const:4:8"]]
- 0056b314 ["CALL", null, ["callee:00c58950:8"]]
+ 0056d544 ["INT_ADD", "register:40f0:8", ["const:56d544:8", "const:4:8"]]
+ 0056d544 ["CALL", null, ["callee:00c58950:8"]]
- 0056b314 bytes 43a71b94
+ 0056d544 bytes 03ad1b94
- 0056b328 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056b328 ["INT_ADD", "register:40f0:8", ["const:56b328:8", "const:4:8"]]
- 0056b328 ["CALLIND", null, ["register:0:8"]]
+ 0056d558 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056d558 ["INT_ADD", "register:40f0:8", ["const:56d558:8", "const:4:8"]]
+ 0056d558 ["CALLIND", null, ["register:0:8"]]
- 0056b328 bytes 00013fd6
+ 0056d558 bytes 00013fd6
- 0056b330 ["INT_ADD", "register:40f0:8", ["const:56b330:8", "const:4:8"]]
- 0056b330 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0056d560 ["INT_ADD", "register:40f0:8", ["const:56d560:8", "const:4:8"]]
+ 0056d560 ["CALL", null, ["callee:00c5cad0:8"]]
- 0056b330 bytes a0b71b94
+ 0056d560 bytes 5cbd1b94
~~~


<a id="compare-424a830c9ff96fb1e30324882753ac7d"></a>

### [`0056b34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b34c.md) → [`0056d57c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d57c.md) FUN_0056d57c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0056aed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056aed8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0056d108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d108.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056b368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b34c.md#insn-0056b368) · [`0056b388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b34c.md#insn-0056b388)
- 新版 [`0056d598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d57c.md#insn-0056d598) · [`0056d5b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d57c.md#insn-0056d5b8)

~~~diff
- 0056b368 ["INT_ADD", "register:40f0:8", ["const:56b368:8", "const:4:8"]]
- 0056b368 ["CALL", null, ["callee:00c58950:8"]]
+ 0056d598 ["INT_ADD", "register:40f0:8", ["const:56d598:8", "const:4:8"]]
+ 0056d598 ["CALL", null, ["callee:00c58950:8"]]
- 0056b368 bytes 2ea71b94
+ 0056d598 bytes eeac1b94
- 0056b388 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056b388 ["INT_ADD", "register:40f0:8", ["const:56b388:8", "const:4:8"]]
- 0056b388 ["CALLIND", null, ["register:0:8"]]
+ 0056d5b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056d5b8 ["INT_ADD", "register:40f0:8", ["const:56d5b8:8", "const:4:8"]]
+ 0056d5b8 ["CALLIND", null, ["register:0:8"]]
- 0056b388 bytes 00013fd6
+ 0056d5b8 bytes 00013fd6
~~~


<a id="compare-53682690ef6d9647f23c97aa2c2255ee"></a>

### [`0056b9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b9f0.md) → [`0056dc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dc20.md) FUN_0056dc20

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b9f0.md#insn-0056ba0c) · [`0056ba2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b9f0.md#insn-0056ba2c)
- 新版 [`0056dc3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dc20.md#insn-0056dc3c) · [`0056dc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dc20.md#insn-0056dc5c)

~~~diff
- 0056ba0c ["INT_ADD", "register:40f0:8", ["const:56ba0c:8", "const:4:8"]]
- 0056ba0c ["CALL", null, ["callee:00c58950:8"]]
+ 0056dc3c ["INT_ADD", "register:40f0:8", ["const:56dc3c:8", "const:4:8"]]
+ 0056dc3c ["CALL", null, ["callee:00c58950:8"]]
- 0056ba0c bytes 85a51b94
+ 0056dc3c bytes 45ab1b94
- 0056ba2c ["COPY", "register:0:8", ["register:4040:8"]]
- 0056ba2c ["INT_ADD", "register:40f0:8", ["const:56ba2c:8", "const:4:8"]]
- 0056ba2c ["CALLIND", null, ["register:0:8"]]
+ 0056dc5c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056dc5c ["INT_ADD", "register:40f0:8", ["const:56dc5c:8", "const:4:8"]]
+ 0056dc5c ["CALLIND", null, ["register:0:8"]]
- 0056ba2c bytes 00013fd6
+ 0056dc5c bytes 00013fd6
~~~


<a id="compare-d744e84f86ff3931ac86eefd1b0c3f3f"></a>

### [`0056ba40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056ba40.md) → [`0056dc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dc70.md) FUN_0056dc70

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005713e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005713e4.md) [`00571524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571524.md) · 呼出先 4件 [`005658f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005658f4.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5b410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b410.md) [`00c5b420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b420.md)
- 新版 呼出元 2件 [`00573614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573614.md) [`00573754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573754.md) · 呼出先 4件 [`00567b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567b24.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5ed30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ed30.md) [`00c5ed40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ed40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056ba6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056ba40.md#insn-0056ba6c) · [`0056ba80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056ba40.md#insn-0056ba80) · [`0056ba90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056ba40.md#insn-0056ba90)
- 新版 [`0056dc9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dc70.md#insn-0056dc9c) · [`0056dcb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dc70.md#insn-0056dcb0) · [`0056dcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dc70.md#insn-0056dcc0)

~~~diff
- 0056ba6c ["COPY", "register:0:8", ["register:4040:8"]]
- 0056ba6c ["INT_ADD", "register:40f0:8", ["const:56ba6c:8", "const:4:8"]]
- 0056ba6c ["CALLIND", null, ["register:0:8"]]
+ 0056dc9c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056dc9c ["INT_ADD", "register:40f0:8", ["const:56dc9c:8", "const:4:8"]]
+ 0056dc9c ["CALLIND", null, ["register:0:8"]]
- 0056ba6c bytes 00013fd6
+ 0056dc9c bytes 00013fd6
- 0056ba80 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056ba80 ["INT_ADD", "register:40f0:8", ["const:56ba80:8", "const:4:8"]]
- 0056ba80 ["CALLIND", null, ["register:0:8"]]
+ 0056dcb0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056dcb0 ["INT_ADD", "register:40f0:8", ["const:56dcb0:8", "const:4:8"]]
+ 0056dcb0 ["CALLIND", null, ["register:0:8"]]
- 0056ba80 bytes 00013fd6
+ 0056dcb0 bytes 00013fd6
- 0056ba90 ["INT_ADD", "register:40f0:8", ["const:56ba90:8", "const:4:8"]]
- 0056ba90 ["CALL", null, ["callee:00c5ed30:8"]]
+ 0056dcc0 ["INT_ADD", "register:40f0:8", ["const:56dcc0:8", "const:4:8"]]
+ 0056dcc0 ["CALL", null, ["callee:00c5ed30:8"]]
- 0056ba90 bytes 60be1b94
+ 0056dcc0 bytes 1cc41b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3726dbef24ff20f833ea3dca3ea4c937"></a>

### [`0056bc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bc7c.md) → [`0056deac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056deac.md) FUN_0056deac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0056b984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b984.md) [`0056bd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bd94.md) [`0056c5ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c5ac.md) · 呼出先 5件 [`00569850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569850.md) [`0056ac84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ac84.md) [`00c54f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54f90.md) [`00c5b410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b410.md) [`00c5b420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b420.md)
- 新版 呼出元 3件 [`0056dbb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dbb4.md) [`0056dfc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dfc4.md) [`0056e7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e7dc.md) · 呼出先 5件 [`0056ba80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056ba80.md) [`0056ceb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056ceb4.md) [`00c588c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c588c0.md) [`00c5ed30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ed30.md) [`00c5ed40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ed40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056bc94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bc7c.md#insn-0056bc94) · [`0056bcc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bc7c.md#insn-0056bcc8) · [`0056bcdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bc7c.md#insn-0056bcdc)
- 新版 [`0056dec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056deac.md#insn-0056dec4) · [`0056def8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056deac.md#insn-0056def8) · [`0056df0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056deac.md#insn-0056df0c)

~~~diff
- 0056bc94 ["INT_ADD", "register:40f0:8", ["const:56bc94:8", "const:4:8"]]
- 0056bc94 ["CALL", null, ["callee:00c5ed30:8"]]
+ 0056dec4 ["INT_ADD", "register:40f0:8", ["const:56dec4:8", "const:4:8"]]
+ 0056dec4 ["CALL", null, ["callee:00c5ed30:8"]]
- 0056bc94 bytes dfbd1b94
+ 0056dec4 bytes 9bc31b94
- 0056bcc8 ["INT_ADD", "register:40f0:8", ["const:56bcc8:8", "const:4:8"]]
- 0056bcc8 ["CALL", null, ["callee:0056ceb4:8"]]
+ 0056def8 ["INT_ADD", "register:40f0:8", ["const:56def8:8", "const:4:8"]]
+ 0056def8 ["CALL", null, ["callee:0056ceb4:8"]]
- 0056bcc8 bytes effbff97
+ 0056def8 bytes effbff97
- 0056bcdc ["INT_ADD", "register:40f0:8", ["const:56bcdc:8", "const:4:8"]]
- 0056bcdc ["CALL", null, ["callee:00c588c0:8"]]
+ 0056df0c ["INT_ADD", "register:40f0:8", ["const:56df0c:8", "const:4:8"]]
+ 0056df0c ["CALL", null, ["callee:00c588c0:8"]]
- 0056bcdc bytes ada41b94
+ 0056df0c bytes 6daa1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2fb7a426e6f6df971c5e3a40e8c30a7"></a>

### [`0056bd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bd94.md) → [`0056dfc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dfc4.md) FUN_0056dfc4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0056cab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cab0.md) · 呼出先 12件 [`005658f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005658f4.md) [`00569a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569a28.md) [`0056a4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a4e4.md) [`0056bc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bc7c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 1件 [`0056ece0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ece0.md) · 呼出先 12件 [`00567b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567b24.md) [`0056bc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056bc58.md) [`0056c714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c714.md) [`0056deac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056deac.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056bdc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bd94.md#insn-0056bdc4) · [`0056bddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bd94.md#insn-0056bddc) · [`0056bdec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bd94.md#insn-0056bdec)
- 新版 [`0056dff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dfc4.md#insn-0056dff4) · [`0056e00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dfc4.md#insn-0056e00c) · [`0056e01c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dfc4.md#insn-0056e01c)

~~~diff
- 0056bdc4 ["INT_ADD", "register:40f0:8", ["const:56bdc4:8", "const:4:8"]]
- 0056bdc4 ["CALL", null, ["callee:00c5ed30:8"]]
+ 0056dff4 ["INT_ADD", "register:40f0:8", ["const:56dff4:8", "const:4:8"]]
+ 0056dff4 ["CALL", null, ["callee:00c5ed30:8"]]
- 0056bdc4 bytes 93bd1b94
+ 0056dff4 bytes 4fc31b94
- 0056bddc ["INT_ADD", "register:40f0:8", ["const:56bddc:8", "const:4:8"]]
- 0056bddc ["CALL", null, ["callee:00567b24:8"]]
+ 0056e00c ["INT_ADD", "register:40f0:8", ["const:56e00c:8", "const:4:8"]]
+ 0056e00c ["CALL", null, ["callee:00567b24:8"]]
- 0056bddc bytes c6e6ff97
+ 0056e00c bytes c6e6ff97
- 0056bdec ["INT_ADD", "register:40f0:8", ["const:56bdec:8", "const:4:8"]]
- 0056bdec ["CALL", null, ["callee:00c5d2b0:8"]]
+ 0056e01c ["INT_ADD", "register:40f0:8", ["const:56e01c:8", "const:4:8"]]
+ 0056e01c ["CALL", null, ["callee:00c5d2b0:8"]]
- 0056bdec bytes e9b61b94
+ 0056e01c bytes a5bc1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e6bf0a2e1eebb7b3f02fc7c8bba9e02"></a>

### [`0056c064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c064.md) → [`0056e294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e294.md) FUN_0056e294

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0056c86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c86c.md) · 呼出先 5件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`0056ea9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ea9c.md) · 呼出先 5件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056c09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c064.md#insn-0056c09c) · [`0056c0b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c064.md#insn-0056c0b4) · [`0056c0c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c064.md#insn-0056c0c8)
- 新版 [`0056e2cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e294.md#insn-0056e2cc) · [`0056e2e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e294.md#insn-0056e2e4) · [`0056e2f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e294.md#insn-0056e2f8)

~~~diff
- 0056c09c ["INT_ADD", "register:40f0:8", ["const:56c09c:8", "const:4:8"]]
- 0056c09c ["CALL", null, ["callee:00c58920:8"]]
+ 0056e2cc ["INT_ADD", "register:40f0:8", ["const:56e2cc:8", "const:4:8"]]
+ 0056e2cc ["CALL", null, ["callee:00c58920:8"]]
- 0056c09c bytes d5a31b94
+ 0056e2cc bytes 95a91b94
- 0056c0b4 ["INT_ADD", "register:40f0:8", ["const:56c0b4:8", "const:4:8"]]
- 0056c0b4 ["CALL", null, ["callee:00c58950:8"]]
+ 0056e2e4 ["INT_ADD", "register:40f0:8", ["const:56e2e4:8", "const:4:8"]]
+ 0056e2e4 ["CALL", null, ["callee:00c58950:8"]]
- 0056c0b4 bytes dba31b94
+ 0056e2e4 bytes 9ba91b94
- 0056c0c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056c0c8 ["INT_ADD", "register:40f0:8", ["const:56c0c8:8", "const:4:8"]]
- 0056c0c8 ["CALLIND", null, ["register:0:8"]]
+ 0056e2f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056e2f8 ["INT_ADD", "register:40f0:8", ["const:56e2f8:8", "const:4:8"]]
+ 0056e2f8 ["CALLIND", null, ["register:0:8"]]
- 0056c0c8 bytes 00013fd6
+ 0056e2f8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-864d6174ea751d6640c90a7bdae7de9c"></a>

### [`0056c370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c370.md) → [`0056e5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e5a0.md) FUN_0056e5a0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056c3a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c370.md#insn-0056c3a4) · [`0056c3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c370.md#insn-0056c3c8) · [`0056c3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c370.md#insn-0056c3ec)
- 新版 [`0056e5d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e5a0.md#insn-0056e5d4) · [`0056e5f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e5a0.md#insn-0056e5f8) · [`0056e61c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e5a0.md#insn-0056e61c)

~~~diff
- 0056c3a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056c3a4 ["INT_ADD", "register:40f0:8", ["const:56c3a4:8", "const:4:8"]]
- 0056c3a4 ["CALLIND", null, ["register:0:8"]]
+ 0056e5d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056e5d4 ["INT_ADD", "register:40f0:8", ["const:56e5d4:8", "const:4:8"]]
+ 0056e5d4 ["CALLIND", null, ["register:0:8"]]
- 0056c3a4 bytes 00013fd6
+ 0056e5d4 bytes 00013fd6
- 0056c3c8 ["INT_ADD", "register:40f0:8", ["const:56c3c8:8", "const:4:8"]]
- 0056c3c8 ["CALL", null, ["callee:00c5d070:8"]]
+ 0056e5f8 ["INT_ADD", "register:40f0:8", ["const:56e5f8:8", "const:4:8"]]
+ 0056e5f8 ["CALL", null, ["callee:00c5d070:8"]]
- 0056c3c8 bytes e2b41b94
+ 0056e5f8 bytes 9eba1b94
- 0056c3ec ["INT_ADD", "register:40f0:8", ["const:56c3ec:8", "const:4:8"]]
- 0056c3ec ["CALL", null, ["callee:00c5cb30:8"]]
+ 0056e61c ["INT_ADD", "register:40f0:8", ["const:56e61c:8", "const:4:8"]]
+ 0056e61c ["CALL", null, ["callee:00c5cb30:8"]]
- 0056c3ec bytes 89b31b94
+ 0056e61c bytes 45b91b94
~~~


<a id="compare-32e391f065f5b97ca5a7c634ca275b6e"></a>

### [`0056c40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c40c.md) → [`0056e63c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e63c.md) FUN_0056e63c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056c450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c40c.md#insn-0056c450) · [`0056c480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c40c.md#insn-0056c480)
- 新版 [`0056e680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e63c.md#insn-0056e680) · [`0056e6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e63c.md#insn-0056e6b0)

~~~diff
- 0056c450 ["COPY", "register:0:8", ["register:4048:8"]]
- 0056c450 ["INT_ADD", "register:40f0:8", ["const:56c450:8", "const:4:8"]]
- 0056c450 ["CALLIND", null, ["register:0:8"]]
+ 0056e680 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0056e680 ["INT_ADD", "register:40f0:8", ["const:56e680:8", "const:4:8"]]
+ 0056e680 ["CALLIND", null, ["register:0:8"]]
- 0056c450 bytes 20013fd6
+ 0056e680 bytes 20013fd6
- 0056c480 ["INT_ADD", "register:40f0:8", ["const:56c480:8", "const:4:8"]]
- 0056c480 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0056e6b0 ["INT_ADD", "register:40f0:8", ["const:56e6b0:8", "const:4:8"]]
+ 0056e6b0 ["CALL", null, ["callee:00c5cb30:8"]]
- 0056c480 bytes 64b31b94
+ 0056e6b0 bytes 20b91b94
~~~


<a id="compare-0a29953ddb540d8d24dcfe63192260ea"></a>

### [`0056c5ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c5ac.md) → [`0056e7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e7dc.md) FUN_0056e7dc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0056c7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c7cc.md) · 呼出先 4件 [`00569850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569850.md) [`0056bc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bc7c.md) [`00c5b410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b410.md) [`00c5b420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b420.md)
- 新版 呼出元 1件 [`0056e9fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e9fc.md) · 呼出先 4件 [`0056ba80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056ba80.md) [`0056deac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056deac.md) [`00c5ed30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ed30.md) [`00c5ed40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ed40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056c5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c5ac.md#insn-0056c5d8) · [`0056c5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c5ac.md#insn-0056c5ec) · [`0056c5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c5ac.md#insn-0056c5fc)
- 新版 [`0056e808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e7dc.md#insn-0056e808) · [`0056e81c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e7dc.md#insn-0056e81c) · [`0056e82c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e7dc.md#insn-0056e82c)

~~~diff
- 0056c5d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056c5d8 ["INT_ADD", "register:40f0:8", ["const:56c5d8:8", "const:4:8"]]
- 0056c5d8 ["CALLIND", null, ["register:0:8"]]
+ 0056e808 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056e808 ["INT_ADD", "register:40f0:8", ["const:56e808:8", "const:4:8"]]
+ 0056e808 ["CALLIND", null, ["register:0:8"]]
- 0056c5d8 bytes 00013fd6
+ 0056e808 bytes 00013fd6
- 0056c5ec ["COPY", "register:0:8", ["register:4040:8"]]
- 0056c5ec ["INT_ADD", "register:40f0:8", ["const:56c5ec:8", "const:4:8"]]
- 0056c5ec ["CALLIND", null, ["register:0:8"]]
+ 0056e81c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056e81c ["INT_ADD", "register:40f0:8", ["const:56e81c:8", "const:4:8"]]
+ 0056e81c ["CALLIND", null, ["register:0:8"]]
- 0056c5ec bytes 00013fd6
+ 0056e81c bytes 00013fd6
- 0056c5fc ["INT_ADD", "register:40f0:8", ["const:56c5fc:8", "const:4:8"]]
- 0056c5fc ["CALL", null, ["callee:00c5ed30:8"]]
+ 0056e82c ["INT_ADD", "register:40f0:8", ["const:56e82c:8", "const:4:8"]]
+ 0056e82c ["CALL", null, ["callee:00c5ed30:8"]]
- 0056c5fc bytes 85bb1b94
+ 0056e82c bytes 41c11b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52486205ae4904131dd24e9f129e35b9"></a>

### [`0056c66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c66c.md) → [`0056e89c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e89c.md) FUN_0056e89c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) [`00c5b410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b410.md) [`00c5b420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b420.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0056af1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056a/0056af1c.md) [`00c5ed30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ed30.md) [`00c5ed40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ed40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056c690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c66c.md#insn-0056c690) · [`0056c6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c66c.md#insn-0056c6ac)
- 新版 [`0056e8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e89c.md#insn-0056e8c0) · [`0056e8dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e89c.md#insn-0056e8dc)

~~~diff
- 0056c690 ["INT_ADD", "register:40f0:8", ["const:56c690:8", "const:4:8"]]
- 0056c690 ["CALL", null, ["callee:00c5ed30:8"]]
+ 0056e8c0 ["INT_ADD", "register:40f0:8", ["const:56e8c0:8", "const:4:8"]]
+ 0056e8c0 ["CALL", null, ["callee:00c5ed30:8"]]
- 0056c690 bytes 60bb1b94
+ 0056e8c0 bytes 1cc11b94
- 0056c6ac ["INT_ADD", "register:40f0:8", ["const:56c6ac:8", "const:4:8"]]
- 0056c6ac ["CALL", null, ["callee:0056af1c:8"]]
+ 0056e8dc ["INT_ADD", "register:40f0:8", ["const:56e8dc:8", "const:4:8"]]
+ 0056e8dc ["CALL", null, ["callee:0056af1c:8"]]
- 0056c6ac bytes 90f1ff97
+ 0056e8dc bytes 90f1ff97
~~~


<a id="compare-2d6460199c812b1b72293bc11ac699c1"></a>

### [`0056c74c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c74c.md) → [`0056e97c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e97c.md) FUN_0056e97c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b430.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ed50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ed50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056c780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c74c.md#insn-0056c780)
- 新版 [`0056e9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e97c.md#insn-0056e9b0)

~~~diff
- 0056c780 ["INT_ADD", "register:40f0:8", ["const:56c780:8", "const:4:8"]]
- 0056c780 ["CALL", null, ["callee:00c5ed50:8"]]
+ 0056e9b0 ["INT_ADD", "register:40f0:8", ["const:56e9b0:8", "const:4:8"]]
+ 0056e9b0 ["CALL", null, ["callee:00c5ed50:8"]]
- 0056c780 bytes 2cbb1b94
+ 0056e9b0 bytes e8c01b94
~~~


<a id="compare-507ad47f25a454331f6f635a0777ef74"></a>

### [`0056c7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c7d8.md) → [`0056ea08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ea08.md) FUN_0056ea08

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056c828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c7d8.md#insn-0056c828) · [`0056c868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c7d8.md#insn-0056c868)
- 新版 [`0056ea58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ea08.md#insn-0056ea58) · [`0056ea98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ea08.md#insn-0056ea98)

~~~diff
- 0056c828 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056c828 ["INT_ADD", "register:40f0:8", ["const:56c828:8", "const:4:8"]]
- 0056c828 ["CALLIND", null, ["register:0:8"]]
+ 0056ea58 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056ea58 ["INT_ADD", "register:40f0:8", ["const:56ea58:8", "const:4:8"]]
+ 0056ea58 ["CALLIND", null, ["register:0:8"]]
- 0056c828 bytes 00013fd6
+ 0056ea58 bytes 00013fd6
- 0056c868 ["INT_ADD", "register:40f0:8", ["const:56c868:8", "const:4:8"]]
- 0056c868 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0056ea98 ["INT_ADD", "register:40f0:8", ["const:56ea98:8", "const:4:8"]]
+ 0056ea98 ["CALL", null, ["callee:00c5cb30:8"]]
- 0056c868 bytes 6ab21b94
+ 0056ea98 bytes 26b81b94
~~~


<a id="compare-95da1ea47533df74602ca75cec79a7c7"></a>

### [`0056ca5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056ca5c.md) → [`0056ec8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ec8c.md) FUN_0056ec8c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056ca78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056ca5c.md#insn-0056ca78) · [`0056ca98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056ca5c.md#insn-0056ca98)
- 新版 [`0056eca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ec8c.md#insn-0056eca8) · [`0056ecc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ec8c.md#insn-0056ecc8)

~~~diff
- 0056ca78 ["INT_ADD", "register:40f0:8", ["const:56ca78:8", "const:4:8"]]
- 0056ca78 ["CALL", null, ["callee:00c58950:8"]]
+ 0056eca8 ["INT_ADD", "register:40f0:8", ["const:56eca8:8", "const:4:8"]]
+ 0056eca8 ["CALL", null, ["callee:00c58950:8"]]
- 0056ca78 bytes 6aa11b94
+ 0056eca8 bytes 2aa71b94
- 0056ca98 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056ca98 ["INT_ADD", "register:40f0:8", ["const:56ca98:8", "const:4:8"]]
- 0056ca98 ["CALLIND", null, ["register:0:8"]]
+ 0056ecc8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056ecc8 ["INT_ADD", "register:40f0:8", ["const:56ecc8:8", "const:4:8"]]
+ 0056ecc8 ["CALLIND", null, ["register:0:8"]]
- 0056ca98 bytes 00013fd6
+ 0056ecc8 bytes 00013fd6
~~~


<a id="compare-e2fda0c568c7f8f32f7c1667447e7e32"></a>

### [`0056cc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cc70.md) → [`0056eea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056eea0.md) FUN_0056eea0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056cc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cc70.md#insn-0056cc8c) · [`0056ccac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cc70.md#insn-0056ccac)
- 新版 [`0056eebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056eea0.md#insn-0056eebc) · [`0056eedc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056eea0.md#insn-0056eedc)

~~~diff
- 0056cc8c ["INT_ADD", "register:40f0:8", ["const:56cc8c:8", "const:4:8"]]
- 0056cc8c ["CALL", null, ["callee:00c58950:8"]]
+ 0056eebc ["INT_ADD", "register:40f0:8", ["const:56eebc:8", "const:4:8"]]
+ 0056eebc ["CALL", null, ["callee:00c58950:8"]]
- 0056cc8c bytes e5a01b94
+ 0056eebc bytes a5a61b94
- 0056ccac ["COPY", "register:0:8", ["register:4040:8"]]
- 0056ccac ["INT_ADD", "register:40f0:8", ["const:56ccac:8", "const:4:8"]]
- 0056ccac ["CALLIND", null, ["register:0:8"]]
+ 0056eedc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056eedc ["INT_ADD", "register:40f0:8", ["const:56eedc:8", "const:4:8"]]
+ 0056eedc ["CALLIND", null, ["register:0:8"]]
- 0056ccac bytes 00013fd6
+ 0056eedc bytes 00013fd6
~~~


<a id="compare-e684dfc7481089cc624bed459ccc5052"></a>

### [`0056ccc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056ccc0.md) → [`0056eef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056eef0.md) FUN_0056eef0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056ccdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056ccc0.md#insn-0056ccdc) · [`0056ccfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056ccc0.md#insn-0056ccfc)
- 新版 [`0056ef0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056eef0.md#insn-0056ef0c) · [`0056ef2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056eef0.md#insn-0056ef2c)

~~~diff
- 0056ccdc ["INT_ADD", "register:40f0:8", ["const:56ccdc:8", "const:4:8"]]
- 0056ccdc ["CALL", null, ["callee:00c58950:8"]]
+ 0056ef0c ["INT_ADD", "register:40f0:8", ["const:56ef0c:8", "const:4:8"]]
+ 0056ef0c ["CALL", null, ["callee:00c58950:8"]]
- 0056ccdc bytes d1a01b94
+ 0056ef0c bytes 91a61b94
- 0056ccfc ["COPY", "register:0:8", ["register:4040:8"]]
- 0056ccfc ["INT_ADD", "register:40f0:8", ["const:56ccfc:8", "const:4:8"]]
- 0056ccfc ["CALLIND", null, ["register:0:8"]]
+ 0056ef2c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056ef2c ["INT_ADD", "register:40f0:8", ["const:56ef2c:8", "const:4:8"]]
+ 0056ef2c ["CALLIND", null, ["register:0:8"]]
- 0056ccfc bytes 00013fd6
+ 0056ef2c bytes 00013fd6
~~~


<a id="compare-eed9a9c93233f2919177861715840ab9"></a>

### [`0056cd10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cd10.md) → [`0056ef40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ef40.md) FUN_0056ef40

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550cf4.md) · 呼出先 5件 [`00550f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f14.md) [`0056cab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cab0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00552f24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f24.md) · 呼出先 5件 [`00553144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553144.md) [`0056ece0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ece0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056cd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cd10.md#insn-0056cd40) · [`0056cd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cd10.md#insn-0056cd50) · [`0056cd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cd10.md#insn-0056cd64)
- 新版 [`0056ef70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ef40.md#insn-0056ef70) · [`0056ef80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ef40.md#insn-0056ef80) · [`0056ef94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ef40.md#insn-0056ef94)

~~~diff
- 0056cd40 ["INT_ADD", "register:40f0:8", ["const:56cd40:8", "const:4:8"]]
- 0056cd40 ["CALL", null, ["callee:00553144:8"]]
+ 0056ef70 ["INT_ADD", "register:40f0:8", ["const:56ef70:8", "const:4:8"]]
+ 0056ef70 ["CALL", null, ["callee:00553144:8"]]
- 0056cd40 bytes 7590ff97
+ 0056ef70 bytes 7590ff97
- 0056cd50 ["INT_ADD", "register:40f0:8", ["const:56cd50:8", "const:4:8"]]
- 0056cd50 ["CALL", null, ["callee:0056ece0:8"]]
+ 0056ef80 ["INT_ADD", "register:40f0:8", ["const:56ef80:8", "const:4:8"]]
+ 0056ef80 ["CALL", null, ["callee:0056ece0:8"]]
- 0056cd50 bytes 58ffff97
+ 0056ef80 bytes 58ffff97
- 0056cd64 ["INT_ADD", "register:40f0:8", ["const:56cd64:8", "const:4:8"]]
- 0056cd64 ["CALL", null, ["callee:00c58950:8"]]
+ 0056ef94 ["INT_ADD", "register:40f0:8", ["const:56ef94:8", "const:4:8"]]
+ 0056ef94 ["CALL", null, ["callee:00c58950:8"]]
- 0056cd64 bytes afa01b94
+ 0056ef94 bytes 6fa61b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2aceb5df61802624b239803e3dea5d08"></a>

### [`0056d1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md) → [`0056f3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f3ec.md) FUN_0056f3ec

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) [`0056cdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cdd0.md) [`0056d1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md) · 呼出先 2件 [`0056d1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md) [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md)
- 新版 呼出元 4件 [`00567ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567ff8.md) [`005691a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md) [`0056f000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f000.md) [`0056f3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f3ec.md) · 呼出先 2件 [`0056f3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f3ec.md) [`0056f60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f60c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056d200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md#insn-0056d200) · [`0056d25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md#insn-0056d25c) · [`0056d2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md#insn-0056d2d0)
- 新版 [`0056f430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f3ec.md#insn-0056f430) · [`0056f48c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f3ec.md#insn-0056f48c) · [`0056f500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f3ec.md#insn-0056f500)

~~~diff
- 0056d200 ["INT_ADD", "register:40f0:8", ["const:56d200:8", "const:4:8"]]
- 0056d200 ["CALL", null, ["callee:0056f60c:8"]]
+ 0056f430 ["INT_ADD", "register:40f0:8", ["const:56f430:8", "const:4:8"]]
+ 0056f430 ["CALL", null, ["callee:0056f60c:8"]]
- 0056d200 bytes 77000094
+ 0056f430 bytes 77000094
- 0056d25c ["INT_ADD", "register:40f0:8", ["const:56d25c:8", "const:4:8"]]
- 0056d25c ["CALL", null, ["callee:0056f60c:8"]]
+ 0056f48c ["INT_ADD", "register:40f0:8", ["const:56f48c:8", "const:4:8"]]
+ 0056f48c ["CALL", null, ["callee:0056f60c:8"]]
- 0056d25c bytes 60000094
+ 0056f48c bytes 60000094
- 0056d2d0 ["INT_ADD", "register:40f0:8", ["const:56d2d0:8", "const:4:8"]]
- 0056d2d0 ["CALL", null, ["local:b0:8"]]
+ 0056f500 ["INT_ADD", "register:40f0:8", ["const:56f500:8", "const:4:8"]]
+ 0056f500 ["CALL", null, ["local:b0:8"]]
- 0056d2d0 bytes bbffff97
+ 0056f500 bytes bbffff97
~~~


<a id="compare-fc4d951dc6c01ec3107f3b34e0003632"></a>

### [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md) → [`0056f60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f60c.md) FUN_0056f60c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 10件 [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) [`0056cdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cdd0.md) [`0056d1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md) · 呼出先 2件 [`0056d650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md) [`00c5b3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3a0.md)
- 新版 呼出元 10件 [`00567ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567ff8.md) [`005691a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md) [`0056af1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056a/0056af1c.md) [`0056f000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f000.md) [`0056f3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f3ec.md) · 呼出先 2件 [`0056f880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f880.md) [`00c5ecc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056d440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md#insn-0056d440) · [`0056d4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md#insn-0056d4e0)
- 新版 [`0056f670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f60c.md#insn-0056f670) · [`0056f710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f60c.md#insn-0056f710)

~~~diff
- 0056d440 ["INT_ADD", "register:40f0:8", ["const:56d440:8", "const:4:8"]]
- 0056d440 ["CALL", null, ["callee:00c5ecc0:8"]]
+ 0056f670 ["INT_ADD", "register:40f0:8", ["const:56f670:8", "const:4:8"]]
+ 0056f670 ["CALL", null, ["callee:00c5ecc0:8"]]
- 0056d440 bytes d8b71b94
+ 0056f670 bytes 94bd1b94
- 0056d4e0 ["INT_ADD", "register:40f0:8", ["const:56d4e0:8", "const:4:8"]]
- 0056d4e0 ["CALL", null, ["callee:0056f880:8"]]
+ 0056f710 ["INT_ADD", "register:40f0:8", ["const:56f710:8", "const:4:8"]]
+ 0056f710 ["CALL", null, ["callee:0056f880:8"]]
- 0056d4e0 bytes 5c000094
+ 0056f710 bytes 5c000094
~~~


<a id="compare-94b51b490c00ff9533c7e1cdf1f9301a"></a>

### [`0056d51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d51c.md) → [`0056f74c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f74c.md) FUN_0056f74c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 1件 [`0056d650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md)
- 新版 呼出元 1件 [`005691a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md) · 呼出先 1件 [`0056f880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f880.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056d5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d51c.md#insn-0056d5a4)
- 新版 [`0056f7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f74c.md#insn-0056f7d4)

~~~diff
- 0056d5a4 ["INT_ADD", "register:40f0:8", ["const:56d5a4:8", "const:4:8"]]
- 0056d5a4 ["CALL", null, ["callee:0056f880:8"]]
+ 0056f7d4 ["INT_ADD", "register:40f0:8", ["const:56f7d4:8", "const:4:8"]]
+ 0056f7d4 ["CALL", null, ["callee:0056f880:8"]]
- 0056d5a4 bytes 2b000094
+ 0056f7d4 bytes 2b000094
~~~


<a id="compare-8b9e0f5d902b7fcff24faa5fd611259c"></a>

### [`0056d5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d5e0.md) → [`0056f810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f810.md) FUN_0056f810

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) [`005696a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/005696a4.md) · 呼出先 1件 [`00c5b3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3a0.md)
- 新版 呼出元 2件 [`005691a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md) [`0056b8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056b8d4.md) · 呼出先 1件 [`00c5ecc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056d618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d5e0.md#insn-0056d618)
- 新版 [`0056f848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f810.md#insn-0056f848)

~~~diff
- 0056d618 ["INT_ADD", "register:40f0:8", ["const:56d618:8", "const:4:8"]]
- 0056d618 ["CALL", null, ["callee:00c5ecc0:8"]]
+ 0056f848 ["INT_ADD", "register:40f0:8", ["const:56f848:8", "const:4:8"]]
+ 0056f848 ["CALL", null, ["callee:00c5ecc0:8"]]
- 0056d618 bytes 62b71b94
+ 0056f848 bytes 1ebd1b94
~~~


<a id="compare-9a22de982949f1c0f37ecf8c994bb7dc"></a>

### [`0056d650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md) → [`0056f880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f880.md) FUN_0056f880

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) [`005696a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/005696a4.md) [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md) [`0056d51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d51c.md) · 呼出先 2件 [`0056d7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d7a8.md) [`00c5b3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3a0.md)
- 新版 呼出元 6件 [`005691a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md) [`0056af1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056a/0056af1c.md) [`0056b8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056b8d4.md) [`0056f60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f60c.md) [`0056f74c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f74c.md) · 呼出先 2件 [`0056f9d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f9d8.md) [`00c5ecc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056d690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md#insn-0056d690) · [`0056d6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md#insn-0056d6d8) · [`0056d720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md#insn-0056d720)
- 新版 [`0056f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f880.md#insn-0056f8c0) · [`0056f908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f880.md#insn-0056f908) · [`0056f950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f880.md#insn-0056f950)

~~~diff
- 0056d690 ["INT_ADD", "register:40f0:8", ["const:56d690:8", "const:4:8"]]
- 0056d690 ["CALL", null, ["callee:00c5ecc0:8"]]
+ 0056f8c0 ["INT_ADD", "register:40f0:8", ["const:56f8c0:8", "const:4:8"]]
+ 0056f8c0 ["CALL", null, ["callee:00c5ecc0:8"]]
- 0056d690 bytes 44b71b94
+ 0056f8c0 bytes 00bd1b94
- 0056d6d8 ["INT_ADD", "register:40f0:8", ["const:56d6d8:8", "const:4:8"]]
- 0056d6d8 ["CALL", null, ["callee:00c5ecc0:8"]]
+ 0056f908 ["INT_ADD", "register:40f0:8", ["const:56f908:8", "const:4:8"]]
+ 0056f908 ["CALL", null, ["callee:00c5ecc0:8"]]
- 0056d6d8 bytes 32b71b94
+ 0056f908 bytes eebc1b94
- 0056d720 ["INT_ADD", "register:40f0:8", ["const:56d720:8", "const:4:8"]]
- 0056d720 ["CALL", null, ["callee:00c5ecc0:8"]]
+ 0056f950 ["INT_ADD", "register:40f0:8", ["const:56f950:8", "const:4:8"]]
+ 0056f950 ["CALL", null, ["callee:00c5ecc0:8"]]
- 0056d720 bytes 20b71b94
+ 0056f950 bytes dcbc1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


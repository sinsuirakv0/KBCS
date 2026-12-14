# v16.0.4 → v16.1.0 · 要調査の変更候補 (26)

[一覧の目次](README.md)

<a id="compare-d984a13e0d073014e422215152722a40"></a>

### [`00bfa430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa430.md) → [`00bfdd6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfdd6c.md) FUN_00bfdd6c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f220.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa430.md#insn-00bfa444)
- 新版 [`00bfdd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfdd6c.md#insn-00bfdd80)

~~~diff
- 00bfa444 ["INT_ADD", "register:40f0:8", ["const:bfa444:8", "const:4:8"]]
- 00bfa444 ["CALL", null, ["callee:00c62b40:8"]]
+ 00bfdd80 ["INT_ADD", "register:40f0:8", ["const:bfdd80:8", "const:4:8"]]
+ 00bfdd80 ["CALL", null, ["callee:00c62b40:8"]]
- 00bfa444 bytes 77930194
+ 00bfdd80 bytes 70930194
~~~


<a id="compare-dfb0d975b5c82729eac5ddfebcd1bf71"></a>

### [`00bfa498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa498.md) → [`00bfddd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfddd4.md) _ZNKSt6__ndk114error_category10equivalentEiRKNS_15error_conditionE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa498.md#insn-00bfa4b4)
- 新版 [`00bfddf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfddd4.md#insn-00bfddf0)

~~~diff
- 00bfa4b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfa4b4 ["INT_ADD", "register:40f0:8", ["const:bfa4b4:8", "const:4:8"]]
- 00bfa4b4 ["CALLIND", null, ["register:0:8"]]
+ 00bfddf0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bfddf0 ["INT_ADD", "register:40f0:8", ["const:bfddf0:8", "const:4:8"]]
+ 00bfddf0 ["CALLIND", null, ["register:0:8"]]
- 00bfa4b4 bytes 00013fd6
+ 00bfddf0 bytes 00013fd6
~~~


<a id="compare-71b9df55a620edcefb98335843e7e748"></a>

### [`00bfa4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa4f8.md) → [`00bfde34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfde34.md) _ZNSt6__ndk118condition_variableD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md) · 呼出先 1件 [`00c5e950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e950.md)
- 新版 呼出元 1件 [`00c5cd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd20.md) · 呼出先 1件 [`00c62270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa4f8.md#insn-00bfa504)
- 新版 [`00bfde40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfde34.md#insn-00bfde40)

~~~diff
- 00bfa504 ["INT_ADD", "register:40f0:8", ["const:bfa504:8", "const:4:8"]]
- 00bfa504 ["CALL", null, ["callee:00c62270:8"]]
+ 00bfde40 ["INT_ADD", "register:40f0:8", ["const:bfde40:8", "const:4:8"]]
+ 00bfde40 ["CALL", null, ["callee:00c62270:8"]]
- 00bfa504 bytes 13910194
+ 00bfde40 bytes 0c910194
~~~


<a id="compare-acc183b0644b4787f466b443daadcbf7"></a>

### [`00bfa518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa518.md) → [`00bfde54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfde54.md) _ZNSt6__ndk118condition_variable10notify_oneEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a440.md) · 呼出先 1件 [`00c5e960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e960.md)
- 新版 呼出元 1件 [`00c5dd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dd60.md) · 呼出先 1件 [`00c62280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62280.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa518.md#insn-00bfa524)
- 新版 [`00bfde60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfde54.md#insn-00bfde60)

~~~diff
- 00bfa524 ["INT_ADD", "register:40f0:8", ["const:bfa524:8", "const:4:8"]]
- 00bfa524 ["CALL", null, ["callee:00c62280:8"]]
+ 00bfde60 ["INT_ADD", "register:40f0:8", ["const:bfde60:8", "const:4:8"]]
+ 00bfde60 ["CALL", null, ["callee:00c62280:8"]]
- 00bfa524 bytes 0f910194
+ 00bfde60 bytes 08910194
~~~


<a id="compare-75054a1c4403ce45383656f9b0172ee7"></a>

### [`00bfa538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa538.md) → [`00bfde74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfde74.md) _ZNSt6__ndk118condition_variable10notify_allEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md) · 呼出先 1件 [`00c5f4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f4f0.md)
- 新版 呼出元 1件 [`00c5cfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cfd0.md) · 呼出先 1件 [`00c62e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62e10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa538.md#insn-00bfa544)
- 新版 [`00bfde80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfde74.md#insn-00bfde80)

~~~diff
- 00bfa544 ["INT_ADD", "register:40f0:8", ["const:bfa544:8", "const:4:8"]]
- 00bfa544 ["CALL", null, ["callee:00c62e10:8"]]
+ 00bfde80 ["INT_ADD", "register:40f0:8", ["const:bfde80:8", "const:4:8"]]
+ 00bfde80 ["CALL", null, ["callee:00c62e10:8"]]
- 00bfa544 bytes eb930194
+ 00bfde80 bytes e4930194
~~~


<a id="compare-7b6cf5950c2445df403098f59d6767ba"></a>

### [`00bfa644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa644.md) → [`00bfdf80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfdf80.md) _ZNSt6__ndk125notify_all_at_thread_exitERNS_18condition_variableENS_11unique_lockINS_5mutexEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59430.md) [`00c59460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59460.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5f520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f520.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cd50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd50.md) [`00c5cd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd80.md) [`00c5cd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd90.md) [`00c62e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62e40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa644.md#insn-00bfa660) · [`00bfa66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa644.md#insn-00bfa66c) · [`00bfa678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa644.md#insn-00bfa678)
- 新版 [`00bfdf9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfdf80.md#insn-00bfdf9c) · [`00bfdfa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfdf80.md#insn-00bfdfa8) · [`00bfdfb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfdf80.md#insn-00bfdfb4)

~~~diff
- 00bfa660 ["INT_ADD", "register:40f0:8", ["const:bfa660:8", "const:4:8"]]
- 00bfa660 ["CALL", null, ["callee:00c5cd80:8"]]
+ 00bfdf9c ["INT_ADD", "register:40f0:8", ["const:bfdf9c:8", "const:4:8"]]
+ 00bfdf9c ["CALL", null, ["callee:00c5cd80:8"]]
- 00bfa660 bytes 807b0194
+ 00bfdf9c bytes 797b0194
- 00bfa66c ["INT_ADD", "register:40f0:8", ["const:bfa66c:8", "const:4:8"]]
- 00bfa66c ["CALL", null, ["callee:00c62e40:8"]]
+ 00bfdfa8 ["INT_ADD", "register:40f0:8", ["const:bfdfa8:8", "const:4:8"]]
+ 00bfdfa8 ["CALL", null, ["callee:00c62e40:8"]]
- 00bfa66c bytes ad930194
+ 00bfdfa8 bytes a6930194
- 00bfa678 ["INT_ADD", "register:40f0:8", ["const:bfa678:8", "const:4:8"]]
- 00bfa678 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bfdfb4 ["INT_ADD", "register:40f0:8", ["const:bfdfb4:8", "const:4:8"]]
+ 00bfdfb4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bfa678 bytes d27a0194
+ 00bfdfb4 bytes cb7a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d98cd49b5e541086c886fc841958d3a4"></a>

### [`00bfa954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa954.md) → [`00bfe290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe290.md) _ZNSt6__ndk112future_errorD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c596a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cfc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cfc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa954.md#insn-00bfa968)
- 新版 [`00bfe2a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe290.md#insn-00bfe2a4)

~~~diff
- 00bfa968 ["INT_ADD", "register:40f0:8", ["const:bfa968:8", "const:4:8"]]
- 00bfa968 ["CALL", null, ["callee:00c5cfc0:8"]]
+ 00bfe2a4 ["INT_ADD", "register:40f0:8", ["const:bfe2a4:8", "const:4:8"]]
+ 00bfe2a4 ["CALL", null, ["callee:00c5cfc0:8"]]
- 00bfa968 bytes 4e7b0194
+ 00bfe2a4 bytes 477b0194
~~~


<a id="compare-0c390563d383ca7e07f77c65292941ef"></a>

### [`00bfa990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa990.md) → [`00bfe2cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe2cc.md) _ZNSt6__ndk117__assoc_sub_state9set_valueEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59880.md) · 呼出先 5件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md)
- 新版 呼出元 1件 [`00c5d1a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d1a0.md) · 呼出先 5件 [`0045cc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md) [`00c5cfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cfd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa990.md#insn-00bfa9ac) · [`00bfa9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa990.md#insn-00bfa9c4) · [`00bfa9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa990.md#insn-00bfa9e0)
- 新版 [`00bfe2e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe2cc.md#insn-00bfe2e8) · [`00bfe300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe2cc.md#insn-00bfe300) · [`00bfe31c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe2cc.md#insn-00bfe31c)

~~~diff
- 00bfa9ac ["INT_ADD", "register:40f0:8", ["const:bfa9ac:8", "const:4:8"]]
- 00bfa9ac ["CALL", null, ["callee:00c5cd30:8"]]
+ 00bfe2e8 ["INT_ADD", "register:40f0:8", ["const:bfe2e8:8", "const:4:8"]]
+ 00bfe2e8 ["CALL", null, ["callee:00c5cd30:8"]]
- 00bfa9ac bytes 997a0194
+ 00bfe2e8 bytes 927a0194
- 00bfa9c4 ["INT_ADD", "register:40f0:8", ["const:bfa9c4:8", "const:4:8"]]
- 00bfa9c4 ["CALL", null, ["callee:00c5cf40:8"]]
+ 00bfe300 ["INT_ADD", "register:40f0:8", ["const:bfe300:8", "const:4:8"]]
+ 00bfe300 ["CALL", null, ["callee:00c5cf40:8"]]
- 00bfa9c4 bytes 177b0194
+ 00bfe300 bytes 107b0194
- 00bfa9e0 ["INT_ADD", "register:40f0:8", ["const:bfa9e0:8", "const:4:8"]]
- 00bfa9e0 ["CALL", null, ["callee:00c5cfd0:8"]]
+ 00bfe31c ["INT_ADD", "register:40f0:8", ["const:bfe31c:8", "const:4:8"]]
+ 00bfe31c ["CALL", null, ["callee:00c5cfd0:8"]]
- 00bfa9e0 bytes 347b0194
+ 00bfe31c bytes 2d7b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66c409c7a6ff398b92a8823997c288bf"></a>

### [`00bfaa1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaa1c.md) → [`00bfe358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe358.md) _ZNSt6__ndk117__assoc_sub_state24set_value_at_thread_exitEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f550.md) · 呼出先 7件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59460.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)
- 新版 呼出元 1件 [`00c62e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62e70.md) · 呼出先 7件 [`0045cc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5cd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd80.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfaa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaa1c.md#insn-00bfaa38) · [`00bfaa50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaa1c.md#insn-00bfaa50) · [`00bfaa64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaa1c.md#insn-00bfaa64)
- 新版 [`00bfe374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe358.md#insn-00bfe374) · [`00bfe38c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe358.md#insn-00bfe38c) · [`00bfe3a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe358.md#insn-00bfe3a0)

~~~diff
- 00bfaa38 ["INT_ADD", "register:40f0:8", ["const:bfaa38:8", "const:4:8"]]
- 00bfaa38 ["CALL", null, ["callee:00c5cd30:8"]]
+ 00bfe374 ["INT_ADD", "register:40f0:8", ["const:bfe374:8", "const:4:8"]]
+ 00bfe374 ["CALL", null, ["callee:00c5cd30:8"]]
- 00bfaa38 bytes 767a0194
+ 00bfe374 bytes 6f7a0194
- 00bfaa50 ["INT_ADD", "register:40f0:8", ["const:bfaa50:8", "const:4:8"]]
- 00bfaa50 ["CALL", null, ["callee:00c5cf40:8"]]
+ 00bfe38c ["INT_ADD", "register:40f0:8", ["const:bfe38c:8", "const:4:8"]]
+ 00bfe38c ["CALL", null, ["callee:00c5cf40:8"]]
- 00bfaa50 bytes f47a0194
+ 00bfe38c bytes ed7a0194
- 00bfaa64 ["INT_ADD", "register:40f0:8", ["const:bfaa64:8", "const:4:8"]]
- 00bfaa64 ["CALL", null, ["callee:00c5cd80:8"]]
+ 00bfe3a0 ["INT_ADD", "register:40f0:8", ["const:bfe3a0:8", "const:4:8"]]
+ 00bfe3a0 ["CALL", null, ["callee:00c5cd80:8"]]
- 00bfaa64 bytes 7f7a0194
+ 00bfe3a0 bytes 787a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb436429713664320ea66896e57c6859"></a>

### [`00bfaab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaab0.md) → [`00bfe3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe3ec.md) _ZNSt6__ndk117__assoc_sub_state13set_exceptionESt13exception_ptr

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59690.md) · 呼出先 6件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md)
- 新版 呼出元 1件 [`00c5cfb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cfb0.md) · 呼出先 6件 [`0045cc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md) [`00c5cfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cfd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfaad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaab0.md#insn-00bfaad4) · [`00bfaaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaab0.md#insn-00bfaaf0) · [`00bfab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaab0.md#insn-00bfab00)
- 新版 [`00bfe410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe3ec.md#insn-00bfe410) · [`00bfe42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe3ec.md#insn-00bfe42c) · [`00bfe43c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe3ec.md#insn-00bfe43c)

~~~diff
- 00bfaad4 ["INT_ADD", "register:40f0:8", ["const:bfaad4:8", "const:4:8"]]
- 00bfaad4 ["CALL", null, ["callee:00c5cd30:8"]]
+ 00bfe410 ["INT_ADD", "register:40f0:8", ["const:bfe410:8", "const:4:8"]]
+ 00bfe410 ["CALL", null, ["callee:00c5cd30:8"]]
- 00bfaad4 bytes 4f7a0194
+ 00bfe410 bytes 487a0194
- 00bfaaf0 ["INT_ADD", "register:40f0:8", ["const:bfaaf0:8", "const:4:8"]]
- 00bfaaf0 ["CALL", null, ["callee:00c5cf40:8"]]
+ 00bfe42c ["INT_ADD", "register:40f0:8", ["const:bfe42c:8", "const:4:8"]]
+ 00bfe42c ["CALL", null, ["callee:00c5cf40:8"]]
- 00bfaaf0 bytes cc7a0194
+ 00bfe42c bytes c57a0194
- 00bfab00 ["INT_ADD", "register:40f0:8", ["const:bfab00:8", "const:4:8"]]
- 00bfab00 ["CALL", null, ["callee:00c62b80:8"]]
+ 00bfe43c ["INT_ADD", "register:40f0:8", ["const:bfe43c:8", "const:4:8"]]
+ 00bfe43c ["CALL", null, ["callee:00c62b80:8"]]
- 00bfab00 bytes d8910194
+ 00bfe43c bytes d1910194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-87ef3434db4de7892cd74abe98596f94"></a>

### [`00bfab54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfab54.md) → [`00bfe490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe490.md) _ZNSt6__ndk117__assoc_sub_state28set_exception_at_thread_exitESt13exception_ptr

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f570.md) · 呼出先 8件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59460.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)
- 新版 呼出元 1件 [`00c62e90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62e90.md) · 呼出先 8件 [`0045cc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5cd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd80.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfab78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfab54.md#insn-00bfab78) · [`00bfab94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfab54.md#insn-00bfab94) · [`00bfaba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfab54.md#insn-00bfaba4)
- 新版 [`00bfe4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe490.md#insn-00bfe4b4) · [`00bfe4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe490.md#insn-00bfe4d0) · [`00bfe4e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe490.md#insn-00bfe4e0)

~~~diff
- 00bfab78 ["INT_ADD", "register:40f0:8", ["const:bfab78:8", "const:4:8"]]
- 00bfab78 ["CALL", null, ["callee:00c5cd30:8"]]
+ 00bfe4b4 ["INT_ADD", "register:40f0:8", ["const:bfe4b4:8", "const:4:8"]]
+ 00bfe4b4 ["CALL", null, ["callee:00c5cd30:8"]]
- 00bfab78 bytes 267a0194
+ 00bfe4b4 bytes 1f7a0194
- 00bfab94 ["INT_ADD", "register:40f0:8", ["const:bfab94:8", "const:4:8"]]
- 00bfab94 ["CALL", null, ["callee:00c5cf40:8"]]
+ 00bfe4d0 ["INT_ADD", "register:40f0:8", ["const:bfe4d0:8", "const:4:8"]]
+ 00bfe4d0 ["CALL", null, ["callee:00c5cf40:8"]]
- 00bfab94 bytes a37a0194
+ 00bfe4d0 bytes 9c7a0194
- 00bfaba4 ["INT_ADD", "register:40f0:8", ["const:bfaba4:8", "const:4:8"]]
- 00bfaba4 ["CALL", null, ["callee:00c62b80:8"]]
+ 00bfe4e0 ["INT_ADD", "register:40f0:8", ["const:bfe4e0:8", "const:4:8"]]
+ 00bfe4e0 ["CALL", null, ["callee:00c62b80:8"]]
- 00bfaba4 bytes af910194
+ 00bfe4e0 bytes a8910194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-28674d2e4d557a7e0733c501ebbafe87"></a>

### [`00bfabf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfabf8.md) → [`00bfe534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe534.md) _ZNSt6__ndk117__assoc_sub_state12__make_readyEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f580.md) · 呼出先 3件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md)
- 新版 呼出元 1件 [`00c62ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ea0.md) · 呼出先 3件 [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5cfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cfd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfac10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfabf8.md#insn-00bfac10) · [`00bfac24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfabf8.md#insn-00bfac24)
- 新版 [`00bfe54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe534.md#insn-00bfe54c) · [`00bfe560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe534.md#insn-00bfe560)

~~~diff
- 00bfac10 ["INT_ADD", "register:40f0:8", ["const:bfac10:8", "const:4:8"]]
- 00bfac10 ["CALL", null, ["callee:00c5cd30:8"]]
+ 00bfe54c ["INT_ADD", "register:40f0:8", ["const:bfe54c:8", "const:4:8"]]
+ 00bfe54c ["CALL", null, ["callee:00c5cd30:8"]]
- 00bfac10 bytes 007a0194
+ 00bfe54c bytes f9790194
- 00bfac24 ["INT_ADD", "register:40f0:8", ["const:bfac24:8", "const:4:8"]]
- 00bfac24 ["CALL", null, ["callee:00c5cfd0:8"]]
+ 00bfe560 ["INT_ADD", "register:40f0:8", ["const:bfe560:8", "const:4:8"]]
+ 00bfe560 ["CALL", null, ["callee:00c5cfd0:8"]]
- 00bfac24 bytes a37a0194
+ 00bfe560 bytes 9c7a0194
~~~


<a id="compare-b66f0a088bb46362d6f2e6c05593230b"></a>

### [`00bfac3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfac3c.md) → [`00bfe578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe578.md) _ZNSt6__ndk117__assoc_sub_state4copyEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f590.md) · 呼出先 7件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c597b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597b0.md)
- 新版 呼出元 1件 [`00c62eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62eb0.md) · 呼出先 7件 [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md) [`00c5d0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfac68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfac3c.md#insn-00bfac68) · [`00bfac80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfac3c.md#insn-00bfac80) · [`00bfac9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfac3c.md#insn-00bfac9c)
- 新版 [`00bfe5a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe578.md#insn-00bfe5a4) · [`00bfe5bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe578.md#insn-00bfe5bc) · [`00bfe5d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe578.md#insn-00bfe5d8)

~~~diff
- 00bfac68 ["INT_ADD", "register:40f0:8", ["const:bfac68:8", "const:4:8"]]
- 00bfac68 ["CALL", null, ["callee:00c5cd30:8"]]
+ 00bfe5a4 ["INT_ADD", "register:40f0:8", ["const:bfe5a4:8", "const:4:8"]]
+ 00bfe5a4 ["CALL", null, ["callee:00c5cd30:8"]]
- 00bfac68 bytes ea790194
+ 00bfe5a4 bytes e3790194
- 00bfac80 ["INT_ADD", "register:40f0:8", ["const:bfac80:8", "const:4:8"]]
- 00bfac80 ["CALL", null, ["callee:00c5d0d0:8"]]
+ 00bfe5bc ["INT_ADD", "register:40f0:8", ["const:bfe5bc:8", "const:4:8"]]
+ 00bfe5bc ["CALL", null, ["callee:00c5d0d0:8"]]
- 00bfac80 bytes cc7a0194
+ 00bfe5bc bytes c57a0194
- 00bfac9c ["INT_ADD", "register:40f0:8", ["const:bfac9c:8", "const:4:8"]]
- 00bfac9c ["CALL", null, ["callee:00c5cd40:8"]]
+ 00bfe5d8 ["INT_ADD", "register:40f0:8", ["const:bfe5d8:8", "const:4:8"]]
+ 00bfe5d8 ["CALL", null, ["callee:00c5cd40:8"]]
- 00bfac9c bytes e1790194
+ 00bfe5d8 bytes da790194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-200ca1d0355bbbc26a37ab75999ad8de"></a>

### [`00bfadb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfadb4.md) → [`00bfe6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe6f0.md) _ZNSt6__ndk117__assoc_sub_state4waitEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59860.md) · 呼出先 3件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c597b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597b0.md)
- 新版 呼出元 1件 [`00c5d180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d180.md) · 呼出先 3件 [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5d0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfade0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfadb4.md#insn-00bfade0) · [`00bfadf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfadb4.md#insn-00bfadf8) · [`00bfae10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfadb4.md#insn-00bfae10)
- 新版 [`00bfe71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe6f0.md#insn-00bfe71c) · [`00bfe734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe6f0.md#insn-00bfe734) · [`00bfe74c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe6f0.md#insn-00bfe74c)

~~~diff
- 00bfade0 ["INT_ADD", "register:40f0:8", ["const:bfade0:8", "const:4:8"]]
- 00bfade0 ["CALL", null, ["callee:00c5cd30:8"]]
+ 00bfe71c ["INT_ADD", "register:40f0:8", ["const:bfe71c:8", "const:4:8"]]
+ 00bfe71c ["CALL", null, ["callee:00c5cd30:8"]]
- 00bfade0 bytes 8c790194
+ 00bfe71c bytes 85790194
- 00bfadf8 ["INT_ADD", "register:40f0:8", ["const:bfadf8:8", "const:4:8"]]
- 00bfadf8 ["CALL", null, ["callee:00c5d0d0:8"]]
+ 00bfe734 ["INT_ADD", "register:40f0:8", ["const:bfe734:8", "const:4:8"]]
+ 00bfe734 ["CALL", null, ["callee:00c5d0d0:8"]]
- 00bfadf8 bytes 6e7a0194
+ 00bfe734 bytes 677a0194
- 00bfae10 ["INT_ADD", "register:40f0:8", ["const:bfae10:8", "const:4:8"]]
- 00bfae10 ["CALL", null, ["callee:00c5cd40:8"]]
+ 00bfe74c ["INT_ADD", "register:40f0:8", ["const:bfe74c:8", "const:4:8"]]
+ 00bfe74c ["CALL", null, ["callee:00c5cd40:8"]]
- 00bfae10 bytes 84790194
+ 00bfe74c bytes 7d790194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d64f1c2b5d6eef04122f066f57c3e67"></a>

### [`00bfae58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfae58.md) → [`00bfe794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe794.md) _ZNSt6__ndk117__assoc_sub_state9__executeEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045cc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfae68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfae58.md#insn-00bfae68)
- 新版 [`00bfe7a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe794.md#insn-00bfe7a4)

~~~diff
- 00bfae68 ["INT_ADD", "register:40f0:8", ["const:bfae68:8", "const:4:8"]]
- 00bfae68 ["CALL", null, ["callee:0045cc74:8"]]
+ 00bfe7a4 ["INT_ADD", "register:40f0:8", ["const:bfe7a4:8", "const:4:8"]]
+ 00bfe7a4 ["CALL", null, ["callee:0045cc74:8"]]
- 00bfae68 bytes f77ee197
+ 00bfe7a4 bytes 3479e197
~~~


<a id="compare-0eacac287cb7b0a9ed83acf0fd373762"></a>

### [`00bfae6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfae6c.md) → [`00bfe7a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe7a8.md) _ZNSt6__ndk16futureIvEC1EPNS_17__assoc_sub_stateE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59850.md) · 呼出先 4件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)
- 新版 呼出元 1件 [`00c5d170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d170.md) · 呼出先 4件 [`0045cc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfae88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfae6c.md#insn-00bfae88) · [`00bfae9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfae6c.md#insn-00bfae9c) · [`00bfaec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfae6c.md#insn-00bfaec0)
- 新版 [`00bfe7c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe7a8.md#insn-00bfe7c4) · [`00bfe7d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe7a8.md#insn-00bfe7d8) · [`00bfe7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe7a8.md#insn-00bfe7fc)

~~~diff
- 00bfae88 ["INT_ADD", "register:40f0:8", ["const:bfae88:8", "const:4:8"]]
- 00bfae88 ["CALL", null, ["callee:00c5cd30:8"]]
+ 00bfe7c4 ["INT_ADD", "register:40f0:8", ["const:bfe7c4:8", "const:4:8"]]
+ 00bfe7c4 ["CALL", null, ["callee:00c5cd30:8"]]
- 00bfae88 bytes 62790194
+ 00bfe7c4 bytes 5b790194
- 00bfae9c ["INT_ADD", "register:40f0:8", ["const:bfae9c:8", "const:4:8"]]
- 00bfae9c ["CALL", null, ["callee:00c58920:8"]]
+ 00bfe7d8 ["INT_ADD", "register:40f0:8", ["const:bfe7d8:8", "const:4:8"]]
+ 00bfe7d8 ["CALL", null, ["callee:00c58920:8"]]
- 00bfae9c bytes 55680194
+ 00bfe7d8 bytes 52680194
- 00bfaec0 ["INT_ADD", "register:40f0:8", ["const:bfaec0:8", "const:4:8"]]
- 00bfaec0 ["CALL", null, ["callee:0045cc74:8"]]
+ 00bfe7fc ["INT_ADD", "register:40f0:8", ["const:bfe7fc:8", "const:4:8"]]
+ 00bfe7fc ["CALL", null, ["callee:0045cc74:8"]]
- 00bfaec0 bytes e17ee197
+ 00bfe7fc bytes 1e79e197
~~~


<a id="compare-a35eec433b0b7eafed1eb5435287edd1"></a>

### [`00bfaed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaed8.md) → [`00bfe814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe814.md) _ZNSt6__ndk16futureIvED1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59810.md) · 呼出先 1件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c5d130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d130.md) · 呼出先 1件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfaef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaed8.md#insn-00bfaef8)
- 新版 [`00bfe834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe814.md#insn-00bfe834)

~~~diff
- 00bfaef8 ["INT_ADD", "register:40f0:8", ["const:bfaef8:8", "const:4:8"]]
- 00bfaef8 ["CALL", null, ["callee:00c58950:8"]]
+ 00bfe834 ["INT_ADD", "register:40f0:8", ["const:bfe834:8", "const:4:8"]]
+ 00bfe834 ["CALL", null, ["callee:00c58950:8"]]
- 00bfaef8 bytes 4a680194
+ 00bfe834 bytes 47680194
~~~


<a id="compare-cf277d9012e16a83f9c0398e52e6c841"></a>

### [`00bfaf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaf2c.md) → [`00bfe868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe868.md) _ZNSt6__ndk16futureIvE3getEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c5f590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f590.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c62eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62eb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfaf48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaf2c.md#insn-00bfaf48) · [`00bfaf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaf2c.md#insn-00bfaf54)
- 新版 [`00bfe884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe868.md#insn-00bfe884) · [`00bfe890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe868.md#insn-00bfe890)

~~~diff
- 00bfaf48 ["INT_ADD", "register:40f0:8", ["const:bfaf48:8", "const:4:8"]]
- 00bfaf48 ["CALL", null, ["callee:00c62eb0:8"]]
+ 00bfe884 ["INT_ADD", "register:40f0:8", ["const:bfe884:8", "const:4:8"]]
+ 00bfe884 ["CALL", null, ["callee:00c62eb0:8"]]
- 00bfaf48 bytes 92910194
+ 00bfe884 bytes 8b910194
- 00bfaf54 ["INT_ADD", "register:40f0:8", ["const:bfaf54:8", "const:4:8"]]
- 00bfaf54 ["CALL", null, ["callee:00c58950:8"]]
+ 00bfe890 ["INT_ADD", "register:40f0:8", ["const:bfe890:8", "const:4:8"]]
+ 00bfe890 ["CALL", null, ["callee:00c58950:8"]]
- 00bfaf54 bytes 33680194
+ 00bfe890 bytes 30680194
~~~


<a id="compare-feabe179a2d1e9a8fc3b653fe3727ccf"></a>

### [`00bfb1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb1a0.md) → [`00bfeadc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfeadc.md) _ZNSt6__ndk17promiseIvE10get_futureEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59850.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045cc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md) [`00c5d170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d170.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb1a0.md#insn-00bfb1c4)
- 新版 [`00bfeb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfeadc.md#insn-00bfeb00)

~~~diff
- 00bfb1c4 ["INT_ADD", "register:40f0:8", ["const:bfb1c4:8", "const:4:8"]]
- 00bfb1c4 ["CALL", null, ["callee:0045cc74:8"]]
+ 00bfeb00 ["INT_ADD", "register:40f0:8", ["const:bfeb00:8", "const:4:8"]]
+ 00bfeb00 ["CALL", null, ["callee:0045cc74:8"]]
- 00bfb1c4 bytes 207ee197
+ 00bfeb00 bytes 5d78e197
~~~


<a id="compare-5e9f42af1125568dc59426f773a446c8"></a>

### [`00bfb1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb1c8.md) → [`00bfeb04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfeb04.md) _ZNSt6__ndk17promiseIvE9set_valueEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59880.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045cc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md) [`00c5d1a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d1a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb1c8.md#insn-00bfb1e8)
- 新版 [`00bfeb24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfeb04.md#insn-00bfeb24)

~~~diff
- 00bfb1e8 ["INT_ADD", "register:40f0:8", ["const:bfb1e8:8", "const:4:8"]]
- 00bfb1e8 ["CALL", null, ["callee:0045cc74:8"]]
+ 00bfeb24 ["INT_ADD", "register:40f0:8", ["const:bfeb24:8", "const:4:8"]]
+ 00bfeb24 ["CALL", null, ["callee:0045cc74:8"]]
- 00bfb1e8 bytes 177ee197
+ 00bfeb24 bytes 5478e197
~~~


<a id="compare-7a541144f404da3597eade9a1c27d941"></a>

### [`00bfb1ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb1ec.md) → [`00bfeb28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfeb28.md) _ZNSt6__ndk17promiseIvE13set_exceptionESt13exception_ptr

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c59690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59690.md) [`00c597e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0045cc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md) [`00c5cfb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cfb0.md) [`00c5d100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d100.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb1ec.md#insn-00bfb208) · [`00bfb214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb1ec.md#insn-00bfb214) · [`00bfb21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb1ec.md#insn-00bfb21c)
- 新版 [`00bfeb44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfeb28.md#insn-00bfeb44) · [`00bfeb50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfeb28.md#insn-00bfeb50) · [`00bfeb58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfeb28.md#insn-00bfeb58)

~~~diff
- 00bfb208 ["INT_ADD", "register:40f0:8", ["const:bfb208:8", "const:4:8"]]
- 00bfb208 ["CALL", null, ["callee:00c5d100:8"]]
+ 00bfeb44 ["INT_ADD", "register:40f0:8", ["const:bfeb44:8", "const:4:8"]]
+ 00bfeb44 ["CALL", null, ["callee:00c5d100:8"]]
- 00bfb208 bytes 76790194
+ 00bfeb44 bytes 6f790194
- 00bfb214 ["INT_ADD", "register:40f0:8", ["const:bfb214:8", "const:4:8"]]
- 00bfb214 ["CALL", null, ["callee:00c5cfb0:8"]]
+ 00bfeb50 ["INT_ADD", "register:40f0:8", ["const:bfeb50:8", "const:4:8"]]
+ 00bfeb50 ["CALL", null, ["callee:00c5cfb0:8"]]
- 00bfb214 bytes 1f790194
+ 00bfeb50 bytes 18790194
- 00bfb21c ["INT_ADD", "register:40f0:8", ["const:bfb21c:8", "const:4:8"]]
- 00bfb21c ["CALL", null, ["callee:00c5cf40:8"]]
+ 00bfeb58 ["INT_ADD", "register:40f0:8", ["const:bfeb58:8", "const:4:8"]]
+ 00bfeb58 ["CALL", null, ["callee:00c5cf40:8"]]
- 00bfb21c bytes 01790194
+ 00bfeb58 bytes fa780194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df737bda549b9b1d19b06546f99e96ac"></a>

### [`00bfb24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb24c.md) → [`00bfeb88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfeb88.md) _ZNSt6__ndk17promiseIvE24set_value_at_thread_exitEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c5f550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f550.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045cc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md) [`00c62e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62e70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb24c.md#insn-00bfb26c)
- 新版 [`00bfeba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfeb88.md#insn-00bfeba8)

~~~diff
- 00bfb26c ["INT_ADD", "register:40f0:8", ["const:bfb26c:8", "const:4:8"]]
- 00bfb26c ["CALL", null, ["callee:0045cc74:8"]]
+ 00bfeba8 ["INT_ADD", "register:40f0:8", ["const:bfeba8:8", "const:4:8"]]
+ 00bfeba8 ["CALL", null, ["callee:0045cc74:8"]]
- 00bfb26c bytes f67de197
+ 00bfeba8 bytes 3378e197
~~~


<a id="compare-f3c26058565d4b55f24de968b8661de7"></a>

### [`00bfb270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb270.md) → [`00bfebac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfebac.md) _ZNSt6__ndk17promiseIvE28set_exception_at_thread_exitESt13exception_ptr

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c597e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597e0.md) [`00c5f570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f570.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0045cc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md) [`00c5d100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d100.md) [`00c62e90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62e90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb270.md#insn-00bfb28c) · [`00bfb298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb270.md#insn-00bfb298) · [`00bfb2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb270.md#insn-00bfb2a0)
- 新版 [`00bfebc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfebac.md#insn-00bfebc8) · [`00bfebd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfebac.md#insn-00bfebd4) · [`00bfebdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfebac.md#insn-00bfebdc)

~~~diff
- 00bfb28c ["INT_ADD", "register:40f0:8", ["const:bfb28c:8", "const:4:8"]]
- 00bfb28c ["CALL", null, ["callee:00c5d100:8"]]
+ 00bfebc8 ["INT_ADD", "register:40f0:8", ["const:bfebc8:8", "const:4:8"]]
+ 00bfebc8 ["CALL", null, ["callee:00c5d100:8"]]
- 00bfb28c bytes 55790194
+ 00bfebc8 bytes 4e790194
- 00bfb298 ["INT_ADD", "register:40f0:8", ["const:bfb298:8", "const:4:8"]]
- 00bfb298 ["CALL", null, ["callee:00c62e90:8"]]
+ 00bfebd4 ["INT_ADD", "register:40f0:8", ["const:bfebd4:8", "const:4:8"]]
+ 00bfebd4 ["CALL", null, ["callee:00c62e90:8"]]
- 00bfb298 bytes b6900194
+ 00bfebd4 bytes af900194
- 00bfb2a0 ["INT_ADD", "register:40f0:8", ["const:bfb2a0:8", "const:4:8"]]
- 00bfb2a0 ["CALL", null, ["callee:00c5cf40:8"]]
+ 00bfebdc ["INT_ADD", "register:40f0:8", ["const:bfebdc:8", "const:4:8"]]
+ 00bfebdc ["CALL", null, ["callee:00c5cf40:8"]]
- 00bfb2a0 bytes e0780194
+ 00bfebdc bytes d9780194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad8ccf6e58e565c65affb25fe1592a26"></a>

### [`00bfb2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb2d0.md) → [`00bfec0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfec0c.md) _ZNSt6__ndk113shared_futureIvED1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb2d0.md#insn-00bfb2f0)
- 新版 [`00bfec2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfec0c.md#insn-00bfec2c)

~~~diff
- 00bfb2f0 ["INT_ADD", "register:40f0:8", ["const:bfb2f0:8", "const:4:8"]]
- 00bfb2f0 ["CALL", null, ["callee:00c58950:8"]]
+ 00bfec2c ["INT_ADD", "register:40f0:8", ["const:bfec2c:8", "const:4:8"]]
+ 00bfec2c ["CALL", null, ["callee:00c58950:8"]]
- 00bfb2f0 bytes 4c670194
+ 00bfec2c bytes 49670194
~~~


<a id="compare-dd5485ae3eafe5b2393d484e461167ba"></a>

### [`00bfb324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb324.md) → [`00bfec60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfec60.md) _ZNSt6__ndk113shared_futureIvEaSERKS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb324.md#insn-00bfb350) · [`00bfb364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb324.md#insn-00bfb364) · [`00bfb378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb324.md#insn-00bfb378)
- 新版 [`00bfec8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfec60.md#insn-00bfec8c) · [`00bfeca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfec60.md#insn-00bfeca0) · [`00bfecb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfec60.md#insn-00bfecb4)

~~~diff
- 00bfb350 ["INT_ADD", "register:40f0:8", ["const:bfb350:8", "const:4:8"]]
- 00bfb350 ["CALL", null, ["callee:00c58920:8"]]
+ 00bfec8c ["INT_ADD", "register:40f0:8", ["const:bfec8c:8", "const:4:8"]]
+ 00bfec8c ["CALL", null, ["callee:00c58920:8"]]
- 00bfb350 bytes 28670194
+ 00bfec8c bytes 25670194
- 00bfb364 ["INT_ADD", "register:40f0:8", ["const:bfb364:8", "const:4:8"]]
- 00bfb364 ["CALL", null, ["callee:00c58950:8"]]
+ 00bfeca0 ["INT_ADD", "register:40f0:8", ["const:bfeca0:8", "const:4:8"]]
+ 00bfeca0 ["CALL", null, ["callee:00c58950:8"]]
- 00bfb364 bytes 2f670194
+ 00bfeca0 bytes 2c670194
- 00bfb378 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfb378 ["INT_ADD", "register:40f0:8", ["const:bfb378:8", "const:4:8"]]
- 00bfb378 ["CALLIND", null, ["register:0:8"]]
+ 00bfecb4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bfecb4 ["INT_ADD", "register:40f0:8", ["const:bfecb4:8", "const:4:8"]]
+ 00bfecb4 ["CALLIND", null, ["register:0:8"]]
- 00bfb378 bytes 00013fd6
+ 00bfecb4 bytes 00013fd6
~~~


<a id="compare-5f40bb6fc250a3380b5be52e6d10a63d"></a>

### [`00bfb3f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb3f8.md) → [`00bfed34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfed34.md) FUN_00bfed34

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f220.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb3f8.md#insn-00bfb40c)
- 新版 [`00bfed48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfed34.md#insn-00bfed48)

~~~diff
- 00bfb40c ["INT_ADD", "register:40f0:8", ["const:bfb40c:8", "const:4:8"]]
- 00bfb40c ["CALL", null, ["callee:00c62b40:8"]]
+ 00bfed48 ["INT_ADD", "register:40f0:8", ["const:bfed48:8", "const:4:8"]]
+ 00bfed48 ["CALL", null, ["callee:00c62b40:8"]]
- 00bfb40c bytes 858f0194
+ 00bfed48 bytes 7e8f0194
~~~


<a id="compare-b96eaadfcf367c784921593838972048"></a>

### [`00bfb424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb424.md) → [`00bfed60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfed60.md) _ZNSt6__ndk15mutexD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`0043b1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e8.md) [`00452858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452858.md) [`00452fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452fc4.md) [`0048be60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048be60.md) [`0058fa20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fa20.md) · 呼出先 1件 [`00c5c9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9c0.md)
- 新版 呼出元 6件 [`0043d418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d418.md) [`00454a88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/00454a88.md) [`004551f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/004551f4.md) [`0048e090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048e/0048e090.md) [`00591c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591c50.md) · 呼出先 1件 [`00c602e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb424.md#insn-00bfb430)
- 新版 [`00bfed6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfed60.md#insn-00bfed6c)

~~~diff
- 00bfb430 ["INT_ADD", "register:40f0:8", ["const:bfb430:8", "const:4:8"]]
- 00bfb430 ["CALL", null, ["callee:00c602e0:8"]]
+ 00bfed6c ["INT_ADD", "register:40f0:8", ["const:bfed6c:8", "const:4:8"]]
+ 00bfed6c ["CALL", null, ["callee:00c602e0:8"]]
- 00bfb430 bytes 64850194
+ 00bfed6c bytes 5d850194
~~~


<a id="compare-ac9a151bd8627a2ae3a741a106cc06a2"></a>

### [`00bfb470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb470.md) → [`00bfedac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfedac.md) _ZNSt6__ndk15mutex8try_lockEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ec0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb470.md#insn-00bfb47c)
- 新版 [`00bfedb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfedac.md#insn-00bfedb8)

~~~diff
- 00bfb47c ["INT_ADD", "register:40f0:8", ["const:bfb47c:8", "const:4:8"]]
- 00bfb47c ["CALL", null, ["callee:00c62ec0:8"]]
+ 00bfedb8 ["INT_ADD", "register:40f0:8", ["const:bfedb8:8", "const:4:8"]]
+ 00bfedb8 ["CALL", null, ["callee:00c62ec0:8"]]
- 00bfb47c bytes 49900194
+ 00bfedb8 bytes 42900194
~~~


<a id="compare-8d9a942181260d74f7ddc47d91625666"></a>

### [`00bfb498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb498.md) → [`00bfedd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfedd4.md) _ZNSt6__ndk15mutex6unlockEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) · 呼出先 1件 [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)
- 新版 呼出元 1件 [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) · 呼出先 1件 [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb498.md#insn-00bfb4a4)
- 新版 [`00bfede0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfedd4.md#insn-00bfede0)

~~~diff
- 00bfb4a4 ["INT_ADD", "register:40f0:8", ["const:bfb4a4:8", "const:4:8"]]
- 00bfb4a4 ["CALL", null, ["callee:00c60300:8"]]
+ 00bfede0 ["INT_ADD", "register:40f0:8", ["const:bfede0:8", "const:4:8"]]
+ 00bfede0 ["CALL", null, ["callee:00c60300:8"]]
- 00bfb4a4 bytes 4f850194
+ 00bfede0 bytes 48850194
~~~


<a id="compare-92c176865a4eda3f01a5992ffb43e924"></a>

### [`00bfb55c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb55c.md) → [`00bfee98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfee98.md) _ZNSt6__ndk115recursive_mutexD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b400.md) · 呼出先 1件 [`00c5c9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9c0.md)
- 新版 呼出元 1件 [`00c5ed20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ed20.md) · 呼出先 1件 [`00c602e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb55c.md#insn-00bfb568)
- 新版 [`00bfeea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfee98.md#insn-00bfeea4)

~~~diff
- 00bfb568 ["INT_ADD", "register:40f0:8", ["const:bfb568:8", "const:4:8"]]
- 00bfb568 ["CALL", null, ["callee:00c602e0:8"]]
+ 00bfeea4 ["INT_ADD", "register:40f0:8", ["const:bfeea4:8", "const:4:8"]]
+ 00bfeea4 ["CALL", null, ["callee:00c602e0:8"]]
- 00bfb568 bytes 16850194
+ 00bfeea4 bytes 0f850194
~~~


<a id="compare-cdd74f46f3d71e732983d1726a56a504"></a>

### [`00bfb5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb5a8.md) → [`00bfeee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfeee4.md) _ZNSt6__ndk115recursive_mutex6unlockEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b420.md) · 呼出先 1件 [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)
- 新版 呼出元 1件 [`00c5ed40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ed40.md) · 呼出先 1件 [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb5a8.md#insn-00bfb5b4)
- 新版 [`00bfeef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfeee4.md#insn-00bfeef0)

~~~diff
- 00bfb5b4 ["INT_ADD", "register:40f0:8", ["const:bfb5b4:8", "const:4:8"]]
- 00bfb5b4 ["CALL", null, ["callee:00c60300:8"]]
+ 00bfeef0 ["INT_ADD", "register:40f0:8", ["const:bfeef0:8", "const:4:8"]]
+ 00bfeef0 ["CALL", null, ["callee:00c60300:8"]]
- 00bfb5b4 bytes 0b850194
+ 00bfeef0 bytes 04850194
~~~


<a id="compare-989e6f24bd1626e9c6796d7e523803cf"></a>

### [`00bfb5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb5c8.md) → [`00bfef04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfef04.md) _ZNSt6__ndk115recursive_mutex8try_lockEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ec0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb5c8.md#insn-00bfb5d4)
- 新版 [`00bfef10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfef04.md#insn-00bfef10)

~~~diff
- 00bfb5d4 ["INT_ADD", "register:40f0:8", ["const:bfb5d4:8", "const:4:8"]]
- 00bfb5d4 ["CALL", null, ["callee:00c62ec0:8"]]
+ 00bfef10 ["INT_ADD", "register:40f0:8", ["const:bfef10:8", "const:4:8"]]
+ 00bfef10 ["CALL", null, ["callee:00c62ec0:8"]]
- 00bfb5d4 bytes f38f0194
+ 00bfef10 bytes ec8f0194
~~~


<a id="compare-b785fc0a689d81a3a83bc04a3490c6b7"></a>

### [`00bfb6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb6f0.md) → [`00bff02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff02c.md) _ZNSt6__ndk111timed_mutex8try_lockEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md) [`00c5f5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md) [`00c62ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ec0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb6f0.md#insn-00bfb704) · [`00bfb730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb6f0.md#insn-00bfb730)
- 新版 [`00bff040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff02c.md#insn-00bff040) · [`00bff06c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff02c.md#insn-00bff06c)

~~~diff
- 00bfb704 ["INT_ADD", "register:40f0:8", ["const:bfb704:8", "const:4:8"]]
- 00bfb704 ["CALL", null, ["callee:00c62ec0:8"]]
+ 00bff040 ["INT_ADD", "register:40f0:8", ["const:bff040:8", "const:4:8"]]
+ 00bff040 ["CALL", null, ["callee:00c62ec0:8"]]
- 00bfb704 bytes a78f0194
+ 00bff040 bytes a08f0194
- 00bfb730 ["INT_ADD", "register:40f0:8", ["const:bfb730:8", "const:4:8"]]
- 00bfb730 ["CALL", null, ["callee:00c60300:8"]]
+ 00bff06c ["INT_ADD", "register:40f0:8", ["const:bff06c:8", "const:4:8"]]
+ 00bff06c ["CALL", null, ["callee:00c60300:8"]]
- 00bfb730 bytes ac840194
+ 00bff06c bytes a5840194
~~~


<a id="compare-1608a767e215e9372f5393c35adb89b0"></a>

### [`00bfb8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb8f4.md) → [`00bff230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff230.md) _ZNSt6__ndk121recursive_timed_mutex8try_lockEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59950.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md) [`00c5f5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5d270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d270.md) [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md) [`00c62ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ec0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb8f4.md#insn-00bfb90c) · [`00bfb918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb8f4.md#insn-00bfb918) · [`00bfb958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb8f4.md#insn-00bfb958)
- 新版 [`00bff248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff230.md#insn-00bff248) · [`00bff254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff230.md#insn-00bff254) · [`00bff294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff230.md#insn-00bff294)

~~~diff
- 00bfb90c ["INT_ADD", "register:40f0:8", ["const:bfb90c:8", "const:4:8"]]
- 00bfb90c ["CALL", null, ["callee:00c5d270:8"]]
+ 00bff248 ["INT_ADD", "register:40f0:8", ["const:bff248:8", "const:4:8"]]
+ 00bff248 ["CALL", null, ["callee:00c5d270:8"]]
- 00bfb90c bytes 11780194
+ 00bff248 bytes 0a780194
- 00bfb918 ["INT_ADD", "register:40f0:8", ["const:bfb918:8", "const:4:8"]]
- 00bfb918 ["CALL", null, ["callee:00c62ec0:8"]]
+ 00bff254 ["INT_ADD", "register:40f0:8", ["const:bff254:8", "const:4:8"]]
+ 00bff254 ["CALL", null, ["callee:00c62ec0:8"]]
- 00bfb918 bytes 228f0194
+ 00bff254 bytes 1b8f0194
- 00bfb958 ["INT_ADD", "register:40f0:8", ["const:bfb958:8", "const:4:8"]]
- 00bfb958 ["CALL", null, ["callee:00c60300:8"]]
+ 00bff294 ["INT_ADD", "register:40f0:8", ["const:bff294:8", "const:4:8"]]
+ 00bff294 ["CALL", null, ["callee:00c60300:8"]]
- 00bfb958 bytes 22840194
+ 00bff294 bytes 1b840194
~~~


<a id="compare-4424ad6ac207b59cb48e15f1ff5f6970"></a>

### [`00bfb9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb9f8.md) → [`00bff334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff334.md) _ZNSt6__ndk16threadD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c594b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594b0.md) · 呼出先 1件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)
- 新版 呼出元 1件 [`00c5cdd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cdd0.md) · 呼出先 1件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfba14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb9f8.md#insn-00bfba14)
- 新版 [`00bff350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff334.md#insn-00bff350)

~~~diff
- 00bfba14 ["INT_ADD", "register:40f0:8", ["const:bfba14:8", "const:4:8"]]
- 00bfba14 ["CALL", null, ["callee:00c5cc70:8"]]
+ 00bff350 ["INT_ADD", "register:40f0:8", ["const:bff350:8", "const:4:8"]]
+ 00bff350 ["CALL", null, ["callee:00c5cc70:8"]]
- 00bfba14 bytes 4f760194
+ 00bff350 bytes 48760194
~~~


<a id="compare-2d38d32f36e336dcab3ef9e53347f755"></a>

### [`00bfbaac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbaac.md) → [`00bff3e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff3e8.md) _ZNSt6__ndk16thread20hardware_concurrencyEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62ee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ee0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfbabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbaac.md#insn-00bfbabc)
- 新版 [`00bff3f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff3e8.md#insn-00bff3f8)

~~~diff
- 00bfbabc ["INT_ADD", "register:40f0:8", ["const:bfbabc:8", "const:4:8"]]
- 00bfbabc ["CALL", null, ["callee:00c62ee0:8"]]
+ 00bff3f8 ["INT_ADD", "register:40f0:8", ["const:bff3f8:8", "const:4:8"]]
+ 00bff3f8 ["CALL", null, ["callee:00c62ee0:8"]]
- 00bfbabc bytes c18e0194
+ 00bff3f8 bytes ba8e0194
~~~


<a id="compare-2c4c1e46465e75af8c9b039c6b2714b9"></a>

### [`00bfbad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbad8.md) → [`00bff414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff414.md) _ZNSt6__ndk111this_thread9sleep_forERKNS_6chrono8durationIxNS_5ratioILl1ELl1000000000EEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c597c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597c0.md) · 呼出先 2件 [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5d0.md)
- 新版 呼出元 1件 [`00c5d0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0e0.md) · 呼出先 2件 [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c62ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ef0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfbb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbad8.md#insn-00bfbb2c) · [`00bfbb38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbad8.md#insn-00bfbb38)
- 新版 [`00bff468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff414.md#insn-00bff468) · [`00bff474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff414.md#insn-00bff474)

~~~diff
- 00bfbb2c ["INT_ADD", "register:40f0:8", ["const:bfbb2c:8", "const:4:8"]]
- 00bfbb2c ["CALL", null, ["callee:00c62ef0:8"]]
+ 00bff468 ["INT_ADD", "register:40f0:8", ["const:bff468:8", "const:4:8"]]
+ 00bff468 ["CALL", null, ["callee:00c62ef0:8"]]
- 00bfbb2c bytes a98e0194
+ 00bff468 bytes a28e0194
- 00bfbb38 ["INT_ADD", "register:40f0:8", ["const:bfbb38:8", "const:4:8"]]
- 00bfbb38 ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bff474 ["INT_ADD", "register:40f0:8", ["const:bff474:8", "const:4:8"]]
+ 00bff474 ["CALL", null, ["callee:00c5cd10:8"]]
- 00bfbb38 bytes 2e760194
+ 00bff474 bytes 27760194
~~~


<a id="compare-a3f855874e55fd96b7437be82ffec8af"></a>

### [`00bfbc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbc10.md) → [`00bff54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff54c.md) FUN_00bff54c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00bfbf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf04.md) · 呼出先 5件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md) [`00c5f580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f580.md)
- 新版 呼出元 1件 [`00bff840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff840.md) · 呼出先 5件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5cfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cfd0.md) [`00c62ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ea0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfbc38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbc10.md#insn-00bfbc38) · [`00bfbc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbc10.md#insn-00bfbc40) · [`00bfbc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbc10.md#insn-00bfbc68)
- 新版 [`00bff574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff54c.md#insn-00bff574) · [`00bff57c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff54c.md#insn-00bff57c) · [`00bff5a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff54c.md#insn-00bff5a4)

~~~diff
- 00bfbc38 ["INT_ADD", "register:40f0:8", ["const:bfbc38:8", "const:4:8"]]
- 00bfbc38 ["CALL", null, ["callee:00c5cfd0:8"]]
+ 00bff574 ["INT_ADD", "register:40f0:8", ["const:bff574:8", "const:4:8"]]
+ 00bff574 ["CALL", null, ["callee:00c5cfd0:8"]]
- 00bfbc38 bytes 9e760194
+ 00bff574 bytes 97760194
- 00bfbc40 ["INT_ADD", "register:40f0:8", ["const:bfbc40:8", "const:4:8"]]
- 00bfbc40 ["CALL", null, ["callee:00c5cd40:8"]]
+ 00bff57c ["INT_ADD", "register:40f0:8", ["const:bff57c:8", "const:4:8"]]
+ 00bff57c ["CALL", null, ["callee:00c5cd40:8"]]
- 00bfbc40 bytes f8750194
+ 00bff57c bytes f1750194
- 00bfbc68 ["INT_ADD", "register:40f0:8", ["const:bfbc68:8", "const:4:8"]]
- 00bfbc68 ["CALL", null, ["callee:00c62ea0:8"]]
+ 00bff5a4 ["INT_ADD", "register:40f0:8", ["const:bff5a4:8", "const:4:8"]]
+ 00bff5a4 ["CALL", null, ["callee:00c62ea0:8"]]
- 00bfbc68 bytes 468e0194
+ 00bff5a4 bytes 3f8e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f81241cb251ed0378394743d0c1a1258"></a>

### [`00bfbcdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbcdc.md) → [`00bff618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff618.md) FUN_00bff618

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bfbf48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf48.md) · 呼出先 4件 [`00bfbf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf60.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00bff884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff884.md) · 呼出先 4件 [`00bff89c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff89c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfbd58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbcdc.md#insn-00bfbd58) · [`00bfbd9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbcdc.md#insn-00bfbd9c) · [`00bfbdb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbcdc.md#insn-00bfbdb0)
- 新版 [`00bff694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff618.md#insn-00bff694) · [`00bff6d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff618.md#insn-00bff6d8) · [`00bff6ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff618.md#insn-00bff6ec)

~~~diff
- 00bfbd58 ["INT_ADD", "register:40f0:8", ["const:bfbd58:8", "const:4:8"]]
- 00bfbd58 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bff694 ["INT_ADD", "register:40f0:8", ["const:bff694:8", "const:4:8"]]
+ 00bff694 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bfbd58 bytes 1a750194
+ 00bff694 bytes 13750194
- 00bfbd9c ["INT_ADD", "register:40f0:8", ["const:bfbd9c:8", "const:4:8"]]
- 00bfbd9c ["CALL", null, ["callee:00c5cc50:8"]]
+ 00bff6d8 ["INT_ADD", "register:40f0:8", ["const:bff6d8:8", "const:4:8"]]
+ 00bff6d8 ["CALL", null, ["callee:00c5cc50:8"]]
- 00bfbd9c bytes 65750194
+ 00bff6d8 bytes 5e750194
- 00bfbdb0 ["INT_ADD", "register:40f0:8", ["const:bfbdb0:8", "const:4:8"]]
- 00bfbdb0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00bff6ec ["INT_ADD", "register:40f0:8", ["const:bff6ec:8", "const:4:8"]]
+ 00bff6ec ["CALL", null, ["callee:00c5cb00:8"]]
- 00bfbdb0 bytes 0c750194
+ 00bff6ec bytes 05750194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c32e490a05897fe8ef0cac02b61a1896"></a>

### [`00bfbdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbdd8.md) → [`00bff714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff714.md) FUN_00bff714

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bfbf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf54.md) · 呼出先 5件 [`00bfbf78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf78.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00bff890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff890.md) · 呼出先 5件 [`00bff8b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff8b4.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfbe4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbdd8.md#insn-00bfbe4c) · [`00bfbe80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbdd8.md#insn-00bfbe80) · [`00bfbe94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbdd8.md#insn-00bfbe94)
- 新版 [`00bff788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff714.md#insn-00bff788) · [`00bff7bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff714.md#insn-00bff7bc) · [`00bff7d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff714.md#insn-00bff7d0)

~~~diff
- 00bfbe4c ["INT_ADD", "register:40f0:8", ["const:bfbe4c:8", "const:4:8"]]
- 00bfbe4c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bff788 ["INT_ADD", "register:40f0:8", ["const:bff788:8", "const:4:8"]]
+ 00bff788 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bfbe4c bytes dd740194
+ 00bff788 bytes d6740194
- 00bfbe80 ["INT_ADD", "register:40f0:8", ["const:bfbe80:8", "const:4:8"]]
- 00bfbe80 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00bff7bc ["INT_ADD", "register:40f0:8", ["const:bff7bc:8", "const:4:8"]]
+ 00bff7bc ["CALL", null, ["callee:00c5cc50:8"]]
- 00bfbe80 bytes 2c750194
+ 00bff7bc bytes 25750194
- 00bfbe94 ["INT_ADD", "register:40f0:8", ["const:bfbe94:8", "const:4:8"]]
- 00bfbe94 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00bff7d0 ["INT_ADD", "register:40f0:8", ["const:bff7d0:8", "const:4:8"]]
+ 00bff7d0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00bfbe94 bytes d3740194
+ 00bff7d0 bytes cc740194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a49f5670e0484bd9f005e7449566aa6d"></a>

### [`00bfbec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbec8.md) → [`00bff804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff804.md) _ZNSt6__ndk115__thread_structC1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59430.md) · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00c5cd50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd50.md) · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfbee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbec8.md#insn-00bfbee0)
- 新版 [`00bff81c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff804.md#insn-00bff81c)

~~~diff
- 00bfbee0 ["INT_ADD", "register:40f0:8", ["const:bfbee0:8", "const:4:8"]]
- 00bfbee0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bff81c ["INT_ADD", "register:40f0:8", ["const:bff81c:8", "const:4:8"]]
+ 00bff81c ["CALL", null, ["callee:00c5cae0:8"]]
- 00bfbee0 bytes b8740194
+ 00bff81c bytes b1740194
~~~


<a id="compare-9b1c10f42da5e7b8da81891c44c064cf"></a>

### [`00bfbf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf04.md) → [`00bff840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff840.md) _ZNSt6__ndk115__thread_structD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md) · 呼出先 2件 [`00bfbc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbc10.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c5cda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cda0.md) · 呼出先 2件 [`00bff54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff54c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfbf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf04.md#insn-00bfbf20)
- 新版 [`00bff85c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff840.md#insn-00bff85c)

~~~diff
- 00bfbf20 ["INT_ADD", "register:40f0:8", ["const:bfbf20:8", "const:4:8"]]
- 00bfbf20 ["CALL", null, ["callee:00bff54c:8"]]
+ 00bff85c ["INT_ADD", "register:40f0:8", ["const:bff85c:8", "const:4:8"]]
+ 00bff85c ["CALL", null, ["callee:00bff54c:8"]]
- 00bfbf20 bytes 3cffff97
+ 00bff85c bytes 3cffff97
~~~


<a id="compare-e683a6d1df5f90f5fbcfa31de27d437e"></a>

### [`00bfbf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf90.md) → [`00bff8cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff8cc.md) FUN_00bff8cc

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bfbbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbbdc.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)
- 新版 呼出元 1件 [`00bff518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff518.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cda0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfbfac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf90.md#insn-00bfbfac)
- 新版 [`00bff8e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff8cc.md#insn-00bff8e8)

~~~diff
- 00bfbfac ["INT_ADD", "register:40f0:8", ["const:bfbfac:8", "const:4:8"]]
- 00bfbfac ["CALL", null, ["callee:00c5cda0:8"]]
+ 00bff8e8 ["INT_ADD", "register:40f0:8", ["const:bff8e8:8", "const:4:8"]]
+ 00bff8e8 ["CALL", null, ["callee:00c5cda0:8"]]
- 00bfbfac bytes 35750194
+ 00bff8e8 bytes 2e750194
~~~


<a id="compare-97e5350d52e2d4f35ed4543e7bc63153"></a>

### [`00bfc06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc06c.md) → [`00bff9a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff9a8.md) _ZNSt6__ndk113random_deviceD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00560afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560afc.md) [`00c59700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59700.md) · 呼出先 1件 [`00c5ab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab00.md)
- 新版 呼出元 2件 [`00562d2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562d2c.md) [`00c5d020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d020.md) · 呼出先 1件 [`00c5e420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfc07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc06c.md#insn-00bfc07c)
- 新版 [`00bff9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff9a8.md#insn-00bff9b8)

~~~diff
- 00bfc07c ["INT_ADD", "register:40f0:8", ["const:bfc07c:8", "const:4:8"]]
- 00bfc07c ["CALL", null, ["callee:00c5e420:8"]]
+ 00bff9b8 ["INT_ADD", "register:40f0:8", ["const:bff9b8:8", "const:4:8"]]
+ 00bff9b8 ["CALL", null, ["callee:00c5e420:8"]]
- 00bfc07c bytes a17a0194
+ 00bff9b8 bytes 9a7a0194
~~~


<a id="compare-1a37942fa86201a5f989abd040923391"></a>

### [`00bfc124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc124.md) → [`00bffa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffa60.md) _ZNKSt6__ndk113random_device7entropyEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfc144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc124.md#insn-00bfc144)
- 新版 [`00bffa80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffa60.md#insn-00bffa80)

~~~diff
- 00bfc144 ["INT_ADD", "register:40f0:8", ["const:bfc144:8", "const:4:8"]]
- 00bfc144 ["CALL", null, ["callee:00c62f00:8"]]
+ 00bffa80 ["INT_ADD", "register:40f0:8", ["const:bffa80:8", "const:4:8"]]
+ 00bffa80 ["CALL", null, ["callee:00c62f00:8"]]
- 00bfc144 bytes 278d0194
+ 00bffa80 bytes 208d0194
~~~


<a id="compare-0ea0c34152378a40b8b36a0d0074df88"></a>

### [`00bfc2d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc2d8.md) → [`00bffc14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffc14.md) _ZNSt6__ndk18ios_base7failureD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfc2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc2d8.md#insn-00bfc2ec)
- 新版 [`00bffc28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffc14.md#insn-00bffc28)

~~~diff
- 00bfc2ec ["INT_ADD", "register:40f0:8", ["const:bfc2ec:8", "const:4:8"]]
- 00bfc2ec ["CALL", null, ["callee:00c62f10:8"]]
+ 00bffc28 ["INT_ADD", "register:40f0:8", ["const:bffc28:8", "const:4:8"]]
+ 00bffc28 ["CALL", null, ["callee:00c62f10:8"]]
- 00bfc2ec bytes c18c0194
+ 00bffc28 bytes ba8c0194
~~~


<a id="compare-4f26e74362dde548cdcb96a2d016f5a4"></a>

### [`00bfc304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc304.md) → [`00bffc40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffc40.md) _ZNSt6__ndk18ios_base16__call_callbacksENS0_5eventE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f600.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c62f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f20.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfc344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc304.md#insn-00bfc344)
- 新版 [`00bffc80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffc40.md#insn-00bffc80)

~~~diff
- 00bfc344 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfc344 ["INT_ADD", "register:40f0:8", ["const:bfc344:8", "const:4:8"]]
- 00bfc344 ["CALLIND", null, ["register:0:8"]]
+ 00bffc80 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bffc80 ["INT_ADD", "register:40f0:8", ["const:bffc80:8", "const:4:8"]]
+ 00bffc80 ["CALLIND", null, ["register:0:8"]]
- 00bfc344 bytes 00013fd6
+ 00bffc80 bytes 00013fd6
~~~


<a id="compare-c3d8d8119be62aa893348f376d596e09"></a>

### [`00bfc368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc368.md) → [`00bffca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffca4.md) _ZNSt6__ndk18ios_base5imbueERKNS_6localeE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md) [`00c62f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfc390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc368.md#insn-00bfc390) · [`00bfc39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc368.md#insn-00bfc39c) · [`00bfc3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc368.md#insn-00bfc3c0)
- 新版 [`00bffccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffca4.md#insn-00bffccc) · [`00bffcd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffca4.md#insn-00bffcd8) · [`00bffcfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffca4.md#insn-00bffcfc)

~~~diff
- 00bfc390 ["INT_ADD", "register:40f0:8", ["const:bfc390:8", "const:4:8"]]
- 00bfc390 ["CALL", null, ["callee:00c5f420:8"]]
+ 00bffccc ["INT_ADD", "register:40f0:8", ["const:bffccc:8", "const:4:8"]]
+ 00bffccc ["CALL", null, ["callee:00c5f420:8"]]
- 00bfc390 bytes dc7d0194
+ 00bffccc bytes d57d0194
- 00bfc39c ["INT_ADD", "register:40f0:8", ["const:bfc39c:8", "const:4:8"]]
- 00bfc39c ["CALL", null, ["callee:00c62f30:8"]]
+ 00bffcd8 ["INT_ADD", "register:40f0:8", ["const:bffcd8:8", "const:4:8"]]
+ 00bffcd8 ["CALL", null, ["callee:00c62f30:8"]]
- 00bfc39c bytes 9d8c0194
+ 00bffcd8 bytes 968c0194
- 00bfc3c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfc3c0 ["INT_ADD", "register:40f0:8", ["const:bfc3c0:8", "const:4:8"]]
- 00bfc3c0 ["CALLIND", null, ["register:0:8"]]
+ 00bffcfc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bffcfc ["INT_ADD", "register:40f0:8", ["const:bffcfc:8", "const:4:8"]]
+ 00bffcfc ["CALLIND", null, ["register:0:8"]]
- 00bfc3c0 bytes 00013fd6
+ 00bffcfc bytes 00013fd6
~~~


<a id="compare-dd9da1f0c02b4c23c4ef0ca90a67efd2"></a>

### [`00bfc7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc7ec.md) → [`00c00128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00128.md) _ZNSt6__ndk18ios_baseD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f620.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfc800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc7ec.md#insn-00bfc800)
- 新版 [`00c0013c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00128.md#insn-00c0013c)

~~~diff
- 00bfc800 ["INT_ADD", "register:40f0:8", ["const:bfc800:8", "const:4:8"]]
- 00bfc800 ["CALL", null, ["callee:00c62f40:8"]]
+ 00c0013c ["INT_ADD", "register:40f0:8", ["const:c0013c:8", "const:4:8"]]
+ 00c0013c ["CALL", null, ["callee:00c62f40:8"]]
- 00bfc800 bytes 888b0194
+ 00c0013c bytes 818b0194
~~~


<a id="compare-7abaf85434052173811550b651b9d3bd"></a>

### [`00bfc944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc944.md) → [`00c00280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00280.md) _ZNSt6__ndk18ios_base7copyfmtERKS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f640.md) · 呼出先 5件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md) [`00c5f2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2b0.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)
- 新版 呼出元 1件 [`00c62f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f60.md) · 呼出先 5件 [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md) [`00c62bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62bd0.md) [`00c62f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfc978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc944.md#insn-00bfc978) · [`00bfc988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc944.md#insn-00bfc988) · [`00bfc9b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc944.md#insn-00bfc9b4)
- 新版 [`00c002b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00280.md#insn-00c002b4) · [`00c002c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00280.md#insn-00c002c4) · [`00c002f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00280.md#insn-00c002f0)

~~~diff
- 00bfc978 ["INT_ADD", "register:40f0:8", ["const:bfc978:8", "const:4:8"]]
- 00bfc978 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c002b4 ["INT_ADD", "register:40f0:8", ["const:c002b4:8", "const:4:8"]]
+ 00c002b4 ["CALL", null, ["callee:00c5ec70:8"]]
- 00bfc978 bytes 767a0194
+ 00c002b4 bytes 6f7a0194
- 00bfc988 ["INT_ADD", "register:40f0:8", ["const:bfc988:8", "const:4:8"]]
- 00bfc988 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c002c4 ["INT_ADD", "register:40f0:8", ["const:c002c4:8", "const:4:8"]]
+ 00c002c4 ["CALL", null, ["callee:00c5ec70:8"]]
- 00bfc988 bytes 727a0194
+ 00c002c4 bytes 6b7a0194
- 00bfc9b4 ["INT_ADD", "register:40f0:8", ["const:bfc9b4:8", "const:4:8"]]
- 00bfc9b4 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c002f0 ["INT_ADD", "register:40f0:8", ["const:c002f0:8", "const:4:8"]]
+ 00c002f0 ["CALL", null, ["callee:00c5ec70:8"]]
- 00bfc9b4 bytes 677a0194
+ 00c002f0 bytes 607a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e365c013632adeff3bcbe4146c24ffa"></a>

### [`00bfcc04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcc04.md) → [`00c00540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00540.md) _ZNSt6__ndk18ios_base4moveERS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfcc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcc04.md#insn-00bfcc40)
- 新版 [`00c0057c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00540.md#insn-00c0057c)

~~~diff
- 00bfcc40 ["INT_ADD", "register:40f0:8", ["const:bfcc40:8", "const:4:8"]]
- 00bfcc40 ["CALL", null, ["callee:00c5f420:8"]]
+ 00c0057c ["INT_ADD", "register:40f0:8", ["const:c0057c:8", "const:4:8"]]
+ 00c0057c ["CALL", null, ["callee:00c5f420:8"]]
- 00bfcc40 bytes b07b0194
+ 00c0057c bytes a97b0194
~~~


<a id="compare-a51ce3c3ee661ad045d21f67f660a786"></a>

### [`00bfcca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcca0.md) → [`00c005dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c005dc.md) _ZNSt6__ndk18ios_base4swapERS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md) · 呼出先 3件 [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)
- 新版 呼出元 1件 [`00c62f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f70.md) · 呼出先 3件 [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md) [`00c62f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfcd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcca0.md#insn-00bfcd14) · [`00bfcd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcca0.md#insn-00bfcd20) · [`00bfcd2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcca0.md#insn-00bfcd2c)
- 新版 [`00c00650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c005dc.md#insn-00c00650) · [`00c0065c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c005dc.md#insn-00c0065c) · [`00c00668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c005dc.md#insn-00c00668)

~~~diff
- 00bfcd14 ["INT_ADD", "register:40f0:8", ["const:bfcd14:8", "const:4:8"]]
- 00bfcd14 ["CALL", null, ["callee:00c5f420:8"]]
+ 00c00650 ["INT_ADD", "register:40f0:8", ["const:c00650:8", "const:4:8"]]
+ 00c00650 ["CALL", null, ["callee:00c5f420:8"]]
- 00bfcd14 bytes 7b7b0194
+ 00c00650 bytes 747b0194
- 00bfcd20 ["INT_ADD", "register:40f0:8", ["const:bfcd20:8", "const:4:8"]]
- 00bfcd20 ["CALL", null, ["callee:00c62f30:8"]]
+ 00c0065c ["INT_ADD", "register:40f0:8", ["const:c0065c:8", "const:4:8"]]
+ 00c0065c ["CALL", null, ["callee:00c62f30:8"]]
- 00bfcd20 bytes 3c8a0194
+ 00c0065c bytes 358a0194
- 00bfcd2c ["INT_ADD", "register:40f0:8", ["const:bfcd2c:8", "const:4:8"]]
- 00bfcd2c ["CALL", null, ["callee:00c62f30:8"]]
+ 00c00668 ["INT_ADD", "register:40f0:8", ["const:c00668:8", "const:4:8"]]
+ 00c00668 ["CALL", null, ["callee:00c62f30:8"]]
- 00bfcd2c bytes 398a0194
+ 00c00668 bytes 328a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5dbcb1299a568c3192e3291bc0724d8e"></a>

### [`00bfcdbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcdbc.md) → [`00c006f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c006f8.md) _ZNSt6__ndk18ios_base33__set_badbit_and_consider_rethrowEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c595f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595f0.md) · 呼出先 1件 [`00c59830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59830.md)
- 新版 呼出元 1件 [`00c5cf10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf10.md) · 呼出先 1件 [`00c5d150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d150.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfcde4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcdbc.md#insn-00bfcde4)
- 新版 [`00c00720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c006f8.md#insn-00c00720)

~~~diff
- 00bfcde4 ["INT_ADD", "register:40f0:8", ["const:bfcde4:8", "const:4:8"]]
- 00bfcde4 ["CALL", null, ["callee:00c5d150:8"]]
+ 00c00720 ["INT_ADD", "register:40f0:8", ["const:c00720:8", "const:4:8"]]
+ 00c00720 ["CALL", null, ["callee:00c5d150:8"]]
- 00bfcde4 bytes 93720194
+ 00c00720 bytes 8c720194
~~~


<a id="compare-14ad6fd1ba7ab94dfd8916002070772e"></a>

### [`00bfcde8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcde8.md) → [`00c00724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00724.md) _ZNSt6__ndk18ios_base34__set_failbit_and_consider_rethrowEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f660.md) · 呼出先 1件 [`00c59830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59830.md)
- 新版 呼出元 1件 [`00c62f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f80.md) · 呼出先 1件 [`00c5d150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d150.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfce10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcde8.md#insn-00bfce10)
- 新版 [`00c0074c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00724.md#insn-00c0074c)

~~~diff
- 00bfce10 ["INT_ADD", "register:40f0:8", ["const:bfce10:8", "const:4:8"]]
- 00bfce10 ["CALL", null, ["callee:00c5d150:8"]]
+ 00c0074c ["INT_ADD", "register:40f0:8", ["const:c0074c:8", "const:4:8"]]
+ 00c0074c ["CALL", null, ["callee:00c5d150:8"]]
- 00bfce10 bytes 88720194
+ 00c0074c bytes 81720194
~~~


<a id="compare-dd4fd9f80cd622a7e9a0d1d345377997"></a>

### [`00bfce30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce30.md) → [`00c0076c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c0076c.md) FUN_00c0076c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f220.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfce44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce30.md#insn-00bfce44)
- 新版 [`00c00780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c0076c.md#insn-00c00780)

~~~diff
- 00bfce44 ["INT_ADD", "register:40f0:8", ["const:bfce44:8", "const:4:8"]]
- 00bfce44 ["CALL", null, ["callee:00c62b40:8"]]
+ 00c00780 ["INT_ADD", "register:40f0:8", ["const:c00780:8", "const:4:8"]]
+ 00c00780 ["CALL", null, ["callee:00c62b40:8"]]
- 00bfce44 bytes f7880194
+ 00c00780 bytes f0880194
~~~


<a id="compare-0e8878e340effa351b3027561accfe23"></a>

### [`00bfce64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce64.md) → [`00c007a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c007a0.md) _ZNSt6__ndk19basic_iosIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f670.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfce78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce64.md#insn-00bfce78)
- 新版 [`00c007b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c007a0.md#insn-00c007b4)

~~~diff
- 00bfce78 ["INT_ADD", "register:40f0:8", ["const:bfce78:8", "const:4:8"]]
- 00bfce78 ["CALL", null, ["callee:00c62f90:8"]]
+ 00c007b4 ["INT_ADD", "register:40f0:8", ["const:c007b4:8", "const:4:8"]]
+ 00c007b4 ["CALL", null, ["callee:00c62f90:8"]]
- 00bfce78 bytes fe890194
+ 00c007b4 bytes f7890194
~~~


<a id="compare-5710c252ac84a46181d49163ea4ba7b2"></a>

### [`00bfce90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce90.md) → [`00c007cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c007cc.md) _ZNSt6__ndk19basic_iosIcNS_11char_traitsIcEEE7copyfmtERKS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f600.md) [`00c5f640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f640.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c62f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f20.md) [`00c62f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfceb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce90.md#insn-00bfceb8) · [`00bfcec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce90.md#insn-00bfcec4) · [`00bfcee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce90.md#insn-00bfcee0)
- 新版 [`00c007f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c007cc.md#insn-00c007f4) · [`00c00800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c007cc.md#insn-00c00800) · [`00c0081c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c007cc.md#insn-00c0081c)

~~~diff
- 00bfceb8 ["INT_ADD", "register:40f0:8", ["const:bfceb8:8", "const:4:8"]]
- 00bfceb8 ["CALL", null, ["callee:00c62f20:8"]]
+ 00c007f4 ["INT_ADD", "register:40f0:8", ["const:c007f4:8", "const:4:8"]]
+ 00c007f4 ["CALL", null, ["callee:00c62f20:8"]]
- 00bfceb8 bytes d2890194
+ 00c007f4 bytes cb890194
- 00bfcec4 ["INT_ADD", "register:40f0:8", ["const:bfcec4:8", "const:4:8"]]
- 00bfcec4 ["CALL", null, ["callee:00c62f60:8"]]
+ 00c00800 ["INT_ADD", "register:40f0:8", ["const:c00800:8", "const:4:8"]]
+ 00c00800 ["CALL", null, ["callee:00c62f60:8"]]
- 00bfcec4 bytes df890194
+ 00c00800 bytes d8890194
- 00bfcee0 ["INT_ADD", "register:40f0:8", ["const:bfcee0:8", "const:4:8"]]
- 00bfcee0 ["CALL", null, ["callee:00c62f20:8"]]
+ 00c0081c ["INT_ADD", "register:40f0:8", ["const:c0081c:8", "const:4:8"]]
+ 00c0081c ["CALL", null, ["callee:00c62f20:8"]]
- 00bfcee0 bytes c8890194
+ 00c0081c bytes c1890194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ad7ff941807009519ad198c7c4b594e"></a>

### [`00bfcf24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcf24.md) → [`00c00860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00860.md) FUN_00c00860

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f680.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62fa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfcf38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcf24.md#insn-00bfcf38)
- 新版 [`00c00874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00860.md#insn-00c00874)

~~~diff
- 00bfcf38 ["INT_ADD", "register:40f0:8", ["const:bfcf38:8", "const:4:8"]]
- 00bfcf38 ["CALL", null, ["callee:00c62fa0:8"]]
+ 00c00874 ["INT_ADD", "register:40f0:8", ["const:c00874:8", "const:4:8"]]
+ 00c00874 ["CALL", null, ["callee:00c62fa0:8"]]
- 00bfcf38 bytes d2890194
+ 00c00874 bytes cb890194
~~~


<a id="compare-e29189ef36220dee5703fd0e8b6a6ea3"></a>

### [`00bfcf50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcf50.md) → [`00c0088c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c0088c.md) _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE8pubimbueERKNS_6localeE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md) [`00c62f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfcf78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcf50.md#insn-00bfcf78) · [`00bfcf84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcf50.md#insn-00bfcf84)
- 新版 [`00c008b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c0088c.md#insn-00c008b4) · [`00c008c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c0088c.md#insn-00c008c0)

~~~diff
- 00bfcf78 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bfcf78 ["INT_ADD", "register:40f0:8", ["const:bfcf78:8", "const:4:8"]]
- 00bfcf78 ["CALLIND", null, ["register:0:8"]]
+ 00c008b4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c008b4 ["INT_ADD", "register:40f0:8", ["const:c008b4:8", "const:4:8"]]
+ 00c008b4 ["CALLIND", null, ["register:0:8"]]
- 00bfcf78 bytes 20013fd6
+ 00c008b4 bytes 20013fd6
- 00bfcf84 ["INT_ADD", "register:40f0:8", ["const:bfcf84:8", "const:4:8"]]
- 00bfcf84 ["CALL", null, ["callee:00c5f420:8"]]
+ 00c008c0 ["INT_ADD", "register:40f0:8", ["const:c008c0:8", "const:4:8"]]
+ 00c008c0 ["CALL", null, ["callee:00c5f420:8"]]
- 00bfcf84 bytes df7a0194
+ 00c008c0 bytes d87a0194
~~~


<a id="compare-205aae20d4aee6c6a3eec683dc7d14ad"></a>

### [`00bfd018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd018.md) → [`00c00954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00954.md) _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE6snextcEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfd058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd018.md#insn-00bfd058)
- 新版 [`00c00994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00954.md#insn-00c00994)

~~~diff
- 00bfd058 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfd058 ["INT_ADD", "register:40f0:8", ["const:bfd058:8", "const:4:8"]]
- 00bfd058 ["CALLIND", null, ["register:0:8"]]
+ 00c00994 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c00994 ["INT_ADD", "register:40f0:8", ["const:c00994:8", "const:4:8"]]
+ 00c00994 ["CALLIND", null, ["register:0:8"]]
- 00bfd058 bytes 00013fd6
+ 00c00994 bytes 00013fd6
~~~


<a id="compare-edfcdee96d498168235fa2dbeb1fb124"></a>

### [`00bfd24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd24c.md) → [`00c00b88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00b88.md) _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEEaSERKS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfd26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd24c.md#insn-00bfd26c)
- 新版 [`00c00ba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00b88.md#insn-00c00ba8)

~~~diff
- 00bfd26c ["INT_ADD", "register:40f0:8", ["const:bfd26c:8", "const:4:8"]]
- 00bfd26c ["CALL", null, ["callee:00c62f30:8"]]
+ 00c00ba8 ["INT_ADD", "register:40f0:8", ["const:c00ba8:8", "const:4:8"]]
+ 00c00ba8 ["CALL", null, ["callee:00c62f30:8"]]
- 00bfd26c bytes e9880194
+ 00c00ba8 bytes e2880194
~~~


<a id="compare-74442498e69738de996dc5529798734f"></a>

### [`00bfd29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd29c.md) → [`00c00bd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00bd8.md) _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE4swapERS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md) [`00c62f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfd2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd29c.md#insn-00bfd2c0) · [`00bfd2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd29c.md#insn-00bfd2cc) · [`00bfd2d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd29c.md#insn-00bfd2d8)
- 新版 [`00c00bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00bd8.md#insn-00c00bfc) · [`00c00c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00bd8.md#insn-00c00c08) · [`00c00c14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00bd8.md#insn-00c00c14)

~~~diff
- 00bfd2c0 ["INT_ADD", "register:40f0:8", ["const:bfd2c0:8", "const:4:8"]]
- 00bfd2c0 ["CALL", null, ["callee:00c5f420:8"]]
+ 00c00bfc ["INT_ADD", "register:40f0:8", ["const:c00bfc:8", "const:4:8"]]
+ 00c00bfc ["CALL", null, ["callee:00c5f420:8"]]
- 00bfd2c0 bytes 107a0194
+ 00c00bfc bytes 097a0194
- 00bfd2cc ["INT_ADD", "register:40f0:8", ["const:bfd2cc:8", "const:4:8"]]
- 00bfd2cc ["CALL", null, ["callee:00c62f30:8"]]
+ 00c00c08 ["INT_ADD", "register:40f0:8", ["const:c00c08:8", "const:4:8"]]
+ 00c00c08 ["CALL", null, ["callee:00c62f30:8"]]
- 00bfd2cc bytes d1880194
+ 00c00c08 bytes ca880194
- 00bfd2d8 ["INT_ADD", "register:40f0:8", ["const:bfd2d8:8", "const:4:8"]]
- 00bfd2d8 ["CALL", null, ["callee:00c62f30:8"]]
+ 00c00c14 ["INT_ADD", "register:40f0:8", ["const:c00c14:8", "const:4:8"]]
+ 00c00c14 ["CALL", null, ["callee:00c62f30:8"]]
- 00bfd2d8 bytes ce880194
+ 00c00c14 bytes c7880194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7599b5aa5c15ffbc29bd6ae943263e4b"></a>

### [`00bfd3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd3a0.md) → [`00c00cdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00cdc.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEEC2EPNS_15basic_streambufIcS2_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfd3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd3a0.md#insn-00bfd3dc)
- 新版 [`00c00d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00cdc.md#insn-00c00d18)

~~~diff
- 00bfd3dc ["INT_ADD", "register:40f0:8", ["const:bfd3dc:8", "const:4:8"]]
- 00bfd3dc ["CALL", null, ["callee:00c5ce30:8"]]
+ 00c00d18 ["INT_ADD", "register:40f0:8", ["const:c00d18:8", "const:4:8"]]
+ 00c00d18 ["CALL", null, ["callee:00c5ce30:8"]]
- 00bfd3dc bytes 4d700194
+ 00c00d18 bytes 46700194
~~~


<a id="compare-d6438e0987974bf519372b379d68c08d"></a>

### [`00bfd470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd470.md) → [`00c00dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00dac.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE4swapERS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfd4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd470.md#insn-00bfd4a8)
- 新版 [`00c00de4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00dac.md#insn-00c00de4)

~~~diff
- 00bfd4a8 ["INT_ADD", "register:40f0:8", ["const:bfd4a8:8", "const:4:8"]]
- 00bfd4a8 ["CALL", null, ["callee:00c62f70:8"]]
+ 00c00de4 ["INT_ADD", "register:40f0:8", ["const:c00de4:8", "const:4:8"]]
+ 00c00de4 ["CALL", null, ["callee:00c62f70:8"]]
- 00bfd4a8 bytes 6a880194
+ 00c00de4 bytes 63880194
~~~


<a id="compare-bd5166b4741989c9659de4d580a15579"></a>

### [`00bfd6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd6c0.md) → [`00c00ffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00ffc.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEErsEPFRNS_9basic_iosIcS2_EES6_E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfd6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd6c0.md#insn-00bfd6e0)
- 新版 [`00c0101c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00ffc.md#insn-00c0101c)

~~~diff
- 00bfd6e0 ["COPY", "register:0:8", ["register:4008:8"]]
- 00bfd6e0 ["INT_ADD", "register:40f0:8", ["const:bfd6e0:8", "const:4:8"]]
- 00bfd6e0 ["CALLIND", null, ["register:0:8"]]
+ 00c0101c ["COPY", "register:0:8", ["register:4008:8"]]
+ 00c0101c ["INT_ADD", "register:40f0:8", ["const:c0101c:8", "const:4:8"]]
+ 00c0101c ["CALLIND", null, ["register:0:8"]]
- 00bfd6e0 bytes 20003fd6
+ 00c0101c bytes 20003fd6
~~~


<a id="compare-9b08e65e28cd6c5790bbf852fe832fd9"></a>

### [`00bfd6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd6f8.md) → [`00c01034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01034.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEErsEPFRNS_8ios_baseES5_E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfd718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd6f8.md#insn-00bfd718)
- 新版 [`00c01054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01034.md#insn-00c01054)

~~~diff
- 00bfd718 ["COPY", "register:0:8", ["register:4008:8"]]
- 00bfd718 ["INT_ADD", "register:40f0:8", ["const:bfd718:8", "const:4:8"]]
- 00bfd718 ["CALLIND", null, ["register:0:8"]]
+ 00c01054 ["COPY", "register:0:8", ["register:4008:8"]]
+ 00c01054 ["INT_ADD", "register:40f0:8", ["const:c01054:8", "const:4:8"]]
+ 00c01054 ["CALLIND", null, ["register:0:8"]]
- 00bfd718 bytes 20003fd6
+ 00c01054 bytes 20003fd6
~~~


<a id="compare-86c5e59a34b89873761c96caf88e5bf5"></a>

### [`00bfd730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd730.md) → [`00c0106c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c0106c.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEErsEPNS_15basic_streambufIcS2_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfd760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd730.md#insn-00bfd760) · [`00bfd7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd730.md#insn-00bfd7c4) · [`00bfd7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd730.md#insn-00bfd7fc)
- 新版 [`00c0109c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c0106c.md#insn-00c0109c) · [`00c01100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c0106c.md#insn-00c01100) · [`00c01138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c0106c.md#insn-00c01138)

~~~diff
- 00bfd760 ["INT_ADD", "register:40f0:8", ["const:bfd760:8", "const:4:8"]]
- 00bfd760 ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c0109c ["INT_ADD", "register:40f0:8", ["const:c0109c:8", "const:4:8"]]
+ 00c0109c ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfd760 bytes 68760194
+ 00c0109c bytes 61760194
- 00bfd7c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfd7c4 ["INT_ADD", "register:40f0:8", ["const:bfd7c4:8", "const:4:8"]]
- 00bfd7c4 ["CALLIND", null, ["register:0:8"]]
+ 00c01100 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c01100 ["INT_ADD", "register:40f0:8", ["const:c01100:8", "const:4:8"]]
+ 00c01100 ["CALLIND", null, ["register:0:8"]]
- 00bfd7c4 bytes 00013fd6
+ 00c01100 bytes 00013fd6
- 00bfd7fc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfd7fc ["INT_ADD", "register:40f0:8", ["const:bfd7fc:8", "const:4:8"]]
- 00bfd7fc ["CALLIND", null, ["register:0:8"]]
+ 00c01138 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c01138 ["INT_ADD", "register:40f0:8", ["const:c01138:8", "const:4:8"]]
+ 00c01138 ["CALLIND", null, ["register:0:8"]]
- 00bfd7fc bytes 00013fd6
+ 00c01138 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1b7d62f2ab95ee64363df7c1c65a1f8"></a>

### [`00bfe940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe940.md) → [`00c0227c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c0227c.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE3getEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f690.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c62fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62fb0.md) · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfe968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe940.md#insn-00bfe968) · [`00bfe9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe940.md#insn-00bfe9b0) · [`00bfe9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe940.md#insn-00bfe9e0)
- 新版 [`00c022a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c0227c.md#insn-00c022a4) · [`00c022ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c0227c.md#insn-00c022ec) · [`00c0231c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c0227c.md#insn-00c0231c)

~~~diff
- 00bfe968 ["INT_ADD", "register:40f0:8", ["const:bfe968:8", "const:4:8"]]
- 00bfe968 ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c022a4 ["INT_ADD", "register:40f0:8", ["const:c022a4:8", "const:4:8"]]
+ 00c022a4 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfe968 bytes e6710194
+ 00c022a4 bytes df710194
- 00bfe9b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfe9b0 ["INT_ADD", "register:40f0:8", ["const:bfe9b0:8", "const:4:8"]]
- 00bfe9b0 ["CALLIND", null, ["register:0:8"]]
+ 00c022ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c022ec ["INT_ADD", "register:40f0:8", ["const:c022ec:8", "const:4:8"]]
+ 00c022ec ["CALLIND", null, ["register:0:8"]]
- 00bfe9b0 bytes 00013fd6
+ 00c022ec bytes 00013fd6
- 00bfe9e0 ["INT_ADD", "register:40f0:8", ["const:bfe9e0:8", "const:4:8"]]
- 00bfe9e0 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c0231c ["INT_ADD", "register:40f0:8", ["const:c0231c:8", "const:4:8"]]
+ 00c0231c ["CALL", null, ["callee:00c5cef0:8"]]
- 00bfe9e0 bytes fc6a0194
+ 00c0231c bytes f56a0194
~~~


<a id="compare-8bd9440f0ac035996c12ddd796248ab0"></a>

### [`00bfea58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfea58.md) → [`00c02394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02394.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE3getERc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f690.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62fb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfea70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfea58.md#insn-00bfea70)
- 新版 [`00c023ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02394.md#insn-00c023ac)

~~~diff
- 00bfea70 ["INT_ADD", "register:40f0:8", ["const:bfea70:8", "const:4:8"]]
- 00bfea70 ["CALL", null, ["callee:00c62fb0:8"]]
+ 00c023ac ["INT_ADD", "register:40f0:8", ["const:c023ac:8", "const:4:8"]]
+ 00c023ac ["CALL", null, ["callee:00c62fb0:8"]]
- 00bfea70 bytes 08830194
+ 00c023ac bytes 01830194
~~~


<a id="compare-3adea04ea008dd3299e8fa7992a4a3d6"></a>

### [`00bfeb38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfeb38.md) → [`00c02474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02474.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE3getEPclc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f6a0.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c62fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62fc0.md) · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfeb74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfeb38.md#insn-00bfeb74) · [`00bfebf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfeb38.md#insn-00bfebf0) · [`00bfec30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfeb38.md#insn-00bfec30)
- 新版 [`00c024b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02474.md#insn-00c024b0) · [`00c0252c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02474.md#insn-00c0252c) · [`00c0256c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02474.md#insn-00c0256c)

~~~diff
- 00bfeb74 ["INT_ADD", "register:40f0:8", ["const:bfeb74:8", "const:4:8"]]
- 00bfeb74 ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c024b0 ["INT_ADD", "register:40f0:8", ["const:c024b0:8", "const:4:8"]]
+ 00c024b0 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfeb74 bytes 63710194
+ 00c024b0 bytes 5c710194
- 00bfebf0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfebf0 ["INT_ADD", "register:40f0:8", ["const:bfebf0:8", "const:4:8"]]
- 00bfebf0 ["CALLIND", null, ["register:0:8"]]
+ 00c0252c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0252c ["INT_ADD", "register:40f0:8", ["const:c0252c:8", "const:4:8"]]
+ 00c0252c ["CALLIND", null, ["register:0:8"]]
- 00bfebf0 bytes 00013fd6
+ 00c0252c bytes 00013fd6
- 00bfec30 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfec30 ["INT_ADD", "register:40f0:8", ["const:bfec30:8", "const:4:8"]]
- 00bfec30 ["CALLIND", null, ["register:0:8"]]
+ 00c0256c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0256c ["INT_ADD", "register:40f0:8", ["const:c0256c:8", "const:4:8"]]
+ 00c0256c ["CALLIND", null, ["register:0:8"]]
- 00bfec30 bytes 00013fd6
+ 00c0256c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a001c8860c633cb062d1ccbe90eff90"></a>

### [`00bfeda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfeda0.md) → [`00c026dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c026dc.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE3getERNS_15basic_streambufIcS2_EEc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f6b0.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c62fd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62fd0.md) · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfedd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfeda0.md#insn-00bfedd4) · [`00bfee38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfeda0.md#insn-00bfee38) · [`00bfee7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfeda0.md#insn-00bfee7c)
- 新版 [`00c02710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c026dc.md#insn-00c02710) · [`00c02774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c026dc.md#insn-00c02774) · [`00c027b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c026dc.md#insn-00c027b8)

~~~diff
- 00bfedd4 ["INT_ADD", "register:40f0:8", ["const:bfedd4:8", "const:4:8"]]
- 00bfedd4 ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c02710 ["INT_ADD", "register:40f0:8", ["const:c02710:8", "const:4:8"]]
+ 00c02710 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfedd4 bytes cb700194
+ 00c02710 bytes c4700194
- 00bfee38 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfee38 ["INT_ADD", "register:40f0:8", ["const:bfee38:8", "const:4:8"]]
- 00bfee38 ["CALLIND", null, ["register:0:8"]]
+ 00c02774 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c02774 ["INT_ADD", "register:40f0:8", ["const:c02774:8", "const:4:8"]]
+ 00c02774 ["CALLIND", null, ["register:0:8"]]
- 00bfee38 bytes 00013fd6
+ 00c02774 bytes 00013fd6
- 00bfee7c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfee7c ["INT_ADD", "register:40f0:8", ["const:bfee7c:8", "const:4:8"]]
- 00bfee7c ["CALLIND", null, ["register:0:8"]]
+ 00c027b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c027b8 ["INT_ADD", "register:40f0:8", ["const:c027b8:8", "const:4:8"]]
+ 00c027b8 ["CALLIND", null, ["register:0:8"]]
- 00bfee7c bytes 00013fd6
+ 00c027b8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d8b9d643b66364f15584faefbba347d"></a>

### [`00bff6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff6fc.md) → [`00c03038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03038.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE7putbackEc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bff73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff6fc.md#insn-00bff73c) · [`00bff74c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff6fc.md#insn-00bff74c) · [`00bff7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff6fc.md#insn-00bff7a0)
- 新版 [`00c03078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03038.md#insn-00c03078) · [`00c03088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03038.md#insn-00c03088) · [`00c030dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03038.md#insn-00c030dc)

~~~diff
- 00bff73c ["INT_ADD", "register:40f0:8", ["const:bff73c:8", "const:4:8"]]
- 00bff73c ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c03078 ["INT_ADD", "register:40f0:8", ["const:c03078:8", "const:4:8"]]
+ 00c03078 ["CALL", null, ["callee:00c5cef0:8"]]
- 00bff73c bytes a5670194
+ 00c03078 bytes 9e670194
- 00bff74c ["INT_ADD", "register:40f0:8", ["const:bff74c:8", "const:4:8"]]
- 00bff74c ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c03088 ["INT_ADD", "register:40f0:8", ["const:c03088:8", "const:4:8"]]
+ 00c03088 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bff74c bytes 6d6e0194
+ 00c03088 bytes 666e0194
- 00bff7a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bff7a0 ["INT_ADD", "register:40f0:8", ["const:bff7a0:8", "const:4:8"]]
- 00bff7a0 ["CALLIND", null, ["register:0:8"]]
+ 00c030dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c030dc ["INT_ADD", "register:40f0:8", ["const:c030dc:8", "const:4:8"]]
+ 00c030dc ["CALLIND", null, ["register:0:8"]]
- 00bff7a0 bytes 00013fd6
+ 00c030dc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99f2b0ebb0b0920feedaf959437be3de"></a>

### [`00bff830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff830.md) → [`00c0316c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c0316c.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE5ungetEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bff86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff830.md#insn-00bff86c) · [`00bff87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff830.md#insn-00bff87c) · [`00bff8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff830.md#insn-00bff8c8)
- 新版 [`00c031a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c0316c.md#insn-00c031a8) · [`00c031b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c0316c.md#insn-00c031b8) · [`00c03204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c0316c.md#insn-00c03204)

~~~diff
- 00bff86c ["INT_ADD", "register:40f0:8", ["const:bff86c:8", "const:4:8"]]
- 00bff86c ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c031a8 ["INT_ADD", "register:40f0:8", ["const:c031a8:8", "const:4:8"]]
+ 00c031a8 ["CALL", null, ["callee:00c5cef0:8"]]
- 00bff86c bytes 59670194
+ 00c031a8 bytes 52670194
- 00bff87c ["INT_ADD", "register:40f0:8", ["const:bff87c:8", "const:4:8"]]
- 00bff87c ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c031b8 ["INT_ADD", "register:40f0:8", ["const:c031b8:8", "const:4:8"]]
+ 00c031b8 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bff87c bytes 216e0194
+ 00c031b8 bytes 1a6e0194
- 00bff8c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bff8c8 ["INT_ADD", "register:40f0:8", ["const:bff8c8:8", "const:4:8"]]
- 00bff8c8 ["CALLIND", null, ["register:0:8"]]
+ 00c03204 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c03204 ["INT_ADD", "register:40f0:8", ["const:c03204:8", "const:4:8"]]
+ 00c03204 ["CALLIND", null, ["register:0:8"]]
- 00bff8c8 bytes 00013fd6
+ 00c03204 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf9fcd9c3941ee71668d52edd7e46632"></a>

### [`00bff958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff958.md) → [`00c03294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03294.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE4syncEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bff97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff958.md#insn-00bff97c) · [`00bff9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff958.md#insn-00bff9a4) · [`00bff9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff958.md#insn-00bff9c8)
- 新版 [`00c032b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03294.md#insn-00c032b8) · [`00c032e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03294.md#insn-00c032e0) · [`00c03304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03294.md#insn-00c03304)

~~~diff
- 00bff97c ["INT_ADD", "register:40f0:8", ["const:bff97c:8", "const:4:8"]]
- 00bff97c ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c032b8 ["INT_ADD", "register:40f0:8", ["const:c032b8:8", "const:4:8"]]
+ 00c032b8 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bff97c bytes e16d0194
+ 00c032b8 bytes da6d0194
- 00bff9a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bff9a4 ["INT_ADD", "register:40f0:8", ["const:bff9a4:8", "const:4:8"]]
- 00bff9a4 ["CALLIND", null, ["register:0:8"]]
+ 00c032e0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c032e0 ["INT_ADD", "register:40f0:8", ["const:c032e0:8", "const:4:8"]]
+ 00c032e0 ["CALLIND", null, ["register:0:8"]]
- 00bff9a4 bytes 00013fd6
+ 00c032e0 bytes 00013fd6
- 00bff9c8 ["INT_ADD", "register:40f0:8", ["const:bff9c8:8", "const:4:8"]]
- 00bff9c8 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c03304 ["INT_ADD", "register:40f0:8", ["const:c03304:8", "const:4:8"]]
+ 00c03304 ["CALL", null, ["callee:00c5cef0:8"]]
- 00bff9c8 bytes 02670194
+ 00c03304 bytes fb660194
~~~


<a id="compare-5462b268dc98e28764b095bf145f7257"></a>

### [`00bffa48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffa48.md) → [`00c03384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03384.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE5seekgENS_4fposI9mbstate_tEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ab30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab30.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c5e450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e450.md) · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bffa84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffa48.md#insn-00bffa84) · [`00bffa94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffa48.md#insn-00bffa94) · [`00bffac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffa48.md#insn-00bffac4)
- 新版 [`00c033c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03384.md#insn-00c033c0) · [`00c033d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03384.md#insn-00c033d0) · [`00c03400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03384.md#insn-00c03400)

~~~diff
- 00bffa84 ["INT_ADD", "register:40f0:8", ["const:bffa84:8", "const:4:8"]]
- 00bffa84 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c033c0 ["INT_ADD", "register:40f0:8", ["const:c033c0:8", "const:4:8"]]
+ 00c033c0 ["CALL", null, ["callee:00c5cef0:8"]]
- 00bffa84 bytes d3660194
+ 00c033c0 bytes cc660194
- 00bffa94 ["INT_ADD", "register:40f0:8", ["const:bffa94:8", "const:4:8"]]
- 00bffa94 ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c033d0 ["INT_ADD", "register:40f0:8", ["const:c033d0:8", "const:4:8"]]
+ 00c033d0 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bffa94 bytes 9b6d0194
+ 00c033d0 bytes 946d0194
- 00bffac4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bffac4 ["INT_ADD", "register:40f0:8", ["const:bffac4:8", "const:4:8"]]
- 00bffac4 ["CALLIND", null, ["register:0:8"]]
+ 00c03400 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c03400 ["INT_ADD", "register:40f0:8", ["const:c03400:8", "const:4:8"]]
+ 00c03400 ["CALLIND", null, ["register:0:8"]]
- 00bffac4 bytes 00013fd6
+ 00c03400 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-87f8f9aafb240b1617c99ce4370bbf8e"></a>

### [`00bffb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffb58.md) → [`00c03494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03494.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEEC2EPNS_15basic_streambufIcS2_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bffb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffb58.md#insn-00bffb90)
- 新版 [`00c034cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03494.md#insn-00c034cc)

~~~diff
- 00bffb90 ["INT_ADD", "register:40f0:8", ["const:bffb90:8", "const:4:8"]]
- 00bffb90 ["CALL", null, ["callee:00c5ce30:8"]]
+ 00c034cc ["INT_ADD", "register:40f0:8", ["const:c034cc:8", "const:4:8"]]
+ 00c034cc ["CALL", null, ["callee:00c5ce30:8"]]
- 00bffb90 bytes 60660194
+ 00c034cc bytes 59660194
~~~


<a id="compare-bd6aa52d1ad6c5fd5a8767fdc73a26c8"></a>

### [`00bffc24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffc24.md) → [`00c03560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03560.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE4swapERS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bffc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffc24.md#insn-00bffc54)
- 新版 [`00c03590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03560.md#insn-00c03590)

~~~diff
- 00bffc54 ["INT_ADD", "register:40f0:8", ["const:bffc54:8", "const:4:8"]]
- 00bffc54 ["CALL", null, ["callee:00c62f70:8"]]
+ 00c03590 ["INT_ADD", "register:40f0:8", ["const:c03590:8", "const:4:8"]]
+ 00c03590 ["CALL", null, ["callee:00c62f70:8"]]
- 00bffc54 bytes 7f7e0194
+ 00c03590 bytes 787e0194
~~~


<a id="compare-ada44544519299836e7c54eea2e092d1"></a>

### [`00bffc88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffc88.md) → [`00c035c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c035c4.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE6sentryC1ERS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59590.md) · 呼出先 1件 [`00c5a220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a220.md)
- 新版 呼出元 1件 [`00c5ceb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ceb0.md) · 呼出先 1件 [`00c5db40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5db40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bffccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffc88.md#insn-00bffccc)
- 新版 [`00c03608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c035c4.md#insn-00c03608)

~~~diff
- 00bffccc ["INT_ADD", "register:40f0:8", ["const:bffccc:8", "const:4:8"]]
- 00bffccc ["CALL", null, ["callee:00c5db40:8"]]
+ 00c03608 ["INT_ADD", "register:40f0:8", ["const:c03608:8", "const:4:8"]]
+ 00c03608 ["CALL", null, ["callee:00c5db40:8"]]
- 00bffccc bytes 55690194
+ 00c03608 bytes 4e690194
~~~


<a id="compare-371b7e18a8b4b6c9fa279e0e9c14af52"></a>

### [`00bffcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffcec.md) → [`00c03628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03628.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE6sentryD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c595e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595e0.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5e420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e420.md)
- 新版 呼出元 1件 [`00c5cf00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf00.md) · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c61d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bffd28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffcec.md#insn-00bffd28) · [`00bffd4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffcec.md#insn-00bffd4c) · [`00bffd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffcec.md#insn-00bffd70)
- 新版 [`00c03664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03628.md#insn-00c03664) · [`00c03688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03628.md#insn-00c03688) · [`00c036ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03628.md#insn-00c036ac)

~~~diff
- 00bffd28 ["INT_ADD", "register:40f0:8", ["const:bffd28:8", "const:4:8"]]
- 00bffd28 ["CALL", null, ["callee:00c61d40:8"]]
+ 00c03664 ["INT_ADD", "register:40f0:8", ["const:c03664:8", "const:4:8"]]
+ 00c03664 ["CALL", null, ["callee:00c61d40:8"]]
- 00bffd28 bytes be790194
+ 00c03664 bytes b7790194
- 00bffd4c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bffd4c ["INT_ADD", "register:40f0:8", ["const:bffd4c:8", "const:4:8"]]
- 00bffd4c ["CALLIND", null, ["register:0:8"]]
+ 00c03688 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c03688 ["INT_ADD", "register:40f0:8", ["const:c03688:8", "const:4:8"]]
+ 00c03688 ["CALLIND", null, ["register:0:8"]]
- 00bffd4c bytes 00013fd6
+ 00c03688 bytes 00013fd6
- 00bffd70 ["INT_ADD", "register:40f0:8", ["const:bffd70:8", "const:4:8"]]
- 00bffd70 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c036ac ["INT_ADD", "register:40f0:8", ["const:c036ac:8", "const:4:8"]]
+ 00c036ac ["CALL", null, ["callee:00c5cef0:8"]]
- 00bffd70 bytes 18660194
+ 00c036ac bytes 11660194
~~~


<a id="compare-704e85295bc76e2b4a5837e0d3dd8204"></a>

### [`00bffda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffda0.md) → [`00c036dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c036dc.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEElsEPFRNS_9basic_iosIcS2_EES6_E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bffdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffda0.md#insn-00bffdc0)
- 新版 [`00c036fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c036dc.md#insn-00c036fc)

~~~diff
- 00bffdc0 ["COPY", "register:0:8", ["register:4008:8"]]
- 00bffdc0 ["INT_ADD", "register:40f0:8", ["const:bffdc0:8", "const:4:8"]]
- 00bffdc0 ["CALLIND", null, ["register:0:8"]]
+ 00c036fc ["COPY", "register:0:8", ["register:4008:8"]]
+ 00c036fc ["INT_ADD", "register:40f0:8", ["const:c036fc:8", "const:4:8"]]
+ 00c036fc ["CALLIND", null, ["register:0:8"]]
- 00bffdc0 bytes 20003fd6
+ 00c036fc bytes 20003fd6
~~~


<a id="compare-db85c971a23084c84d76a2de768b28fd"></a>

### [`00bffdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffdd8.md) → [`00c03714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03714.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEElsEPFRNS_8ios_baseES5_E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bffdf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffdd8.md#insn-00bffdf8)
- 新版 [`00c03734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03714.md#insn-00c03734)

~~~diff
- 00bffdf8 ["COPY", "register:0:8", ["register:4008:8"]]
- 00bffdf8 ["INT_ADD", "register:40f0:8", ["const:bffdf8:8", "const:4:8"]]
- 00bffdf8 ["CALLIND", null, ["register:0:8"]]
+ 00c03734 ["COPY", "register:0:8", ["register:4008:8"]]
+ 00c03734 ["INT_ADD", "register:40f0:8", ["const:c03734:8", "const:4:8"]]
+ 00c03734 ["CALLIND", null, ["register:0:8"]]
- 00bffdf8 bytes 20003fd6
+ 00c03734 bytes 20003fd6
~~~


<a id="compare-c27417860d207537f7fc9afde4a875cc"></a>

### [`00c00778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00778.md) → [`00c040b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c040b4.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE3putEc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59590.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c595e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5ceb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ceb0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5cf00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0079c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00778.md#insn-00c0079c) · [`00c007e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00778.md#insn-00c007e4) · [`00c00804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00778.md#insn-00c00804)
- 新版 [`00c040d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c040b4.md#insn-00c040d8) · [`00c04120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c040b4.md#insn-00c04120) · [`00c04140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c040b4.md#insn-00c04140)

~~~diff
- 00c0079c ["INT_ADD", "register:40f0:8", ["const:c0079c:8", "const:4:8"]]
- 00c0079c ["CALL", null, ["callee:00c5ceb0:8"]]
+ 00c040d8 ["INT_ADD", "register:40f0:8", ["const:c040d8:8", "const:4:8"]]
+ 00c040d8 ["CALL", null, ["callee:00c5ceb0:8"]]
- 00c0079c bytes 7d630194
+ 00c040d8 bytes 76630194
- 00c007e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c007e4 ["INT_ADD", "register:40f0:8", ["const:c007e4:8", "const:4:8"]]
- 00c007e4 ["CALLIND", null, ["register:0:8"]]
+ 00c04120 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c04120 ["INT_ADD", "register:40f0:8", ["const:c04120:8", "const:4:8"]]
+ 00c04120 ["CALLIND", null, ["register:0:8"]]
- 00c007e4 bytes 00013fd6
+ 00c04120 bytes 00013fd6
- 00c00804 ["INT_ADD", "register:40f0:8", ["const:c00804:8", "const:4:8"]]
- 00c00804 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c04140 ["INT_ADD", "register:40f0:8", ["const:c04140:8", "const:4:8"]]
+ 00c04140 ["CALL", null, ["callee:00c5cef0:8"]]
- 00c00804 bytes 73630194
+ 00c04140 bytes 6c630194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d479fc1eb61842be37cb63d20d4ef3c4"></a>

### [`00c00870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00870.md) → [`00c041ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c041ac.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE5tellpEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c008c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00870.md#insn-00c008c0)
- 新版 [`00c041fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c041ac.md#insn-00c041fc)

~~~diff
- 00c008c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c008c0 ["INT_ADD", "register:40f0:8", ["const:c008c0:8", "const:4:8"]]
- 00c008c0 ["CALLIND", null, ["register:0:8"]]
+ 00c041fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c041fc ["INT_ADD", "register:40f0:8", ["const:c041fc:8", "const:4:8"]]
+ 00c041fc ["CALLIND", null, ["register:0:8"]]
- 00c008c0 bytes 00013fd6
+ 00c041fc bytes 00013fd6
~~~


<a id="compare-4f212831c30bd31f60e43c6b6a17528b"></a>

### [`00c008d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c008d0.md) → [`00c0420c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c0420c.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE5seekpENS_4fposI9mbstate_tEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59590.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c595e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5ceb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ceb0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5cf00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c008fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c008d0.md#insn-00c008fc) · [`00c00934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c008d0.md#insn-00c00934) · [`00c00954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c008d0.md#insn-00c00954)
- 新版 [`00c04238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c0420c.md#insn-00c04238) · [`00c04270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c0420c.md#insn-00c04270) · [`00c04290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c0420c.md#insn-00c04290)

~~~diff
- 00c008fc ["INT_ADD", "register:40f0:8", ["const:c008fc:8", "const:4:8"]]
- 00c008fc ["CALL", null, ["callee:00c5ceb0:8"]]
+ 00c04238 ["INT_ADD", "register:40f0:8", ["const:c04238:8", "const:4:8"]]
+ 00c04238 ["CALL", null, ["callee:00c5ceb0:8"]]
- 00c008fc bytes 25630194
+ 00c04238 bytes 1e630194
- 00c00934 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c00934 ["INT_ADD", "register:40f0:8", ["const:c00934:8", "const:4:8"]]
- 00c00934 ["CALLIND", null, ["register:0:8"]]
+ 00c04270 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c04270 ["INT_ADD", "register:40f0:8", ["const:c04270:8", "const:4:8"]]
+ 00c04270 ["CALLIND", null, ["register:0:8"]]
- 00c00934 bytes 00013fd6
+ 00c04270 bytes 00013fd6
- 00c00954 ["INT_ADD", "register:40f0:8", ["const:c00954:8", "const:4:8"]]
- 00c00954 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c04290 ["INT_ADD", "register:40f0:8", ["const:c04290:8", "const:4:8"]]
+ 00c04290 ["CALL", null, ["callee:00c5cef0:8"]]
- 00c00954 bytes 1f630194
+ 00c04290 bytes 18630194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d9f54e80d06d81c099afba5c2cc783e0"></a>

### [`00c00994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00994.md) → [`00c042d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c042d0.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE5seekpExNS_8ios_base7seekdirE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59590.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c595e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5ceb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ceb0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5cf00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c009c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00994.md#insn-00c009c0) · [`00c009f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00994.md#insn-00c009f8) · [`00c00a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00994.md#insn-00c00a18)
- 新版 [`00c042fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c042d0.md#insn-00c042fc) · [`00c04334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c042d0.md#insn-00c04334) · [`00c04354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c042d0.md#insn-00c04354)

~~~diff
- 00c009c0 ["INT_ADD", "register:40f0:8", ["const:c009c0:8", "const:4:8"]]
- 00c009c0 ["CALL", null, ["callee:00c5ceb0:8"]]
+ 00c042fc ["INT_ADD", "register:40f0:8", ["const:c042fc:8", "const:4:8"]]
+ 00c042fc ["CALL", null, ["callee:00c5ceb0:8"]]
- 00c009c0 bytes f4620194
+ 00c042fc bytes ed620194
- 00c009f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c009f8 ["INT_ADD", "register:40f0:8", ["const:c009f8:8", "const:4:8"]]
- 00c009f8 ["CALLIND", null, ["register:0:8"]]
+ 00c04334 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c04334 ["INT_ADD", "register:40f0:8", ["const:c04334:8", "const:4:8"]]
+ 00c04334 ["CALLIND", null, ["register:0:8"]]
- 00c009f8 bytes 00013fd6
+ 00c04334 bytes 00013fd6
- 00c00a18 ["INT_ADD", "register:40f0:8", ["const:c00a18:8", "const:4:8"]]
- 00c00a18 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00c04354 ["INT_ADD", "register:40f0:8", ["const:c04354:8", "const:4:8"]]
+ 00c04354 ["CALL", null, ["callee:00c5cef0:8"]]
- 00c00a18 bytes ee620194
+ 00c04354 bytes e7620194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-07b39108be44a2e34ae6b09fcebb7732"></a>

### [`00c00a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00a58.md) → [`00c04394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04394.md) _ZNSt6__ndk114basic_iostreamIcNS_11char_traitsIcEEEC2EPNS_15basic_streambufIcS2_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00a58.md#insn-00c00aa0)
- 新版 [`00c043dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04394.md#insn-00c043dc)

~~~diff
- 00c00aa0 ["INT_ADD", "register:40f0:8", ["const:c00aa0:8", "const:4:8"]]
- 00c00aa0 ["CALL", null, ["callee:00c5ce30:8"]]
+ 00c043dc ["INT_ADD", "register:40f0:8", ["const:c043dc:8", "const:4:8"]]
+ 00c043dc ["CALL", null, ["callee:00c5ce30:8"]]
- 00c00aa0 bytes 9c620194
+ 00c043dc bytes 95620194
~~~


<a id="compare-522fcf3294c9be3acb3a6e9aaaf13d1c"></a>

### [`00c00bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00bb8.md) → [`00c044f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c044f4.md) _ZNSt6__ndk114basic_iostreamIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00bb8.md#insn-00c00bd0)
- 新版 [`00c0450c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c044f4.md#insn-00c0450c)

~~~diff
- 00c00bd0 ["INT_ADD", "register:40f0:8", ["const:c00bd0:8", "const:4:8"]]
- 00c00bd0 ["CALL", null, ["callee:00c61d30:8"]]
+ 00c0450c ["INT_ADD", "register:40f0:8", ["const:c0450c:8", "const:4:8"]]
+ 00c0450c ["CALL", null, ["callee:00c61d30:8"]]
- 00c00bd0 bytes 10760194
+ 00c0450c bytes 09760194
~~~


<a id="compare-28373b9865bcf1f0e77809f7fece7c90"></a>

### [`00c00be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00be8.md) → [`00c04524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04524.md) _ZThn16_NSt6__ndk114basic_iostreamIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00be8.md#insn-00c00c00)
- 新版 [`00c0453c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04524.md#insn-00c0453c)

~~~diff
- 00c00c00 ["INT_ADD", "register:40f0:8", ["const:c00c00:8", "const:4:8"]]
- 00c00c00 ["CALL", null, ["callee:00c61d30:8"]]
+ 00c0453c ["INT_ADD", "register:40f0:8", ["const:c0453c:8", "const:4:8"]]
+ 00c0453c ["CALL", null, ["callee:00c61d30:8"]]
- 00c00c00 bytes 04760194
+ 00c0453c bytes fd750194
~~~


<a id="compare-5f44448dfa782cb8be9cd03f2c0afed1"></a>

### [`00c00c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00c18.md) → [`00c04554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04554.md) _ZTv0_n24_NSt6__ndk114basic_iostreamIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00c18.md#insn-00c00c38)
- 新版 [`00c04574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04554.md#insn-00c04574)

~~~diff
- 00c00c38 ["INT_ADD", "register:40f0:8", ["const:c00c38:8", "const:4:8"]]
- 00c00c38 ["CALL", null, ["callee:00c61d30:8"]]
+ 00c04574 ["INT_ADD", "register:40f0:8", ["const:c04574:8", "const:4:8"]]
+ 00c04574 ["CALL", null, ["callee:00c61d30:8"]]
- 00c00c38 bytes f6750194
+ 00c04574 bytes ef750194
~~~


<a id="compare-9697577d2a713535d37c999ae6f21372"></a>

### [`00c00c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00c50.md) → [`00c0458c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c0458c.md) _ZNSt6__ndk114basic_iostreamIcNS_11char_traitsIcEEE4swapERS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00c50.md#insn-00c00c88)
- 新版 [`00c045c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c0458c.md#insn-00c045c4)

~~~diff
- 00c00c88 ["INT_ADD", "register:40f0:8", ["const:c00c88:8", "const:4:8"]]
- 00c00c88 ["CALL", null, ["callee:00c62f70:8"]]
+ 00c045c4 ["INT_ADD", "register:40f0:8", ["const:c045c4:8", "const:4:8"]]
+ 00c045c4 ["CALL", null, ["callee:00c62f70:8"]]
- 00c00c88 bytes 727a0194
+ 00c045c4 bytes 6b7a0194
~~~


<a id="compare-28b02df42885f3010d2c83173072eb2c"></a>

### [`00c00cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00cc4.md) → [`00c04600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04600.md) _ZNSt6__ndk19basic_iosIwNS_11char_traitsIwEEED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f6e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63000.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00cc4.md#insn-00c00cd8)
- 新版 [`00c04614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04600.md#insn-00c04614)

~~~diff
- 00c00cd8 ["INT_ADD", "register:40f0:8", ["const:c00cd8:8", "const:4:8"]]
- 00c00cd8 ["CALL", null, ["callee:00c63000:8"]]
+ 00c04614 ["INT_ADD", "register:40f0:8", ["const:c04614:8", "const:4:8"]]
+ 00c04614 ["CALL", null, ["callee:00c63000:8"]]
- 00c00cd8 bytes 827a0194
+ 00c04614 bytes 7b7a0194
~~~


<a id="compare-a65d99f155e9d7db1363bc66299aca41"></a>

### [`00c00cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00cf0.md) → [`00c0462c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c0462c.md) _ZNSt6__ndk19basic_iosIwNS_11char_traitsIwEEE7copyfmtERKS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f600.md) [`00c5f640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f640.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c62f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f20.md) [`00c62f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00cf0.md#insn-00c00d18) · [`00c00d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00cf0.md#insn-00c00d24) · [`00c00d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00cf0.md#insn-00c00d40)
- 新版 [`00c04654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c0462c.md#insn-00c04654) · [`00c04660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c0462c.md#insn-00c04660) · [`00c0467c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c0462c.md#insn-00c0467c)

~~~diff
- 00c00d18 ["INT_ADD", "register:40f0:8", ["const:c00d18:8", "const:4:8"]]
- 00c00d18 ["CALL", null, ["callee:00c62f20:8"]]
+ 00c04654 ["INT_ADD", "register:40f0:8", ["const:c04654:8", "const:4:8"]]
+ 00c04654 ["CALL", null, ["callee:00c62f20:8"]]
- 00c00d18 bytes 3a7a0194
+ 00c04654 bytes 337a0194
- 00c00d24 ["INT_ADD", "register:40f0:8", ["const:c00d24:8", "const:4:8"]]
- 00c00d24 ["CALL", null, ["callee:00c62f60:8"]]
+ 00c04660 ["INT_ADD", "register:40f0:8", ["const:c04660:8", "const:4:8"]]
+ 00c04660 ["CALL", null, ["callee:00c62f60:8"]]
- 00c00d24 bytes 477a0194
+ 00c04660 bytes 407a0194
- 00c00d40 ["INT_ADD", "register:40f0:8", ["const:c00d40:8", "const:4:8"]]
- 00c00d40 ["CALL", null, ["callee:00c62f20:8"]]
+ 00c0467c ["INT_ADD", "register:40f0:8", ["const:c0467c:8", "const:4:8"]]
+ 00c0467c ["CALL", null, ["callee:00c62f20:8"]]
- 00c00d40 bytes 307a0194
+ 00c0467c bytes 297a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a79cb566260032dba477e7ddc841ba55"></a>

### [`00c00d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00d84.md) → [`00c046c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c046c0.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f700.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63020.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00d84.md#insn-00c00d98)
- 新版 [`00c046d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c046c0.md#insn-00c046d4)

~~~diff
- 00c00d98 ["INT_ADD", "register:40f0:8", ["const:c00d98:8", "const:4:8"]]
- 00c00d98 ["CALL", null, ["callee:00c63020:8"]]
+ 00c046d4 ["INT_ADD", "register:40f0:8", ["const:c046d4:8", "const:4:8"]]
+ 00c046d4 ["CALL", null, ["callee:00c63020:8"]]
- 00c00d98 bytes 5a7a0194
+ 00c046d4 bytes 537a0194
~~~


<a id="compare-d04ad8cd1dc814607156579643784cf5"></a>

### [`00c00db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00db0.md) → [`00c046ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c046ec.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEE8pubimbueERKNS_6localeE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md) [`00c62f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00db0.md#insn-00c00dd8) · [`00c00de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00db0.md#insn-00c00de4)
- 新版 [`00c04714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c046ec.md#insn-00c04714) · [`00c04720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c046ec.md#insn-00c04720)

~~~diff
- 00c00dd8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00c00dd8 ["INT_ADD", "register:40f0:8", ["const:c00dd8:8", "const:4:8"]]
- 00c00dd8 ["CALLIND", null, ["register:0:8"]]
+ 00c04714 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c04714 ["INT_ADD", "register:40f0:8", ["const:c04714:8", "const:4:8"]]
+ 00c04714 ["CALLIND", null, ["register:0:8"]]
- 00c00dd8 bytes 20013fd6
+ 00c04714 bytes 20013fd6
- 00c00de4 ["INT_ADD", "register:40f0:8", ["const:c00de4:8", "const:4:8"]]
- 00c00de4 ["CALL", null, ["callee:00c5f420:8"]]
+ 00c04720 ["INT_ADD", "register:40f0:8", ["const:c04720:8", "const:4:8"]]
+ 00c04720 ["CALL", null, ["callee:00c5f420:8"]]
- 00c00de4 bytes 476b0194
+ 00c04720 bytes 406b0194
~~~


<a id="compare-751499a34c1e0ed5a9f7fc0283457053"></a>

### [`00c00e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00e7c.md) → [`00c047b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c047b8.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEE6snextcEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00e7c.md#insn-00c00ec8)
- 新版 [`00c04804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c047b8.md#insn-00c04804)

~~~diff
- 00c00ec8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c00ec8 ["INT_ADD", "register:40f0:8", ["const:c00ec8:8", "const:4:8"]]
- 00c00ec8 ["CALLIND", null, ["register:0:8"]]
+ 00c04804 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c04804 ["INT_ADD", "register:40f0:8", ["const:c04804:8", "const:4:8"]]
+ 00c04804 ["CALLIND", null, ["register:0:8"]]
- 00c00ec8 bytes 00013fd6
+ 00c04804 bytes 00013fd6
~~~


<a id="compare-05dea19daf94acbe4d82524bb997aca7"></a>

### [`00c010b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c010b8.md) → [`00c049f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c049f4.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEEaSERKS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c010d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c010b8.md#insn-00c010d8)
- 新版 [`00c04a14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c049f4.md#insn-00c04a14)

~~~diff
- 00c010d8 ["INT_ADD", "register:40f0:8", ["const:c010d8:8", "const:4:8"]]
- 00c010d8 ["CALL", null, ["callee:00c62f30:8"]]
+ 00c04a14 ["INT_ADD", "register:40f0:8", ["const:c04a14:8", "const:4:8"]]
+ 00c04a14 ["CALL", null, ["callee:00c62f30:8"]]
- 00c010d8 bytes 4e790194
+ 00c04a14 bytes 47790194
~~~


<a id="compare-e7a68a358cc3ac0430157603611863d0"></a>

### [`00c01108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01108.md) → [`00c04a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04a44.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEE4swapERS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md) [`00c62f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0112c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01108.md#insn-00c0112c) · [`00c01138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01108.md#insn-00c01138) · [`00c01144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01108.md#insn-00c01144)
- 新版 [`00c04a68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04a44.md#insn-00c04a68) · [`00c04a74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04a44.md#insn-00c04a74) · [`00c04a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04a44.md#insn-00c04a80)

~~~diff
- 00c0112c ["INT_ADD", "register:40f0:8", ["const:c0112c:8", "const:4:8"]]
- 00c0112c ["CALL", null, ["callee:00c5f420:8"]]
+ 00c04a68 ["INT_ADD", "register:40f0:8", ["const:c04a68:8", "const:4:8"]]
+ 00c04a68 ["CALL", null, ["callee:00c5f420:8"]]
- 00c0112c bytes 756a0194
+ 00c04a68 bytes 6e6a0194
- 00c01138 ["INT_ADD", "register:40f0:8", ["const:c01138:8", "const:4:8"]]
- 00c01138 ["CALL", null, ["callee:00c62f30:8"]]
+ 00c04a74 ["INT_ADD", "register:40f0:8", ["const:c04a74:8", "const:4:8"]]
+ 00c04a74 ["CALL", null, ["callee:00c62f30:8"]]
- 00c01138 bytes 36790194
+ 00c04a74 bytes 2f790194
- 00c01144 ["INT_ADD", "register:40f0:8", ["const:c01144:8", "const:4:8"]]
- 00c01144 ["CALL", null, ["callee:00c62f30:8"]]
+ 00c04a80 ["INT_ADD", "register:40f0:8", ["const:c04a80:8", "const:4:8"]]
+ 00c04a80 ["CALL", null, ["callee:00c62f30:8"]]
- 00c01144 bytes 33790194
+ 00c04a80 bytes 2c790194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c246362b530ad792ec78a3aafbcd41a2"></a>

### [`00c01254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01254.md) → [`00c04b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04b90.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEE6xsgetnEPwl

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c012d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01254.md#insn-00c012d8) · [`00c012f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01254.md#insn-00c012f0)
- 新版 [`00c04c14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04b90.md#insn-00c04c14) · [`00c04c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04b90.md#insn-00c04c2c)

~~~diff
- 00c012d8 ["INT_ADD", "register:40f0:8", ["const:c012d8:8", "const:4:8"]]
- 00c012d8 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00c04c14 ["INT_ADD", "register:40f0:8", ["const:c04c14:8", "const:4:8"]]
+ 00c04c14 ["CALL", null, ["callee:00c5cb90:8"]]
- 00c012d8 bytes e65f0194
+ 00c04c14 bytes df5f0194
- 00c012f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c012f0 ["INT_ADD", "register:40f0:8", ["const:c012f0:8", "const:4:8"]]
- 00c012f0 ["CALLIND", null, ["register:0:8"]]
+ 00c04c2c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c04c2c ["INT_ADD", "register:40f0:8", ["const:c04c2c:8", "const:4:8"]]
+ 00c04c2c ["CALLIND", null, ["register:0:8"]]
- 00c012f0 bytes 00013fd6
+ 00c04c2c bytes 00013fd6
~~~


<a id="compare-53206a5c41fe271166478d92345fef31"></a>

### [`00c01334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01334.md) → [`00c04c70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04c70.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEE5uflowEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c01350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01334.md#insn-00c01350)
- 新版 [`00c04c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04c70.md#insn-00c04c8c)

~~~diff
- 00c01350 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c01350 ["INT_ADD", "register:40f0:8", ["const:c01350:8", "const:4:8"]]
- 00c01350 ["CALLIND", null, ["register:0:8"]]
+ 00c04c8c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c04c8c ["INT_ADD", "register:40f0:8", ["const:c04c8c:8", "const:4:8"]]
+ 00c04c8c ["CALLIND", null, ["register:0:8"]]
- 00c01350 bytes 00013fd6
+ 00c04c8c bytes 00013fd6
~~~


<a id="compare-6e3aa3b3979d3ddd4812de844d04a5dd"></a>

### [`00c01384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01384.md) → [`00c04cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04cc0.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEE6xsputnEPKwl

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c01400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01384.md#insn-00c01400) · [`00c0141c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01384.md#insn-00c0141c)
- 新版 [`00c04d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04cc0.md#insn-00c04d3c) · [`00c04d58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04cc0.md#insn-00c04d58)

~~~diff
- 00c01400 ["INT_ADD", "register:40f0:8", ["const:c01400:8", "const:4:8"]]
- 00c01400 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00c04d3c ["INT_ADD", "register:40f0:8", ["const:c04d3c:8", "const:4:8"]]
+ 00c04d3c ["CALL", null, ["callee:00c5cb90:8"]]
- 00c01400 bytes 9c5f0194
+ 00c04d3c bytes 955f0194
- 00c0141c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0141c ["INT_ADD", "register:40f0:8", ["const:c0141c:8", "const:4:8"]]
- 00c0141c ["CALLIND", null, ["register:0:8"]]
+ 00c04d58 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c04d58 ["INT_ADD", "register:40f0:8", ["const:c04d58:8", "const:4:8"]]
+ 00c04d58 ["CALLIND", null, ["register:0:8"]]
- 00c0141c bytes 00013fd6
+ 00c04d58 bytes 00013fd6
~~~



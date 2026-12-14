# v16.0.4 → v16.1.0 · 要調査の変更候補 (18)

[一覧の目次](README.md)

<a id="compare-cadaec1adfd24a40b5471ebaca7e77e1"></a>

### [`0077cc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cc60.md) → [`0077eeb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077eeb4.md) FUN_0077eeb4

採用 · 移動量 `+0x2254` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cab0.md) [`00c5cd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0077cc74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cc60.md#insn-0077cc74)
- 新版 [`0077eec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077eeb4.md#insn-0077eec8)

~~~diff
- 0077cc74 ["INT_ADD", "register:40f0:8", ["const:77cc74:8", "const:4:8"]]
- 0077cc74 ["CALL", null, ["callee:00c5cd20:8"]]
+ 0077eec8 ["INT_ADD", "register:40f0:8", ["const:77eec8:8", "const:4:8"]]
+ 0077eec8 ["CALL", null, ["callee:00c5cd20:8"]]
- 0077cc74 bytes e3711394
+ 0077eec8 bytes 96771394
~~~


<a id="compare-49a09af8e032a13727465c7148051859"></a>

### [`0077cca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cca0.md) → [`0077eef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077eef4.md) FUN_0077eef4

採用 · 移動量 `+0x2254` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0075bd38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075b/0075bd38.md) · 呼出先 2件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0075de20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0075d/0075de20.md) · 呼出先 2件 [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0077cd04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cca0.md#insn-0077cd04) · [`0077cd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cca0.md#insn-0077cd14) · [`0077cd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cca0.md#insn-0077cd24)
- 新版 [`0077ef58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077eef4.md#insn-0077ef58) · [`0077ef68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077eef4.md#insn-0077ef68) · [`0077ef78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077eef4.md#insn-0077ef78)

~~~diff
- 0077cd04 ["INT_ADD", "register:40f0:8", ["const:77cd04:8", "const:4:8"]]
- 0077cd04 ["CALL", null, ["callee:00496bb0:8"]]
+ 0077ef58 ["INT_ADD", "register:40f0:8", ["const:77ef58:8", "const:4:8"]]
+ 0077ef58 ["CALL", null, ["callee:00496bb0:8"]]
- 0077cd04 bytes 1f5ff497
+ 0077ef58 bytes 165ff497
- 0077cd14 ["INT_ADD", "register:40f0:8", ["const:77cd14:8", "const:4:8"]]
- 0077cd14 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0077ef68 ["INT_ADD", "register:40f0:8", ["const:77ef68:8", "const:4:8"]]
+ 0077ef68 ["CALL", null, ["callee:00c5cb00:8"]]
- 0077cd14 bytes 33711394
+ 0077ef68 bytes e6761394
- 0077cd24 ["INT_ADD", "register:40f0:8", ["const:77cd24:8", "const:4:8"]]
- 0077cd24 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0077ef78 ["INT_ADD", "register:40f0:8", ["const:77ef78:8", "const:4:8"]]
+ 0077ef78 ["CALL", null, ["callee:00c5cb00:8"]]
- 0077cd24 bytes 2f711394
+ 0077ef78 bytes e2761394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69642240446bd2b8070d334813a42ea8"></a>

### [`00782f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00782/00782f60.md) → [`007851b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/007851b4.md) FUN_007851b4

採用 · 移動量 `+0x2254` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00782f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00782/00782f60.md#insn-00782f7c) · [`00782f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00782/00782f60.md#insn-00782f9c)
- 新版 [`007851d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/007851b4.md#insn-007851d0) · [`007851f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/007851b4.md#insn-007851f0)

~~~diff
- 00782f7c ["INT_ADD", "register:40f0:8", ["const:782f7c:8", "const:4:8"]]
- 00782f7c ["CALL", null, ["callee:00c58950:8"]]
+ 007851d0 ["INT_ADD", "register:40f0:8", ["const:7851d0:8", "const:4:8"]]
+ 007851d0 ["CALL", null, ["callee:00c58950:8"]]
- 00782f7c bytes 29481394
+ 007851d0 bytes e04d1394
- 00782f9c ["COPY", "register:0:8", ["register:4040:8"]]
- 00782f9c ["INT_ADD", "register:40f0:8", ["const:782f9c:8", "const:4:8"]]
- 00782f9c ["CALLIND", null, ["register:0:8"]]
+ 007851f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007851f0 ["INT_ADD", "register:40f0:8", ["const:7851f0:8", "const:4:8"]]
+ 007851f0 ["CALLIND", null, ["register:0:8"]]
- 00782f9c bytes 00013fd6
+ 007851f0 bytes 00013fd6
~~~


<a id="compare-ac5c125f27bee835571fab3c9698f9ac"></a>

### [`00783df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783df4.md) → [`0078604c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00786/0078604c.md) FUN_0078604c

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00783e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783df4.md#insn-00783e14)
- 新版 [`0078606c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00786/0078604c.md#insn-0078606c)

~~~diff
- 00783e14 ["INT_ADD", "register:40f0:8", ["const:783e14:8", "const:4:8"]]
- 00783e14 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0078606c ["INT_ADD", "register:40f0:8", ["const:78606c:8", "const:4:8"]]
+ 0078606c ["CALL", null, ["callee:00c5cb00:8"]]
- 00783e14 bytes f3541394
+ 0078606c bytes a55a1394
~~~


<a id="compare-51b13b4d6d666c1dc24731c675987d6e"></a>

### [`0078ea28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078ea28.md) → [`00790c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00790/00790c80.md) FUN_00790c80

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0049f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md)
- 新版 呼出元 0件  · 呼出先 1件 [`004a1990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0078ea64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078ea28.md#insn-0078ea64)
- 新版 [`00790cbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00790/00790c80.md#insn-00790cbc)

~~~diff
- 0078ea64 ["INT_ADD", "register:40f0:8", ["const:78ea64:8", "const:4:8"]]
- 0078ea64 ["CALL", null, ["callee:004a1990:8"]]
+ 00790cbc ["INT_ADD", "register:40f0:8", ["const:790cbc:8", "const:4:8"]]
+ 00790cbc ["CALL", null, ["callee:004a1990:8"]]
- 0078ea64 bytes 3f43f497
+ 00790cbc bytes 3543f497
~~~


<a id="compare-99f6fffb10e74f6e32903794342dc23c"></a>

### [`0078ffec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078f/0078ffec.md) → [`00792244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00792/00792244.md) FUN_00792244

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 3件 [`005c1ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1ff0.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md) [`007900b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00790/007900b4.md)
- 新版 呼出元 1件 [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) · 呼出先 3件 [`005c421c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c4/005c421c.md) [`00678ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678ea4.md) [`0079230c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00792/0079230c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079000c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078f/0078ffec.md#insn-0079000c) · [`00790028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078f/0078ffec.md#insn-00790028) · [`00790044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078f/0078ffec.md#insn-00790044)
- 新版 [`00792264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00792/00792244.md#insn-00792264) · [`00792280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00792/00792244.md#insn-00792280) · [`0079229c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00792/00792244.md#insn-0079229c)

~~~diff
- 0079000c ["INT_ADD", "register:40f0:8", ["const:79000c:8", "const:4:8"]]
- 0079000c ["CALL", null, ["callee:005c421c:8"]]
+ 00792264 ["INT_ADD", "register:40f0:8", ["const:792264:8", "const:4:8"]]
+ 00792264 ["CALL", null, ["callee:005c421c:8"]]
- 0079000c bytes f9c7f897
+ 00792264 bytes eec7f897
- 00790028 ["INT_ADD", "register:40f0:8", ["const:790028:8", "const:4:8"]]
- 00790028 ["CALL", null, ["callee:005c421c:8"]]
+ 00792280 ["INT_ADD", "register:40f0:8", ["const:792280:8", "const:4:8"]]
+ 00792280 ["CALL", null, ["callee:005c421c:8"]]
- 00790028 bytes f2c7f897
+ 00792280 bytes e7c7f897
- 00790044 ["INT_ADD", "register:40f0:8", ["const:790044:8", "const:4:8"]]
- 00790044 ["CALL", null, ["callee:00678ea4:8"]]
+ 0079229c ["INT_ADD", "register:40f0:8", ["const:79229c:8", "const:4:8"]]
+ 0079229c ["CALL", null, ["callee:00678ea4:8"]]
- 00790044 bytes 879bfb97
+ 0079229c bytes 029bfb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-193da120fe11afa2cffa43d0971c76a8"></a>

### [`00791c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791c90.md) → [`00793ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00793/00793ee8.md) FUN_00793ee8

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00791cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791c90.md#insn-00791cd0) · [`00791d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791c90.md#insn-00791d18)
- 新版 [`00793f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00793/00793ee8.md#insn-00793f28) · [`00793f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00793/00793ee8.md#insn-00793f70)

~~~diff
- 00791cd0 ["INT_ADD", "register:40f0:8", ["const:791cd0:8", "const:4:8"]]
- 00791cd0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00793f28 ["INT_ADD", "register:40f0:8", ["const:793f28:8", "const:4:8"]]
+ 00793f28 ["CALL", null, ["callee:00c5cb00:8"]]
- 00791cd0 bytes 441d1394
+ 00793f28 bytes f6221394
- 00791d18 ["INT_ADD", "register:40f0:8", ["const:791d18:8", "const:4:8"]]
- 00791d18 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00793f70 ["INT_ADD", "register:40f0:8", ["const:793f70:8", "const:4:8"]]
+ 00793f70 ["CALL", null, ["callee:00c5cb00:8"]]
- 00791d18 bytes 321d1394
+ 00793f70 bytes e4221394
~~~


<a id="compare-621a1f8dcdc7719ba34bcb966713e133"></a>

### [`00791d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791d50.md) → [`00793fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00793/00793fa8.md) FUN_00793fa8

採用 · 移動量 `+0x2258` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00790a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00790/00790a9c.md) · 呼出先 10件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`0072b558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072b/0072b558.md) [`00794614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794614.md)
- 新版 呼出元 1件 [`00792cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00792/00792cf4.md) · 呼出先 10件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`0072d684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072d/0072d684.md) [`0079686c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/0079686c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00791dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791d50.md#insn-00791dd0) · [`00791de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791d50.md#insn-00791de8) · [`00791e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791d50.md#insn-00791e04)
- 新版 [`00794028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00793/00793fa8.md#insn-00794028) · [`00794040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00793/00793fa8.md#insn-00794040) · [`0079405c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00793/00793fa8.md#insn-0079405c)

~~~diff
- 00791dd0 ["INT_ADD", "register:40f0:8", ["const:791dd0:8", "const:4:8"]]
- 00791dd0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00794028 ["INT_ADD", "register:40f0:8", ["const:794028:8", "const:4:8"]]
+ 00794028 ["CALL", null, ["callee:00c5cae0:8"]]
- 00791dd0 bytes fc1c1394
+ 00794028 bytes ae221394
- 00791de8 ["INT_ADD", "register:40f0:8", ["const:791de8:8", "const:4:8"]]
- 00791de8 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00794040 ["INT_ADD", "register:40f0:8", ["const:794040:8", "const:4:8"]]
+ 00794040 ["CALL", null, ["callee:00c5cc50:8"]]
- 00791de8 bytes 521d1394
+ 00794040 bytes 04231394
- 00791e04 ["INT_ADD", "register:40f0:8", ["const:791e04:8", "const:4:8"]]
- 00791e04 ["CALL", null, ["callee:0072d684:8"]]
+ 0079405c ["INT_ADD", "register:40f0:8", ["const:79405c:8", "const:4:8"]]
+ 0079405c ["CALL", null, ["callee:0072d684:8"]]
- 00791e04 bytes d565fe97
+ 0079405c bytes 8a65fe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e4b3f5ca1cf4aed08a1883594ee8069"></a>

### [`007928c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/007928c4.md) → [`00794b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00794/00794b1c.md) FUN_00794b1c

採用 · 移動量 `+0x2258` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00790a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00790/00790a9c.md) · 呼出先 10件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`0072b1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072b/0072b1f4.md) [`00794614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794614.md)
- 新版 呼出元 1件 [`00792cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00792/00792cf4.md) · 呼出先 10件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`0072d320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072d/0072d320.md) [`0079686c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/0079686c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00792940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/007928c4.md#insn-00792940) · [`00792958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/007928c4.md#insn-00792958) · [`0079296c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/007928c4.md#insn-0079296c)
- 新版 [`00794b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00794/00794b1c.md#insn-00794b98) · [`00794bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00794/00794b1c.md#insn-00794bb0) · [`00794bc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00794/00794b1c.md#insn-00794bc4)

~~~diff
- 00792940 ["INT_ADD", "register:40f0:8", ["const:792940:8", "const:4:8"]]
- 00792940 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00794b98 ["INT_ADD", "register:40f0:8", ["const:794b98:8", "const:4:8"]]
+ 00794b98 ["CALL", null, ["callee:00c5cae0:8"]]
- 00792940 bytes 201a1394
+ 00794b98 bytes d21f1394
- 00792958 ["INT_ADD", "register:40f0:8", ["const:792958:8", "const:4:8"]]
- 00792958 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00794bb0 ["INT_ADD", "register:40f0:8", ["const:794bb0:8", "const:4:8"]]
+ 00794bb0 ["CALL", null, ["callee:00c5cc50:8"]]
- 00792958 bytes 761a1394
+ 00794bb0 bytes 28201394
- 0079296c ["INT_ADD", "register:40f0:8", ["const:79296c:8", "const:4:8"]]
- 0079296c ["CALL", null, ["callee:0072d320:8"]]
+ 00794bc4 ["INT_ADD", "register:40f0:8", ["const:794bc4:8", "const:4:8"]]
+ 00794bc4 ["CALL", null, ["callee:0072d320:8"]]
- 0079296c bytes 2262fe97
+ 00794bc4 bytes d761fe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68aba28a18a27c4f39413cbbaa89462d"></a>

### [`00794b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794b48.md) → [`00796da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/00796da0.md) FUN_00796da0

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00794b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794b48.md#insn-00794b94) · [`00794ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794b48.md#insn-00794ba8) · [`00794bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794b48.md#insn-00794bb0)
- 新版 [`00796dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/00796da0.md#insn-00796dec) · [`00796e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/00796da0.md#insn-00796e00) · [`00796e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/00796da0.md#insn-00796e08)

~~~diff
- 00794b94 ["INT_ADD", "register:40f0:8", ["const:794b94:8", "const:4:8"]]
- 00794b94 ["CALL", null, ["callee:00c58950:8"]]
+ 00796dec ["INT_ADD", "register:40f0:8", ["const:796dec:8", "const:4:8"]]
+ 00796dec ["CALL", null, ["callee:00c58950:8"]]
- 00794b94 bytes 23011394
+ 00796dec bytes d9061394
- 00794ba8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00794ba8 ["INT_ADD", "register:40f0:8", ["const:794ba8:8", "const:4:8"]]
- 00794ba8 ["CALLIND", null, ["register:0:8"]]
+ 00796e00 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00796e00 ["INT_ADD", "register:40f0:8", ["const:796e00:8", "const:4:8"]]
+ 00796e00 ["CALLIND", null, ["register:0:8"]]
- 00794ba8 bytes 00013fd6
+ 00796e00 bytes 00013fd6
- 00794bb0 ["INT_ADD", "register:40f0:8", ["const:794bb0:8", "const:4:8"]]
- 00794bb0 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00796e08 ["INT_ADD", "register:40f0:8", ["const:796e08:8", "const:4:8"]]
+ 00796e08 ["CALL", null, ["callee:00c5cad0:8"]]
- 00794bb0 bytes 80111394
+ 00796e08 bytes 32171394
~~~


<a id="compare-5e435d0111fe120262609af17b47099d"></a>

### [`00794be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794be0.md) → [`00796e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/00796e38.md) FUN_00796e38

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0092a800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092a/0092a800.md) · 呼出先 2件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0092a4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092a/0092a4f4.md)
- 新版 呼出元 3件 [`0092d49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092d/0092d49c.md) [`0092dfc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092d/0092dfc0.md) [`0092e0bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092e/0092e0bc.md) · 呼出先 2件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0092d190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092d/0092d190.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00794bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794be0.md#insn-00794bf0) · [`00794bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794be0.md#insn-00794bfc)
- 新版 [`00796e48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/00796e38.md#insn-00796e48) · [`00796e54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/00796e38.md#insn-00796e54)

~~~diff
- 00794bf0 ["INT_ADD", "register:40f0:8", ["const:794bf0:8", "const:4:8"]]
- 00794bf0 ["CALL", null, ["callee:00854db4:8"]]
+ 00796e48 ["INT_ADD", "register:40f0:8", ["const:796e48:8", "const:4:8"]]
+ 00796e48 ["CALL", null, ["callee:00854db4:8"]]
- 00794bf0 bytes 99f60294
+ 00796e48 bytes dbf70294
- 00794bfc ["INT_ADD", "register:40f0:8", ["const:794bfc:8", "const:4:8"]]
- 00794bfc ["CALL", null, ["callee:0092d190:8"]]
+ 00796e54 ["INT_ADD", "register:40f0:8", ["const:796e54:8", "const:4:8"]]
+ 00796e54 ["CALL", null, ["callee:0092d190:8"]]
- 00794bfc bytes 3e560694
+ 00796e54 bytes cf580694
~~~


<a id="compare-0a3cde8038e972cb5b13c05e18b672c5"></a>

### [`00794d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794d7c.md) → [`00796fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/00796fd4.md) FUN_00796fd4

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`00790a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00790/00790a9c.md) [`00791664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791664.md) [`00791d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791d50.md) [`007922a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/007922a0.md) [`007928c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/007928c4.md) · 呼出先 6件 [`00540acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md) [`00794ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794ed0.md) [`00794fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794fac.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 5件 [`00792cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00792/00792cf4.md) [`007938bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00793/007938bc.md) [`00793fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00793/00793fa8.md) [`007944f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00794/007944f8.md) [`00794b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00794/00794b1c.md) · 呼出先 6件 [`00542cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542cfc.md) [`00797128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797128.md) [`00797204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797204.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00794dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794d7c.md#insn-00794dd8) · [`00794e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794d7c.md#insn-00794e34) · [`00794e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794d7c.md#insn-00794e90)
- 新版 [`00797030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/00796fd4.md#insn-00797030) · [`0079708c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/00796fd4.md#insn-0079708c) · [`007970e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/00796fd4.md#insn-007970e8)

~~~diff
- 00794dd8 ["INT_ADD", "register:40f0:8", ["const:794dd8:8", "const:4:8"]]
- 00794dd8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00797030 ["INT_ADD", "register:40f0:8", ["const:797030:8", "const:4:8"]]
+ 00797030 ["CALL", null, ["callee:00c5cae0:8"]]
- 00794dd8 bytes fa101394
+ 00797030 bytes ac161394
- 00794e34 ["INT_ADD", "register:40f0:8", ["const:794e34:8", "const:4:8"]]
- 00794e34 ["CALL", null, ["callee:00542cfc:8"]]
+ 0079708c ["INT_ADD", "register:40f0:8", ["const:79708c:8", "const:4:8"]]
+ 0079708c ["CALL", null, ["callee:00542cfc:8"]]
- 00794e34 bytes 26aff697
+ 0079708c bytes 1caff697
- 00794e90 ["INT_ADD", "register:40f0:8", ["const:794e90:8", "const:4:8"]]
- 00794e90 ["CALL", null, ["callee:00797204:8"]]
+ 007970e8 ["INT_ADD", "register:40f0:8", ["const:7970e8:8", "const:4:8"]]
+ 007970e8 ["CALL", null, ["callee:00797204:8"]]
- 00794e90 bytes 47000094
+ 007970e8 bytes 47000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e30817071ca777058263c67aebb5fbd"></a>

### [`007959d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/007959d4.md) → [`00797c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797c2c.md) FUN_00797c2c

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00795a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/007959d4.md#insn-00795a48) · [`00795a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/007959d4.md#insn-00795a5c) · [`00795a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/007959d4.md#insn-00795a64)
- 新版 [`00797ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797c2c.md#insn-00797ca0) · [`00797cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797c2c.md#insn-00797cb4) · [`00797cbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797c2c.md#insn-00797cbc)

~~~diff
- 00795a48 ["INT_ADD", "register:40f0:8", ["const:795a48:8", "const:4:8"]]
- 00795a48 ["CALL", null, ["callee:00c58950:8"]]
+ 00797ca0 ["INT_ADD", "register:40f0:8", ["const:797ca0:8", "const:4:8"]]
+ 00797ca0 ["CALL", null, ["callee:00c58950:8"]]
- 00795a48 bytes 76fd1294
+ 00797ca0 bytes 2c031394
- 00795a5c ["COPY", "register:0:8", ["register:4040:8"]]
- 00795a5c ["INT_ADD", "register:40f0:8", ["const:795a5c:8", "const:4:8"]]
- 00795a5c ["CALLIND", null, ["register:0:8"]]
+ 00797cb4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00797cb4 ["INT_ADD", "register:40f0:8", ["const:797cb4:8", "const:4:8"]]
+ 00797cb4 ["CALLIND", null, ["register:0:8"]]
- 00795a5c bytes 00013fd6
+ 00797cb4 bytes 00013fd6
- 00795a64 ["INT_ADD", "register:40f0:8", ["const:795a64:8", "const:4:8"]]
- 00795a64 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00797cbc ["INT_ADD", "register:40f0:8", ["const:797cbc:8", "const:4:8"]]
+ 00797cbc ["CALL", null, ["callee:00c5cad0:8"]]
- 00795a64 bytes d30d1394
+ 00797cbc bytes 85131394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b0fa25d88616326ca6148573f93eaecd"></a>

### [`00796a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796a44.md) → [`00798c9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/00798c9c.md) FUN_00798c9c

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0079c8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c8d8.md) · 呼出先 2件 [`00796a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796a74.md) [`00796f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796f38.md)
- 新版 呼出元 1件 [`0079eb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079eb30.md) · 呼出先 2件 [`00798ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/00798ccc.md) [`00799190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00799/00799190.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00796a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796a44.md#insn-00796a5c)
- 新版 [`00798cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/00798c9c.md#insn-00798cb4)

~~~diff
- 00796a5c ["INT_ADD", "register:40f0:8", ["const:796a5c:8", "const:4:8"]]
- 00796a5c ["CALL", null, ["callee:00798ccc:8"]]
+ 00798cb4 ["INT_ADD", "register:40f0:8", ["const:798cb4:8", "const:4:8"]]
+ 00798cb4 ["CALL", null, ["callee:00798ccc:8"]]
- 00796a5c bytes 06000094
+ 00798cb4 bytes 06000094
~~~


<a id="compare-d7a18e4e35ed206f021b1d4cb4e10264"></a>

### [`00799240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/00799240.md) → [`0079b498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079b/0079b498.md) FUN_0079b498

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00851934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00851/00851934.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00854094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854094.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00799274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/00799240.md#insn-00799274)
- 新版 [`0079b4cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079b/0079b498.md#insn-0079b4cc)

~~~diff
- 00799274 ["INT_ADD", "register:40f0:8", ["const:799274:8", "const:4:8"]]
- 00799274 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0079b4cc ["INT_ADD", "register:40f0:8", ["const:79b4cc:8", "const:4:8"]]
+ 0079b4cc ["CALL", null, ["callee:00c5cb00:8"]]
- 00799274 bytes dbff1294
+ 0079b4cc bytes 8d051394
~~~


<a id="compare-486e7f7f96e094c8585ec95d7c34baa4"></a>

### [`00799290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/00799290.md) → [`0079b4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079b/0079b4e8.md) FUN_0079b4e8

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00851934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00851/00851934.md) · 呼出先 4件 [`0079d628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d628.md) [`007a03a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a03a4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00854094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854094.md) · 呼出先 4件 [`0079f880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f880.md) [`007a25fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a25fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007992b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/00799290.md#insn-007992b4) · [`007992bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/00799290.md#insn-007992bc) · [`007992d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/00799290.md#insn-007992d0)
- 新版 [`0079b50c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079b/0079b4e8.md#insn-0079b50c) · [`0079b514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079b/0079b4e8.md#insn-0079b514) · [`0079b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079b/0079b4e8.md#insn-0079b528)

~~~diff
- 007992b4 ["INT_ADD", "register:40f0:8", ["const:7992b4:8", "const:4:8"]]
- 007992b4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0079b50c ["INT_ADD", "register:40f0:8", ["const:79b50c:8", "const:4:8"]]
+ 0079b50c ["CALL", null, ["callee:00c5cae0:8"]]
- 007992b4 bytes c3ff1294
+ 0079b50c bytes 75051394
- 007992bc ["INT_ADD", "register:40f0:8", ["const:7992bc:8", "const:4:8"]]
- 007992bc ["CALL", null, ["callee:007a25fc:8"]]
+ 0079b514 ["INT_ADD", "register:40f0:8", ["const:79b514:8", "const:4:8"]]
+ 0079b514 ["CALL", null, ["callee:007a25fc:8"]]
- 007992bc bytes 3a1c0094
+ 0079b514 bytes 3a1c0094
- 007992d0 ["INT_ADD", "register:40f0:8", ["const:7992d0:8", "const:4:8"]]
- 007992d0 ["CALL", null, ["callee:0079f880:8"]]
+ 0079b528 ["INT_ADD", "register:40f0:8", ["const:79b528:8", "const:4:8"]]
+ 0079b528 ["CALL", null, ["callee:0079f880:8"]]
- 007992d0 bytes d6100094
+ 0079b528 bytes d6100094
~~~


<a id="compare-d61da8237548d619b56888ca92fecc3b"></a>

### [`0079d4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d4c4.md) → [`0079f71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f71c.md) FUN_0079f71c

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0079d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d160.md) [`007a1514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1514.md) · 呼出先 5件 [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 2件 [`0079f3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f3b8.md) [`007a376c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a376c.md) · 呼出先 5件 [`005a69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079d518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d4c4.md#insn-0079d518) · [`0079d57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d4c4.md#insn-0079d57c) · [`0079d5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d4c4.md#insn-0079d5a4)
- 新版 [`0079f770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f71c.md#insn-0079f770) · [`0079f7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f71c.md#insn-0079f7d4) · [`0079f7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f71c.md#insn-0079f7fc)

~~~diff
- 0079d518 ["INT_ADD", "register:40f0:8", ["const:79d518:8", "const:4:8"]]
- 0079d518 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0079f770 ["INT_ADD", "register:40f0:8", ["const:79f770:8", "const:4:8"]]
+ 0079f770 ["CALL", null, ["callee:00c5cb00:8"]]
- 0079d518 bytes 32ef1294
+ 0079f770 bytes e4f41294
- 0079d57c ["INT_ADD", "register:40f0:8", ["const:79d57c:8", "const:4:8"]]
- 0079d57c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0079f7d4 ["INT_ADD", "register:40f0:8", ["const:79f7d4:8", "const:4:8"]]
+ 0079f7d4 ["CALL", null, ["callee:00c5cae0:8"]]
- 0079d57c bytes 11ef1294
+ 0079f7d4 bytes c3f41294
- 0079d5a4 ["INT_ADD", "register:40f0:8", ["const:79d5a4:8", "const:4:8"]]
- 0079d5a4 ["CALL", null, ["callee:00c5cc50:8"]]
+ 0079f7fc ["INT_ADD", "register:40f0:8", ["const:79f7fc:8", "const:4:8"]]
+ 0079f7fc ["CALL", null, ["callee:00c5cc50:8"]]
- 0079d5a4 bytes 63ef1294
+ 0079f7fc bytes 15f51294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4196402b60b3d6c850706438519074c3"></a>

### [`0079d628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d628.md) → [`0079f880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f880.md) FUN_0079f880

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00797f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797f1c.md) [`00799290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/00799290.md) · 呼出先 2件 [`005a4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0079a174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079a/0079a174.md) [`0079b4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079b/0079b4e8.md) · 呼出先 2件 [`005a6aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6aa8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079d670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d628.md#insn-0079d670) · [`0079d680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d628.md#insn-0079d680) · [`0079d690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d628.md#insn-0079d690)
- 新版 [`0079f8c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f880.md#insn-0079f8c8) · [`0079f8d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f880.md#insn-0079f8d8) · [`0079f8e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f880.md#insn-0079f8e8)

~~~diff
- 0079d670 ["INT_ADD", "register:40f0:8", ["const:79d670:8", "const:4:8"]]
- 0079d670 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0079f8c8 ["INT_ADD", "register:40f0:8", ["const:79f8c8:8", "const:4:8"]]
+ 0079f8c8 ["CALL", null, ["callee:00c5cb00:8"]]
- 0079d670 bytes dcee1294
+ 0079f8c8 bytes 8ef41294
- 0079d680 ["INT_ADD", "register:40f0:8", ["const:79d680:8", "const:4:8"]]
- 0079d680 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0079f8d8 ["INT_ADD", "register:40f0:8", ["const:79f8d8:8", "const:4:8"]]
+ 0079f8d8 ["CALL", null, ["callee:00c5cb00:8"]]
- 0079d680 bytes d8ee1294
+ 0079f8d8 bytes 8af41294
- 0079d690 ["INT_ADD", "register:40f0:8", ["const:79d690:8", "const:4:8"]]
- 0079d690 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0079f8e8 ["INT_ADD", "register:40f0:8", ["const:79f8e8:8", "const:4:8"]]
+ 0079f8e8 ["CALL", null, ["callee:00c5cb00:8"]]
- 0079d690 bytes d4ee1294
+ 0079f8e8 bytes 86f41294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5d241d09054ccec023bda73cb91ef13"></a>

### [`0079d6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d6c8.md) → [`0079f920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f920.md) FUN_0079f920

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00797f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797f1c.md) [`0079d6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d6c8.md) · 呼出先 2件 [`0079d6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d6c8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0079a174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079a/0079a174.md) [`0079f920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f920.md) · 呼出先 2件 [`0079f920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f920.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079d6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d6c8.md#insn-0079d6e4) · [`0079d6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d6c8.md#insn-0079d6f0) · [`0079d724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d6c8.md#insn-0079d724)
- 新版 [`0079f93c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f920.md#insn-0079f93c) · [`0079f948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f920.md#insn-0079f948) · [`0079f97c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f920.md#insn-0079f97c)

~~~diff
- 0079d6e4 ["INT_ADD", "register:40f0:8", ["const:79d6e4:8", "const:4:8"]]
- 0079d6e4 ["CALL", null, ["local:b0:8"]]
+ 0079f93c ["INT_ADD", "register:40f0:8", ["const:79f93c:8", "const:4:8"]]
+ 0079f93c ["CALL", null, ["local:b0:8"]]
- 0079d6e4 bytes f9ffff97
+ 0079f93c bytes f9ffff97
- 0079d6f0 ["INT_ADD", "register:40f0:8", ["const:79d6f0:8", "const:4:8"]]
- 0079d6f0 ["CALL", null, ["local:b0:8"]]
+ 0079f948 ["INT_ADD", "register:40f0:8", ["const:79f948:8", "const:4:8"]]
+ 0079f948 ["CALL", null, ["local:b0:8"]]
- 0079d6f0 bytes f6ffff97
+ 0079f948 bytes f6ffff97
- 0079d724 ["COPY", "register:0:8", ["register:4040:8"]]
- 0079d724 ["INT_ADD", "register:40f0:8", ["const:79d724:8", "const:4:8"]]
- 0079d724 ["CALLIND", null, ["register:0:8"]]
+ 0079f97c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0079f97c ["INT_ADD", "register:40f0:8", ["const:79f97c:8", "const:4:8"]]
+ 0079f97c ["CALLIND", null, ["register:0:8"]]
- 0079d724 bytes 00013fd6
+ 0079f97c bytes 00013fd6
~~~


<a id="compare-972aed60b5fddd1a45c1b81d73ca7f86"></a>

### [`0079d738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d738.md) → [`0079f990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f990.md) FUN_0079f990

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00797f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797f1c.md) [`0079d738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d738.md) · 呼出先 2件 [`0079d738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d738.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0079a174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079a/0079a174.md) [`0079f990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f990.md) · 呼出先 2件 [`0079f990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f990.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079d754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d738.md#insn-0079d754) · [`0079d760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d738.md#insn-0079d760) · [`0079d794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d738.md#insn-0079d794)
- 新版 [`0079f9ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f990.md#insn-0079f9ac) · [`0079f9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f990.md#insn-0079f9b8) · [`0079f9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f990.md#insn-0079f9ec)

~~~diff
- 0079d754 ["INT_ADD", "register:40f0:8", ["const:79d754:8", "const:4:8"]]
- 0079d754 ["CALL", null, ["local:b0:8"]]
+ 0079f9ac ["INT_ADD", "register:40f0:8", ["const:79f9ac:8", "const:4:8"]]
+ 0079f9ac ["CALL", null, ["local:b0:8"]]
- 0079d754 bytes f9ffff97
+ 0079f9ac bytes f9ffff97
- 0079d760 ["INT_ADD", "register:40f0:8", ["const:79d760:8", "const:4:8"]]
- 0079d760 ["CALL", null, ["local:b0:8"]]
+ 0079f9b8 ["INT_ADD", "register:40f0:8", ["const:79f9b8:8", "const:4:8"]]
+ 0079f9b8 ["CALL", null, ["local:b0:8"]]
- 0079d760 bytes f6ffff97
+ 0079f9b8 bytes f6ffff97
- 0079d794 ["COPY", "register:0:8", ["register:4040:8"]]
- 0079d794 ["INT_ADD", "register:40f0:8", ["const:79d794:8", "const:4:8"]]
- 0079d794 ["CALLIND", null, ["register:0:8"]]
+ 0079f9ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 0079f9ec ["INT_ADD", "register:40f0:8", ["const:79f9ec:8", "const:4:8"]]
+ 0079f9ec ["CALLIND", null, ["register:0:8"]]
- 0079d794 bytes 00013fd6
+ 0079f9ec bytes 00013fd6
~~~


<a id="compare-86b25a19fc04e0f2ef607a6ed556e871"></a>

### [`0079ea18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079ea18.md) → [`007a0c70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0c70.md) FUN_007a0c70

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079ea34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079ea18.md#insn-0079ea34) · [`0079ea54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079ea18.md#insn-0079ea54)
- 新版 [`007a0c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0c70.md#insn-007a0c8c) · [`007a0cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0c70.md#insn-007a0cac)

~~~diff
- 0079ea34 ["INT_ADD", "register:40f0:8", ["const:79ea34:8", "const:4:8"]]
- 0079ea34 ["CALL", null, ["callee:00c58950:8"]]
+ 007a0c8c ["INT_ADD", "register:40f0:8", ["const:7a0c8c:8", "const:4:8"]]
+ 007a0c8c ["CALL", null, ["callee:00c58950:8"]]
- 0079ea34 bytes 7bd91294
+ 007a0c8c bytes 31df1294
- 0079ea54 ["COPY", "register:0:8", ["register:4040:8"]]
- 0079ea54 ["INT_ADD", "register:40f0:8", ["const:79ea54:8", "const:4:8"]]
- 0079ea54 ["CALLIND", null, ["register:0:8"]]
+ 007a0cac ["COPY", "register:0:8", ["register:4040:8"]]
+ 007a0cac ["INT_ADD", "register:40f0:8", ["const:7a0cac:8", "const:4:8"]]
+ 007a0cac ["CALLIND", null, ["register:0:8"]]
- 0079ea54 bytes 00013fd6
+ 007a0cac bytes 00013fd6
~~~


<a id="compare-938c8f746401ea9bc3ebd63a4d248653"></a>

### [`0079f620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f620.md) → [`007a1878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a1/007a1878.md) FUN_007a1878

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079f63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f620.md#insn-0079f63c)
- 新版 [`007a1894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a1/007a1878.md#insn-007a1894)

~~~diff
- 0079f63c ["INT_ADD", "register:40f0:8", ["const:79f63c:8", "const:4:8"]]
- 0079f63c ["CALL", null, ["callee:0045c314:8"]]
+ 007a1894 ["INT_ADD", "register:40f0:8", ["const:7a1894:8", "const:4:8"]]
+ 007a1894 ["CALL", null, ["callee:0045c314:8"]]
- 0079f63c bytes aaeaf297
+ 007a1894 bytes a0eaf297
~~~


<a id="compare-b212ec0985b854084cd5bbf38fcbf897"></a>

### [`007a0c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0c7c.md) → [`007a2ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2ed4.md) FUN_007a2ed4

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`007a2578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2578.md) [`007a3c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3c7c.md) [`007a4750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a4/007a4750.md) [`007a57b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a5/007a57b4.md) [`007a669c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a6/007a669c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 9件 [`007a47d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a47d0.md) [`007a5ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a5/007a5ed4.md) [`007a69a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a6/007a69a8.md) [`007a7a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a7/007a7a0c.md) [`007a88f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a8/007a88f4.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a0c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0c7c.md#insn-007a0c98)
- 新版 [`007a2ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2ed4.md#insn-007a2ef0)

~~~diff
- 007a0c98 ["INT_ADD", "register:40f0:8", ["const:7a0c98:8", "const:4:8"]]
- 007a0c98 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007a2ef0 ["INT_ADD", "register:40f0:8", ["const:7a2ef0:8", "const:4:8"]]
+ 007a2ef0 ["CALL", null, ["callee:00c5cb00:8"]]
- 007a0c98 bytes 52e11294
+ 007a2ef0 bytes 04e71294
~~~


<a id="compare-25e92c3423f970751e5d12c27817e59a"></a>

### [`007a1024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1024.md) → [`007a327c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a327c.md) FUN_007a327c

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007a0cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0cf8.md) [`007a1024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1024.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`00738088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/00738088.md) [`007a1024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1024.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`007a2f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2f50.md) [`007a327c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a327c.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`005a69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md) [`0073a1a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073a1a0.md) [`007a327c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a327c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a10c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1024.md#insn-007a10c8) · [`007a1194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1024.md#insn-007a1194) · [`007a11c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1024.md#insn-007a11c8)
- 新版 [`007a3320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a327c.md#insn-007a3320) · [`007a33ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a327c.md#insn-007a33ec) · [`007a3420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a327c.md#insn-007a3420)

~~~diff
- 007a10c8 ["INT_ADD", "register:40f0:8", ["const:7a10c8:8", "const:4:8"]]
- 007a10c8 ["CALL", null, ["callee:0073a1a0:8"]]
+ 007a3320 ["INT_ADD", "register:40f0:8", ["const:7a3320:8", "const:4:8"]]
+ 007a3320 ["CALL", null, ["callee:0073a1a0:8"]]
- 007a10c8 bytes f05bfe97
+ 007a3320 bytes a05bfe97
- 007a1194 ["INT_ADD", "register:40f0:8", ["const:7a1194:8", "const:4:8"]]
- 007a1194 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007a33ec ["INT_ADD", "register:40f0:8", ["const:7a33ec:8", "const:4:8"]]
+ 007a33ec ["CALL", null, ["callee:00c5cae0:8"]]
- 007a1194 bytes 0be01294
+ 007a33ec bytes bde51294
- 007a11c8 ["INT_ADD", "register:40f0:8", ["const:7a11c8:8", "const:4:8"]]
- 007a11c8 ["CALL", null, ["callee:00c5cc50:8"]]
+ 007a3420 ["INT_ADD", "register:40f0:8", ["const:7a3420:8", "const:4:8"]]
+ 007a3420 ["CALL", null, ["callee:00c5cc50:8"]]
- 007a11c8 bytes 5ae01294
+ 007a3420 bytes 0ce61294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1fc19f7101e804b5e82d8cafe1e0dda"></a>

### [`007a1514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1514.md) → [`007a376c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a376c.md) FUN_007a376c

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0079c8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c8d8.md) · 呼出先 8件 [`005979cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md) [`005981b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/005981b8.md) [`0079d4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d4c4.md) [`007a21b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a21b8.md) [`007a23e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a23e0.md)
- 新版 呼出元 1件 [`0079eb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079eb30.md) · 呼出先 8件 [`00599bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bfc.md) [`0059a3e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a3e8.md) [`0079f71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f71c.md) [`007a4410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4410.md) [`007a4638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4638.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a1550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1514.md#insn-007a1550) · [`007a1570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1514.md#insn-007a1570) · [`007a1594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1514.md#insn-007a1594)
- 新版 [`007a37a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a376c.md#insn-007a37a8) · [`007a37c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a376c.md#insn-007a37c8) · [`007a37ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a376c.md#insn-007a37ec)

~~~diff
- 007a1550 ["INT_ADD", "register:40f0:8", ["const:7a1550:8", "const:4:8"]]
- 007a1550 ["CALL", null, ["callee:00599bfc:8"]]
+ 007a37a8 ["INT_ADD", "register:40f0:8", ["const:7a37a8:8", "const:4:8"]]
+ 007a37a8 ["CALL", null, ["callee:00599bfc:8"]]
- 007a1550 bytes 1fd9f797
+ 007a37a8 bytes 15d9f797
- 007a1570 ["INT_ADD", "register:40f0:8", ["const:7a1570:8", "const:4:8"]]
- 007a1570 ["CALL", null, ["callee:0059a3e8:8"]]
+ 007a37c8 ["INT_ADD", "register:40f0:8", ["const:7a37c8:8", "const:4:8"]]
+ 007a37c8 ["CALL", null, ["callee:0059a3e8:8"]]
- 007a1570 bytes 12dbf797
+ 007a37c8 bytes 08dbf797
- 007a1594 ["INT_ADD", "register:40f0:8", ["const:7a1594:8", "const:4:8"]]
- 007a1594 ["CALL", null, ["callee:00c5d080:8"]]
+ 007a37ec ["INT_ADD", "register:40f0:8", ["const:7a37ec:8", "const:4:8"]]
+ 007a37ec ["CALL", null, ["callee:00c5d080:8"]]
- 007a1594 bytes 73e01294
+ 007a37ec bytes 25e61294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-467d267f607f2bf8f4c23bbb1b2a7327"></a>

### [`007a1684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1684.md) → [`007a38dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a38dc.md) FUN_007a38dc

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0079930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/0079930c.md) · 呼出先 13件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00597dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dfc.md) [`005981b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/005981b8.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`007a1b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1b84.md)
- 新版 呼出元 1件 [`0079b564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079b/0079b564.md) · 呼出先 13件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0059a02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a02c.md) [`0059a3e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a3e8.md) [`005a69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md) [`007a3ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a3ddc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a16c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1684.md#insn-007a16c0) · [`007a16f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1684.md#insn-007a16f8) · [`007a1780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1684.md#insn-007a1780)
- 新版 [`007a3918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a38dc.md#insn-007a3918) · [`007a3950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a38dc.md#insn-007a3950) · [`007a39d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a38dc.md#insn-007a39d8)

~~~diff
- 007a16c0 ["INT_ADD", "register:40f0:8", ["const:7a16c0:8", "const:4:8"]]
- 007a16c0 ["CALL", null, ["callee:0059a3e8:8"]]
+ 007a3918 ["INT_ADD", "register:40f0:8", ["const:7a3918:8", "const:4:8"]]
+ 007a3918 ["CALL", null, ["callee:0059a3e8:8"]]
- 007a16c0 bytes bedaf797
+ 007a3918 bytes b4daf797
- 007a16f8 ["INT_ADD", "register:40f0:8", ["const:7a16f8:8", "const:4:8"]]
- 007a16f8 ["CALL", null, ["callee:007a47d0:8"]]
+ 007a3950 ["INT_ADD", "register:40f0:8", ["const:7a3950:8", "const:4:8"]]
+ 007a3950 ["CALL", null, ["callee:007a47d0:8"]]
- 007a16f8 bytes a0030094
+ 007a3950 bytes a0030094
- 007a1780 ["INT_ADD", "register:40f0:8", ["const:7a1780:8", "const:4:8"]]
- 007a1780 ["CALL", null, ["callee:0043e0c0:8"]]
+ 007a39d8 ["INT_ADD", "register:40f0:8", ["const:7a39d8:8", "const:4:8"]]
+ 007a39d8 ["CALL", null, ["callee:0043e0c0:8"]]
- 007a1780 bytes c469f297
+ 007a39d8 bytes ba69f297
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1575ec48b741f243a3eb89f1a96279a"></a>

### [`007a1b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1b84.md) → [`007a3ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a3ddc.md) FUN_007a3ddc

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007a1684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1684.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`007a38dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a38dc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a1c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1b84.md#insn-007a1c44) · [`007a1c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1b84.md#insn-007a1c70) · [`007a1cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1b84.md#insn-007a1cac)
- 新版 [`007a3e9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a3ddc.md#insn-007a3e9c) · [`007a3ec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a3ddc.md#insn-007a3ec8) · [`007a3f04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a3ddc.md#insn-007a3f04)

~~~diff
- 007a1c44 ["INT_ADD", "register:40f0:8", ["const:7a1c44:8", "const:4:8"]]
- 007a1c44 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007a3e9c ["INT_ADD", "register:40f0:8", ["const:7a3e9c:8", "const:4:8"]]
+ 007a3e9c ["CALL", null, ["callee:00c5cb00:8"]]
- 007a1c44 bytes 67dd1294
+ 007a3e9c bytes 19e31294
- 007a1c70 ["INT_ADD", "register:40f0:8", ["const:7a1c70:8", "const:4:8"]]
- 007a1c70 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007a3ec8 ["INT_ADD", "register:40f0:8", ["const:7a3ec8:8", "const:4:8"]]
+ 007a3ec8 ["CALL", null, ["callee:00c5cb00:8"]]
- 007a1c70 bytes 5cdd1294
+ 007a3ec8 bytes 0ee31294
- 007a1cac ["INT_ADD", "register:40f0:8", ["const:7a1cac:8", "const:4:8"]]
- 007a1cac ["CALL", null, ["callee:00c5cb00:8"]]
+ 007a3f04 ["INT_ADD", "register:40f0:8", ["const:7a3f04:8", "const:4:8"]]
+ 007a3f04 ["CALL", null, ["callee:00c5cb00:8"]]
- 007a1cac bytes 4ddd1294
+ 007a3f04 bytes ffe21294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80a214f67ac92c524940181248a1cdb9"></a>

### [`007a1ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1ce8.md) → [`007a3f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a3f40.md) FUN_007a3f40

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007a1684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1684.md) · 呼出先 3件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`007a38dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a38dc.md) · 呼出先 3件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a1d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1ce8.md#insn-007a1d48) · [`007a1dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1ce8.md#insn-007a1dd8) · [`007a1de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1ce8.md#insn-007a1de8)
- 新版 [`007a3fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a3f40.md#insn-007a3fa0) · [`007a4030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a3f40.md#insn-007a4030) · [`007a4040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a3f40.md#insn-007a4040)

~~~diff
- 007a1d48 ["INT_ADD", "register:40f0:8", ["const:7a1d48:8", "const:4:8"]]
- 007a1d48 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007a3fa0 ["INT_ADD", "register:40f0:8", ["const:7a3fa0:8", "const:4:8"]]
+ 007a3fa0 ["CALL", null, ["callee:00c5cae0:8"]]
- 007a1d48 bytes 1edd1294
+ 007a3fa0 bytes d0e21294
- 007a1dd8 ["INT_ADD", "register:40f0:8", ["const:7a1dd8:8", "const:4:8"]]
- 007a1dd8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007a4030 ["INT_ADD", "register:40f0:8", ["const:7a4030:8", "const:4:8"]]
+ 007a4030 ["CALL", null, ["callee:00c5cb00:8"]]
- 007a1dd8 bytes 02dd1294
+ 007a4030 bytes b4e21294
- 007a1de8 ["INT_ADD", "register:40f0:8", ["const:7a1de8:8", "const:4:8"]]
- 007a1de8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007a4040 ["INT_ADD", "register:40f0:8", ["const:7a4040:8", "const:4:8"]]
+ 007a4040 ["CALL", null, ["callee:00c5cb00:8"]]
- 007a1de8 bytes fedc1294
+ 007a4040 bytes b0e21294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8adc3b4fdbbd31779df75a8e47800d94"></a>

### [`007a1e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1e44.md) → [`007a409c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a409c.md) FUN_007a409c

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007a1684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1684.md) · 呼出先 6件 [`007a1f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1f8c.md) [`007a2024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2024.md) [`007a209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a209c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`007a38dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a38dc.md) · 呼出先 6件 [`007a41e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a41e4.md) [`007a427c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a427c.md) [`007a42f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a42f4.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a1ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1e44.md#insn-007a1ea0) · [`007a1ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1e44.md#insn-007a1ee8) · [`007a1f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1e44.md#insn-007a1f4c)
- 新版 [`007a40f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a409c.md#insn-007a40f8) · [`007a4140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a409c.md#insn-007a4140) · [`007a41a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a409c.md#insn-007a41a4)

~~~diff
- 007a1ea0 ["INT_ADD", "register:40f0:8", ["const:7a1ea0:8", "const:4:8"]]
- 007a1ea0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007a40f8 ["INT_ADD", "register:40f0:8", ["const:7a40f8:8", "const:4:8"]]
+ 007a40f8 ["CALL", null, ["callee:00c5cae0:8"]]
- 007a1ea0 bytes c8dc1294
+ 007a40f8 bytes 7ae21294
- 007a1ee8 ["INT_ADD", "register:40f0:8", ["const:7a1ee8:8", "const:4:8"]]
- 007a1ee8 ["CALL", null, ["callee:007a42f4:8"]]
+ 007a4140 ["INT_ADD", "register:40f0:8", ["const:7a4140:8", "const:4:8"]]
+ 007a4140 ["CALL", null, ["callee:007a42f4:8"]]
- 007a1ee8 bytes 6d000094
+ 007a4140 bytes 6d000094
- 007a1f4c ["INT_ADD", "register:40f0:8", ["const:7a1f4c:8", "const:4:8"]]
- 007a1f4c ["CALL", null, ["callee:007a427c:8"]]
+ 007a41a4 ["INT_ADD", "register:40f0:8", ["const:7a41a4:8", "const:4:8"]]
+ 007a41a4 ["CALL", null, ["callee:007a427c:8"]]
- 007a1f4c bytes 36000094
+ 007a41a4 bytes 36000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91924e54f9e3a24f861fd81f1ef4b63c"></a>

### [`007a1f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1f8c.md) → [`007a41e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a41e4.md) FUN_007a41e4

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007a1e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1e44.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`007a409c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a409c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a1ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1f8c.md#insn-007a1ff0) · [`007a2000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1f8c.md#insn-007a2000)
- 新版 [`007a4248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a41e4.md#insn-007a4248) · [`007a4258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a41e4.md#insn-007a4258)

~~~diff
- 007a1ff0 ["INT_ADD", "register:40f0:8", ["const:7a1ff0:8", "const:4:8"]]
- 007a1ff0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007a4248 ["INT_ADD", "register:40f0:8", ["const:7a4248:8", "const:4:8"]]
+ 007a4248 ["CALL", null, ["callee:00c5cb00:8"]]
- 007a1ff0 bytes 7cdc1294
+ 007a4248 bytes 2ee21294
- 007a2000 ["INT_ADD", "register:40f0:8", ["const:7a2000:8", "const:4:8"]]
- 007a2000 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007a4258 ["INT_ADD", "register:40f0:8", ["const:7a4258:8", "const:4:8"]]
+ 007a4258 ["CALL", null, ["callee:00c5cb00:8"]]
- 007a2000 bytes 78dc1294
+ 007a4258 bytes 2ae21294
~~~


<a id="compare-2e1b172a97901bf81f2f7caaad679145"></a>

### [`007a2038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2038.md) → [`007a4290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4290.md) FUN_007a4290

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a2078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2038.md#insn-007a2078) · [`007a2088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2038.md#insn-007a2088)
- 新版 [`007a42d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4290.md#insn-007a42d0) · [`007a42e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4290.md#insn-007a42e0)

~~~diff
- 007a2078 ["INT_ADD", "register:40f0:8", ["const:7a2078:8", "const:4:8"]]
- 007a2078 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007a42d0 ["INT_ADD", "register:40f0:8", ["const:7a42d0:8", "const:4:8"]]
+ 007a42d0 ["CALL", null, ["callee:00c5cb00:8"]]
- 007a2078 bytes 5adc1294
+ 007a42d0 bytes 0ce21294
- 007a2088 ["INT_ADD", "register:40f0:8", ["const:7a2088:8", "const:4:8"]]
- 007a2088 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007a42e0 ["INT_ADD", "register:40f0:8", ["const:7a42e0:8", "const:4:8"]]
+ 007a42e0 ["CALL", null, ["callee:00c5cb00:8"]]
- 007a2088 bytes 56dc1294
+ 007a42e0 bytes 08e21294
~~~


<a id="compare-ceb3f165a808a40ccb86d195586fb1b8"></a>

### [`007a209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a209c.md) → [`007a42f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a42f4.md) FUN_007a42f4

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007a1e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1e44.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`007a409c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a409c.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`005a69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a20fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a209c.md#insn-007a20fc) · [`007a2140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a209c.md#insn-007a2140) · [`007a2158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a209c.md#insn-007a2158)
- 新版 [`007a4354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a42f4.md#insn-007a4354) · [`007a4398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a42f4.md#insn-007a4398) · [`007a43b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a42f4.md#insn-007a43b0)

~~~diff
- 007a20fc ["INT_ADD", "register:40f0:8", ["const:7a20fc:8", "const:4:8"]]
- 007a20fc ["CALL", null, ["callee:0043e0c0:8"]]
+ 007a4354 ["INT_ADD", "register:40f0:8", ["const:7a4354:8", "const:4:8"]]
+ 007a4354 ["CALL", null, ["callee:0043e0c0:8"]]
- 007a20fc bytes 6567f297
+ 007a4354 bytes 5b67f297
- 007a2140 ["INT_ADD", "register:40f0:8", ["const:7a2140:8", "const:4:8"]]
- 007a2140 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007a4398 ["INT_ADD", "register:40f0:8", ["const:7a4398:8", "const:4:8"]]
+ 007a4398 ["CALL", null, ["callee:00c5cae0:8"]]
- 007a2140 bytes 20dc1294
+ 007a4398 bytes d2e11294
- 007a2158 ["INT_ADD", "register:40f0:8", ["const:7a2158:8", "const:4:8"]]
- 007a2158 ["CALL", null, ["callee:00c5cc50:8"]]
+ 007a43b0 ["INT_ADD", "register:40f0:8", ["const:7a43b0:8", "const:4:8"]]
+ 007a43b0 ["CALL", null, ["callee:00c5cc50:8"]]
- 007a2158 bytes 76dc1294
+ 007a43b0 bytes 28e21294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1675279037981ed84977f042a8d91a3"></a>

### [`007a21b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a21b8.md) → [`007a4410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4410.md) FUN_007a4410

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007a05a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a05a8.md) [`007a1514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1514.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`007a2024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2024.md) [`007a23e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a23e0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`007a2800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2800.md) [`007a376c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a376c.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`007a427c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a427c.md) [`007a4638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4638.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a2258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a21b8.md#insn-007a2258) · [`007a2280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a21b8.md#insn-007a2280) · [`007a232c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a21b8.md#insn-007a232c)
- 新版 [`007a44b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4410.md#insn-007a44b0) · [`007a44d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4410.md#insn-007a44d8) · [`007a4584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4410.md#insn-007a4584)

~~~diff
- 007a2258 ["INT_ADD", "register:40f0:8", ["const:7a2258:8", "const:4:8"]]
- 007a2258 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007a44b0 ["INT_ADD", "register:40f0:8", ["const:7a44b0:8", "const:4:8"]]
+ 007a44b0 ["CALL", null, ["callee:00c5cae0:8"]]
- 007a2258 bytes dadb1294
+ 007a44b0 bytes 8ce11294
- 007a2280 ["INT_ADD", "register:40f0:8", ["const:7a2280:8", "const:4:8"]]
- 007a2280 ["CALL", null, ["callee:007a4638:8"]]
+ 007a44d8 ["INT_ADD", "register:40f0:8", ["const:7a44d8:8", "const:4:8"]]
+ 007a44d8 ["CALL", null, ["callee:007a4638:8"]]
- 007a2280 bytes 58000094
+ 007a44d8 bytes 58000094
- 007a232c ["INT_ADD", "register:40f0:8", ["const:7a232c:8", "const:4:8"]]
- 007a232c ["CALL", null, ["callee:00c5cb00:8"]]
+ 007a4584 ["INT_ADD", "register:40f0:8", ["const:7a4584:8", "const:4:8"]]
+ 007a4584 ["CALL", null, ["callee:00c5cb00:8"]]
- 007a232c bytes addb1294
+ 007a4584 bytes 5fe11294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d3c32e56f9160d5dc4f2403a6db5ffde"></a>

### [`007a23e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a23e0.md) → [`007a4638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4638.md) FUN_007a4638

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`007a05a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a05a8.md) [`007a1514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1514.md) [`007a21b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a21b8.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`007a2800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2800.md) [`007a376c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a376c.md) [`007a4410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4410.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`005a69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a2440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a23e0.md#insn-007a2440) · [`007a2484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a23e0.md#insn-007a2484) · [`007a249c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a23e0.md#insn-007a249c)
- 新版 [`007a4698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4638.md#insn-007a4698) · [`007a46dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4638.md#insn-007a46dc) · [`007a46f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4638.md#insn-007a46f4)

~~~diff
- 007a2440 ["INT_ADD", "register:40f0:8", ["const:7a2440:8", "const:4:8"]]
- 007a2440 ["CALL", null, ["callee:0043e0c0:8"]]
+ 007a4698 ["INT_ADD", "register:40f0:8", ["const:7a4698:8", "const:4:8"]]
+ 007a4698 ["CALL", null, ["callee:0043e0c0:8"]]
- 007a2440 bytes 9466f297
+ 007a4698 bytes 8a66f297
- 007a2484 ["INT_ADD", "register:40f0:8", ["const:7a2484:8", "const:4:8"]]
- 007a2484 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007a46dc ["INT_ADD", "register:40f0:8", ["const:7a46dc:8", "const:4:8"]]
+ 007a46dc ["CALL", null, ["callee:00c5cae0:8"]]
- 007a2484 bytes 4fdb1294
+ 007a46dc bytes 01e11294
- 007a249c ["INT_ADD", "register:40f0:8", ["const:7a249c:8", "const:4:8"]]
- 007a249c ["CALL", null, ["callee:00c5cc50:8"]]
+ 007a46f4 ["INT_ADD", "register:40f0:8", ["const:7a46f4:8", "const:4:8"]]
+ 007a46f4 ["CALL", null, ["callee:00c5cc50:8"]]
- 007a249c bytes a5db1294
+ 007a46f4 bytes 57e11294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1aa52e829046baa10cb0d278db89f121"></a>

### [`007a24fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a24fc.md) → [`007a4754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4754.md) FUN_007a4754

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a2538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a24fc.md#insn-007a2538) · [`007a2548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a24fc.md#insn-007a2548)
- 新版 [`007a4790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4754.md#insn-007a4790) · [`007a47a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4754.md#insn-007a47a0)

~~~diff
- 007a2538 ["INT_ADD", "register:40f0:8", ["const:7a2538:8", "const:4:8"]]
- 007a2538 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007a4790 ["INT_ADD", "register:40f0:8", ["const:7a4790:8", "const:4:8"]]
+ 007a4790 ["CALL", null, ["callee:00c5cb00:8"]]
- 007a2538 bytes 2adb1294
+ 007a4790 bytes dce01294
- 007a2548 ["INT_ADD", "register:40f0:8", ["const:7a2548:8", "const:4:8"]]
- 007a2548 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007a47a0 ["INT_ADD", "register:40f0:8", ["const:7a47a0:8", "const:4:8"]]
+ 007a47a0 ["CALL", null, ["callee:00c5cb00:8"]]
- 007a2548 bytes 26db1294
+ 007a47a0 bytes d8e01294
~~~


<a id="compare-fe9b8aafe82b7a11f57f4a4de6b18262"></a>

### [`007ab8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab8f0.md) → [`007adb4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007adb4c.md) FUN_007adb4c

採用 · 移動量 `+0x225c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`008496d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008496d0.md) [`00852660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852660.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084be18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084be18.md) [`00854dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854dc0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007ab914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab8f0.md#insn-007ab914) · [`007ab930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab8f0.md#insn-007ab930) · [`007ab940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab8f0.md#insn-007ab940)
- 新版 [`007adb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007adb4c.md#insn-007adb70) · [`007adb8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007adb4c.md#insn-007adb8c) · [`007adb9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007adb4c.md#insn-007adb9c)

~~~diff
- 007ab914 ["COPY", "register:0:8", ["register:4040:8"]]
- 007ab914 ["INT_ADD", "register:40f0:8", ["const:7ab914:8", "const:4:8"]]
- 007ab914 ["CALLIND", null, ["register:0:8"]]
+ 007adb70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007adb70 ["INT_ADD", "register:40f0:8", ["const:7adb70:8", "const:4:8"]]
+ 007adb70 ["CALLIND", null, ["register:0:8"]]
- 007ab914 bytes 00013fd6
+ 007adb70 bytes 00013fd6
- 007ab930 ["INT_ADD", "register:40f0:8", ["const:7ab930:8", "const:4:8"]]
- 007ab930 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007adb8c ["INT_ADD", "register:40f0:8", ["const:7adb8c:8", "const:4:8"]]
+ 007adb8c ["CALL", null, ["callee:00c5cb00:8"]]
- 007ab930 bytes 2cb61294
+ 007adb8c bytes ddbb1294
- 007ab940 ["INT_ADD", "register:40f0:8", ["const:7ab940:8", "const:4:8"]]
- 007ab940 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007adb9c ["INT_ADD", "register:40f0:8", ["const:7adb9c:8", "const:4:8"]]
+ 007adb9c ["CALL", null, ["callee:00c5cb00:8"]]
- 007ab940 bytes 28b61294
+ 007adb9c bytes d9bb1294
~~~


<a id="compare-820b357a3defb8e1ff1b4882b3c2abec"></a>

### [`007afca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007afca8.md) → [`007b2b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b2b48.md) FUN_007b2b48

採用 · 移動量 `+0x2ea0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007aea00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007aea00.md) [`007afca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007afca8.md) · 呼出先 2件 [`007afca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007afca8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`007b1038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b1/007b1038.md) [`007b2b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b2b48.md) · 呼出先 2件 [`007b2b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b2b48.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007afcc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007afca8.md#insn-007afcc8) · [`007afcd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007afca8.md#insn-007afcd4)
- 新版 [`007b2b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b2b48.md#insn-007b2b68) · [`007b2b74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b2b48.md#insn-007b2b74)

~~~diff
- 007afcc8 ["INT_ADD", "register:40f0:8", ["const:7afcc8:8", "const:4:8"]]
- 007afcc8 ["CALL", null, ["local:b0:8"]]
+ 007b2b68 ["INT_ADD", "register:40f0:8", ["const:7b2b68:8", "const:4:8"]]
+ 007b2b68 ["CALL", null, ["local:b0:8"]]
- 007afcc8 bytes f8ffff97
+ 007b2b68 bytes f8ffff97
- 007afcd4 ["INT_ADD", "register:40f0:8", ["const:7afcd4:8", "const:4:8"]]
- 007afcd4 ["CALL", null, ["local:b0:8"]]
+ 007b2b74 ["INT_ADD", "register:40f0:8", ["const:7b2b74:8", "const:4:8"]]
+ 007b2b74 ["CALL", null, ["local:b0:8"]]
- 007afcd4 bytes f5ffff97
+ 007b2b74 bytes f5ffff97
~~~


<a id="compare-1875e298539908883ba8d0b3406fb752"></a>

### [`007b0088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0088.md) → [`007b2f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b2f28.md) FUN_007b2f28

採用 · 移動量 `+0x2ea0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007b00c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0088.md#insn-007b00c0) · [`007b00e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0088.md#insn-007b00e0) · [`007b00f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0088.md#insn-007b00f0)
- 新版 [`007b2f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b2f28.md#insn-007b2f60) · [`007b2f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b2f28.md#insn-007b2f80) · [`007b2f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b2f28.md#insn-007b2f90)

~~~diff
- 007b00c0 ["INT_ADD", "register:40f0:8", ["const:7b00c0:8", "const:4:8"]]
- 007b00c0 ["CALL", null, ["callee:00c58920:8"]]
+ 007b2f60 ["INT_ADD", "register:40f0:8", ["const:7b2f60:8", "const:4:8"]]
+ 007b2f60 ["CALL", null, ["callee:00c58920:8"]]
- 007b00c0 bytes cc931294
+ 007b2f60 bytes 70961294
- 007b00e0 ["COPY", "register:0:8", ["register:4040:8"]]
- 007b00e0 ["INT_ADD", "register:40f0:8", ["const:7b00e0:8", "const:4:8"]]
- 007b00e0 ["CALLIND", null, ["register:0:8"]]
+ 007b2f80 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007b2f80 ["INT_ADD", "register:40f0:8", ["const:7b2f80:8", "const:4:8"]]
+ 007b2f80 ["CALLIND", null, ["register:0:8"]]
- 007b00e0 bytes 00013fd6
+ 007b2f80 bytes 00013fd6
- 007b00f0 ["INT_ADD", "register:40f0:8", ["const:7b00f0:8", "const:4:8"]]
- 007b00f0 ["CALL", null, ["callee:00c58950:8"]]
+ 007b2f90 ["INT_ADD", "register:40f0:8", ["const:7b2f90:8", "const:4:8"]]
+ 007b2f90 ["CALL", null, ["callee:00c58950:8"]]
- 007b00f0 bytes cc931294
+ 007b2f90 bytes 70961294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1b1daff880ecd132b9e9df13110714c1"></a>

### [`007b0198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0198.md) → [`007b3038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b3/007b3038.md) FUN_007b3038

採用 · 移動量 `+0x2ea0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007b01b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0198.md#insn-007b01b4) · [`007b01d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0198.md#insn-007b01d4)
- 新版 [`007b3054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b3/007b3038.md#insn-007b3054) · [`007b3074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b3/007b3038.md#insn-007b3074)

~~~diff
- 007b01b4 ["INT_ADD", "register:40f0:8", ["const:7b01b4:8", "const:4:8"]]
- 007b01b4 ["CALL", null, ["callee:00c58950:8"]]
+ 007b3054 ["INT_ADD", "register:40f0:8", ["const:7b3054:8", "const:4:8"]]
+ 007b3054 ["CALL", null, ["callee:00c58950:8"]]
- 007b01b4 bytes 9b931294
+ 007b3054 bytes 3f961294
- 007b01d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 007b01d4 ["INT_ADD", "register:40f0:8", ["const:7b01d4:8", "const:4:8"]]
- 007b01d4 ["CALLIND", null, ["register:0:8"]]
+ 007b3074 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007b3074 ["INT_ADD", "register:40f0:8", ["const:7b3074:8", "const:4:8"]]
+ 007b3074 ["CALLIND", null, ["register:0:8"]]
- 007b01d4 bytes 00013fd6
+ 007b3074 bytes 00013fd6
~~~


<a id="compare-508785c91e69c166c152effbcaceb3e3"></a>

### [`007b040c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b040c.md) → [`007b32ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b3/007b32ac.md) FUN_007b32ac

採用 · 移動量 `+0x2ea0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007b0428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b040c.md#insn-007b0428)
- 新版 [`007b32c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b3/007b32ac.md#insn-007b32c8)

~~~diff
- 007b0428 ["INT_ADD", "register:40f0:8", ["const:7b0428:8", "const:4:8"]]
- 007b0428 ["CALL", null, ["callee:0045c314:8"]]
+ 007b32c8 ["INT_ADD", "register:40f0:8", ["const:7b32c8:8", "const:4:8"]]
+ 007b32c8 ["CALL", null, ["callee:0045c314:8"]]
- 007b0428 bytes 2fa7f297
+ 007b32c8 bytes 13a4f297
~~~


<a id="compare-62bd93fd4e897dbe52975a02513125b9"></a>

### [`007b07f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b07f0.md) → [`007b3690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b3/007b3690.md) FUN_007b3690

採用 · 移動量 `+0x2ea0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007b080c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b07f0.md#insn-007b080c)
- 新版 [`007b36ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b3/007b3690.md#insn-007b36ac)

~~~diff
- 007b080c ["INT_ADD", "register:40f0:8", ["const:7b080c:8", "const:4:8"]]
- 007b080c ["CALL", null, ["callee:0045c314:8"]]
+ 007b36ac ["INT_ADD", "register:40f0:8", ["const:7b36ac:8", "const:4:8"]]
+ 007b36ac ["CALL", null, ["callee:0045c314:8"]]
- 007b080c bytes 36a6f297
+ 007b36ac bytes 1aa3f297
~~~


<a id="compare-ea666c7dba8022f54f96e0116ffb8e80"></a>

### [`007b0e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0e44.md) → [`007b3ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b3/007b3ce4.md) FUN_007b3ce4

採用 · 移動量 `+0x2ea0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007ae4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007ae4dc.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`007b0b14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b0/007b0b14.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007b0e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0e44.md#insn-007b0e80)
- 新版 [`007b3d20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b3/007b3ce4.md#insn-007b3d20)

~~~diff
- 007b0e80 ["COPY", "register:0:8", ["register:4040:8"]]
- 007b0e80 ["INT_ADD", "register:40f0:8", ["const:7b0e80:8", "const:4:8"]]
- 007b0e80 ["CALLIND", null, ["register:0:8"]]
+ 007b3d20 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007b3d20 ["INT_ADD", "register:40f0:8", ["const:7b3d20:8", "const:4:8"]]
+ 007b3d20 ["CALLIND", null, ["register:0:8"]]
- 007b0e80 bytes 00013fd6
+ 007b3d20 bytes 00013fd6
~~~


<a id="compare-7fdae298812fd08e717d82bf6286e6e6"></a>

### [`007b0e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0e94.md) → [`007b3d34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b3/007b3d34.md) FUN_007b3d34

採用 · 移動量 `+0x2ea0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007b0eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0e94.md#insn-007b0eb0)
- 新版 [`007b3d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b3/007b3d34.md#insn-007b3d50)

~~~diff
- 007b0eb0 ["INT_ADD", "register:40f0:8", ["const:7b0eb0:8", "const:4:8"]]
- 007b0eb0 ["CALL", null, ["callee:0045c314:8"]]
+ 007b3d50 ["INT_ADD", "register:40f0:8", ["const:7b3d50:8", "const:4:8"]]
+ 007b3d50 ["CALL", null, ["callee:0045c314:8"]]
- 007b0eb0 bytes 8da4f297
+ 007b3d50 bytes 71a1f297
~~~


<a id="compare-31d916d2c0384b3d0f4c460c230d1dc3"></a>

### [`007b10b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b10b0.md) → [`007b3f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b3/007b3f50.md) FUN_007b3f50

採用 · 移動量 `+0x2ea0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007ae4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007ae4dc.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`007b0b14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b0/007b0b14.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007b10ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b10b0.md#insn-007b10ec)
- 新版 [`007b3f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b3/007b3f50.md#insn-007b3f8c)

~~~diff
- 007b10ec ["COPY", "register:0:8", ["register:4040:8"]]
- 007b10ec ["INT_ADD", "register:40f0:8", ["const:7b10ec:8", "const:4:8"]]
- 007b10ec ["CALLIND", null, ["register:0:8"]]
+ 007b3f8c ["COPY", "register:0:8", ["register:4040:8"]]
+ 007b3f8c ["INT_ADD", "register:40f0:8", ["const:7b3f8c:8", "const:4:8"]]
+ 007b3f8c ["CALLIND", null, ["register:0:8"]]
- 007b10ec bytes 00013fd6
+ 007b3f8c bytes 00013fd6
~~~


<a id="compare-9afdf82fbebc41430b547e133413cae7"></a>

### [`007b1100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b1100.md) → [`007b3fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b3/007b3fa0.md) FUN_007b3fa0

採用 · 移動量 `+0x2ea0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007b111c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b1100.md#insn-007b111c)
- 新版 [`007b3fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b3/007b3fa0.md#insn-007b3fbc)

~~~diff
- 007b111c ["INT_ADD", "register:40f0:8", ["const:7b111c:8", "const:4:8"]]
- 007b111c ["CALL", null, ["callee:0045c314:8"]]
+ 007b3fbc ["INT_ADD", "register:40f0:8", ["const:7b3fbc:8", "const:4:8"]]
+ 007b3fbc ["CALL", null, ["callee:0045c314:8"]]
- 007b111c bytes f2a3f297
+ 007b3fbc bytes d6a0f297
~~~


<a id="compare-ca3bfbed2b6766a04e56516a3c595788"></a>

### [`007b1538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b1538.md) → [`007b43d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b4/007b43d8.md) FUN_007b43d8

採用 · 移動量 `+0x2ea0` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007ab968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab968.md) · 呼出先 1件 [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md)
- 新版 呼出元 1件 [`007adbc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007adbc4.md) · 呼出先 1件 [`00482898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482898.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007b1550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b1538.md#insn-007b1550) · [`007b1560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b1538.md#insn-007b1560) · [`007b1570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b1538.md#insn-007b1570)
- 新版 [`007b43f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b4/007b43d8.md#insn-007b43f0) · [`007b4400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b4/007b43d8.md#insn-007b4400) · [`007b4410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b4/007b43d8.md#insn-007b4410)

~~~diff
- 007b1550 ["INT_ADD", "register:40f0:8", ["const:7b1550:8", "const:4:8"]]
- 007b1550 ["CALL", null, ["callee:00482898:8"]]
+ 007b43f0 ["INT_ADD", "register:40f0:8", ["const:7b43f0:8", "const:4:8"]]
+ 007b43f0 ["CALL", null, ["callee:00482898:8"]]
- 007b1550 bytes 463cf397
+ 007b43f0 bytes 2a39f397
- 007b1560 ["INT_ADD", "register:40f0:8", ["const:7b1560:8", "const:4:8"]]
- 007b1560 ["CALL", null, ["callee:00482898:8"]]
+ 007b4400 ["INT_ADD", "register:40f0:8", ["const:7b4400:8", "const:4:8"]]
+ 007b4400 ["CALL", null, ["callee:00482898:8"]]
- 007b1560 bytes 423cf397
+ 007b4400 bytes 2639f397
- 007b1570 ["INT_ADD", "register:40f0:8", ["const:7b1570:8", "const:4:8"]]
- 007b1570 ["CALL", null, ["callee:00482898:8"]]
+ 007b4410 ["INT_ADD", "register:40f0:8", ["const:7b4410:8", "const:4:8"]]
+ 007b4410 ["CALL", null, ["callee:00482898:8"]]
- 007b1570 bytes 3e3cf397
+ 007b4410 bytes 2239f397
~~~


<a id="compare-81077139ac89e2ba0556c9adf7feb73e"></a>

### [`007b1928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b1928.md) → [`007b47c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b4/007b47c8.md) FUN_007b47c8

採用 · 移動量 `+0x2ea0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007afabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007afabc.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`007aeef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007aeef4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`007b295c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b295c.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`007b152c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b1/007b152c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007b19a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b1928.md#insn-007b19a4) · [`007b19d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b1928.md#insn-007b19d0) · [`007b19e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b1928.md#insn-007b19e4)
- 新版 [`007b4844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b4/007b47c8.md#insn-007b4844) · [`007b4870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b4/007b47c8.md#insn-007b4870) · [`007b4884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b4/007b47c8.md#insn-007b4884)

~~~diff
- 007b19a4 ["INT_ADD", "register:40f0:8", ["const:7b19a4:8", "const:4:8"]]
- 007b19a4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007b4844 ["INT_ADD", "register:40f0:8", ["const:7b4844:8", "const:4:8"]]
+ 007b4844 ["CALL", null, ["callee:00c5cae0:8"]]
- 007b19a4 bytes 079e1294
+ 007b4844 bytes a7a01294
- 007b19d0 ["INT_ADD", "register:40f0:8", ["const:7b19d0:8", "const:4:8"]]
- 007b19d0 ["CALL", null, ["callee:00c5cc50:8"]]
+ 007b4870 ["INT_ADD", "register:40f0:8", ["const:7b4870:8", "const:4:8"]]
+ 007b4870 ["CALL", null, ["callee:00c5cc50:8"]]
- 007b19d0 bytes 589e1294
+ 007b4870 bytes f8a01294
- 007b19e4 ["INT_ADD", "register:40f0:8", ["const:7b19e4:8", "const:4:8"]]
- 007b19e4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007b4884 ["INT_ADD", "register:40f0:8", ["const:7b4884:8", "const:4:8"]]
+ 007b4884 ["CALL", null, ["callee:00c5cb00:8"]]
- 007b19e4 bytes ff9d1294
+ 007b4884 bytes 9fa01294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ad99804cd3fdc67f5d928d9aeeb88af"></a>

### [`007b1a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b1a10.md) → [`007b48b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b4/007b48b0.md) FUN_007b48b0

採用 · 移動量 `+0x2ea0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007af974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007af974.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`007b2814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b2814.md) · 呼出先 1件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007b1a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b1a10.md#insn-007b1a9c)
- 新版 [`007b493c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b4/007b48b0.md#insn-007b493c)

~~~diff
- 007b1a9c ["INT_ADD", "register:40f0:8", ["const:7b1a9c:8", "const:4:8"]]
- 007b1a9c ["CALL", null, ["callee:00c5cb90:8"]]
+ 007b493c ["INT_ADD", "register:40f0:8", ["const:7b493c:8", "const:4:8"]]
+ 007b493c ["CALL", null, ["callee:00c5cb90:8"]]
- 007b1a9c bytes f59d1294
+ 007b493c bytes 95a01294
~~~


<a id="compare-d3a7ba22b3e0ce78bc4d340894fca336"></a>

### [`007bcb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bcb08.md) → [`007bf9a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007bf/007bf9a8.md) FUN_007bf9a8

採用 · 移動量 `+0x2ea0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 3件 [`007c19e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c19e0.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`007e2848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e2/007e2848.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007bcb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bcb08.md#insn-007bcb70) · [`007bcbc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bcb08.md#insn-007bcbc8)
- 新版 [`007bfa10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007bf/007bf9a8.md#insn-007bfa10) · [`007bfa68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007bf/007bf9a8.md#insn-007bfa68)

~~~diff
- 007bcb70 ["INT_ADD", "register:40f0:8", ["const:7bcb70:8", "const:4:8"]]
- 007bcb70 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007bfa10 ["INT_ADD", "register:40f0:8", ["const:7bfa10:8", "const:4:8"]]
+ 007bfa10 ["CALL", null, ["callee:00c5cae0:8"]]
- 007bcb70 bytes 94711294
+ 007bfa10 bytes 34741294
- 007bcbc8 ["INT_ADD", "register:40f0:8", ["const:7bcbc8:8", "const:4:8"]]
- 007bcbc8 ["CALL", null, ["callee:0043e144:8"]]
+ 007bfa68 ["INT_ADD", "register:40f0:8", ["const:7bfa68:8", "const:4:8"]]
+ 007bfa68 ["CALL", null, ["callee:0043e144:8"]]
- 007bcbc8 bytes d3fcf197
+ 007bfa68 bytes b7f9f197
~~~


<a id="compare-fd690813997bb249d405f46fd4ee1cc1"></a>

### [`007bcbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bcbf0.md) → [`007bfa90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007bf/007bfa90.md) FUN_007bfa90

採用 · 移動量 `+0x2ea0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007b1b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b1b14.md) [`00a54118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a54/00a54118.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`007f1d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f1/007f1d94.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`007b49b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b4/007b49b4.md) [`00a57298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a57/00a57298.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`007f4404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007f4/007f4404.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007bcc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bcbf0.md#insn-007bcc50) · [`007bcc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bcbf0.md#insn-007bcc60) · [`007bcc94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bcbf0.md#insn-007bcc94)
- 新版 [`007bfaf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007bf/007bfa90.md#insn-007bfaf0) · [`007bfb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007bf/007bfa90.md#insn-007bfb00) · [`007bfb34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007bf/007bfa90.md#insn-007bfb34)

~~~diff
- 007bcc50 ["INT_ADD", "register:40f0:8", ["const:7bcc50:8", "const:4:8"]]
- 007bcc50 ["CALL", null, ["callee:0043e0c0:8"]]
+ 007bfaf0 ["INT_ADD", "register:40f0:8", ["const:7bfaf0:8", "const:4:8"]]
+ 007bfaf0 ["CALL", null, ["callee:0043e0c0:8"]]
- 007bcc50 bytes 90fcf197
+ 007bfaf0 bytes 74f9f197
- 007bcc60 ["INT_ADD", "register:40f0:8", ["const:7bcc60:8", "const:4:8"]]
- 007bcc60 ["CALL", null, ["callee:0043e0c0:8"]]
+ 007bfb00 ["INT_ADD", "register:40f0:8", ["const:7bfb00:8", "const:4:8"]]
+ 007bfb00 ["CALL", null, ["callee:0043e0c0:8"]]
- 007bcc60 bytes 8cfcf197
+ 007bfb00 bytes 70f9f197
- 007bcc94 ["INT_ADD", "register:40f0:8", ["const:7bcc94:8", "const:4:8"]]
- 007bcc94 ["CALL", null, ["callee:007f4404:8"]]
+ 007bfb34 ["INT_ADD", "register:40f0:8", ["const:7bfb34:8", "const:4:8"]]
+ 007bfb34 ["CALL", null, ["callee:007f4404:8"]]
- 007bcc94 bytes 40d40094
+ 007bfb34 bytes 34d20094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e7acb46f787b8bdcce18a9974ddc5de4"></a>

### [`007be904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be904.md) → [`007c17a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c17a4.md) FUN_007c17a4

採用 · 移動量 `+0x2ea0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007be93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be904.md#insn-007be93c) · [`007be950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be904.md#insn-007be950) · [`007be958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be904.md#insn-007be958)
- 新版 [`007c17dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c17a4.md#insn-007c17dc) · [`007c17f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c17a4.md#insn-007c17f0) · [`007c17f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c17a4.md#insn-007c17f8)

~~~diff
- 007be93c ["INT_ADD", "register:40f0:8", ["const:7be93c:8", "const:4:8"]]
- 007be93c ["CALL", null, ["callee:00c58950:8"]]
+ 007c17dc ["INT_ADD", "register:40f0:8", ["const:7c17dc:8", "const:4:8"]]
+ 007c17dc ["CALL", null, ["callee:00c58950:8"]]
- 007be93c bytes b9591294
+ 007c17dc bytes 5d5c1294
- 007be950 ["COPY", "register:0:8", ["register:4040:8"]]
- 007be950 ["INT_ADD", "register:40f0:8", ["const:7be950:8", "const:4:8"]]
- 007be950 ["CALLIND", null, ["register:0:8"]]
+ 007c17f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007c17f0 ["INT_ADD", "register:40f0:8", ["const:7c17f0:8", "const:4:8"]]
+ 007c17f0 ["CALLIND", null, ["register:0:8"]]
- 007be950 bytes 00013fd6
+ 007c17f0 bytes 00013fd6
- 007be958 ["INT_ADD", "register:40f0:8", ["const:7be958:8", "const:4:8"]]
- 007be958 ["CALL", null, ["callee:00c5cad0:8"]]
+ 007c17f8 ["INT_ADD", "register:40f0:8", ["const:7c17f8:8", "const:4:8"]]
+ 007c17f8 ["CALL", null, ["callee:00c5cad0:8"]]
- 007be958 bytes 166a1294
+ 007c17f8 bytes b66c1294
~~~


<a id="compare-8ac4ea7fdccda3cc5a842eb6a159c00c"></a>

### [`007be970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be970.md) → [`007c1810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c1810.md) FUN_007c1810

採用 · 移動量 `+0x2ea0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007be9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be970.md#insn-007be9a8) · [`007be9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be970.md#insn-007be9bc) · [`007be9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be970.md#insn-007be9c4)
- 新版 [`007c1848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c1810.md#insn-007c1848) · [`007c185c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c1810.md#insn-007c185c) · [`007c1864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c1810.md#insn-007c1864)

~~~diff
- 007be9a8 ["INT_ADD", "register:40f0:8", ["const:7be9a8:8", "const:4:8"]]
- 007be9a8 ["CALL", null, ["callee:00c58950:8"]]
+ 007c1848 ["INT_ADD", "register:40f0:8", ["const:7c1848:8", "const:4:8"]]
+ 007c1848 ["CALL", null, ["callee:00c58950:8"]]
- 007be9a8 bytes 9e591294
+ 007c1848 bytes 425c1294
- 007be9bc ["COPY", "register:0:8", ["register:4040:8"]]
- 007be9bc ["INT_ADD", "register:40f0:8", ["const:7be9bc:8", "const:4:8"]]
- 007be9bc ["CALLIND", null, ["register:0:8"]]
+ 007c185c ["COPY", "register:0:8", ["register:4040:8"]]
+ 007c185c ["INT_ADD", "register:40f0:8", ["const:7c185c:8", "const:4:8"]]
+ 007c185c ["CALLIND", null, ["register:0:8"]]
- 007be9bc bytes 00013fd6
+ 007c185c bytes 00013fd6
- 007be9c4 ["INT_ADD", "register:40f0:8", ["const:7be9c4:8", "const:4:8"]]
- 007be9c4 ["CALL", null, ["callee:00c5cad0:8"]]
+ 007c1864 ["INT_ADD", "register:40f0:8", ["const:7c1864:8", "const:4:8"]]
+ 007c1864 ["CALL", null, ["callee:00c5cad0:8"]]
- 007be9c4 bytes fb691294
+ 007c1864 bytes 9b6c1294
~~~


<a id="compare-b40e1483f56d12d2c6d4a06cfae5e018"></a>

### [`007be9dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be9dc.md) → [`007c187c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c187c.md) FUN_007c187c

採用 · 移動量 `+0x2ea0` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007be9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be9dc.md#insn-007be9f8) · [`007bea18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be9dc.md#insn-007bea18)
- 新版 [`007c1898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c187c.md#insn-007c1898) · [`007c18b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c187c.md#insn-007c18b8)

~~~diff
- 007be9f8 ["INT_ADD", "register:40f0:8", ["const:7be9f8:8", "const:4:8"]]
- 007be9f8 ["CALL", null, ["callee:00c58950:8"]]
+ 007c1898 ["INT_ADD", "register:40f0:8", ["const:7c1898:8", "const:4:8"]]
+ 007c1898 ["CALL", null, ["callee:00c58950:8"]]
- 007be9f8 bytes 8a591294
+ 007c1898 bytes 2e5c1294
- 007bea18 ["COPY", "register:0:8", ["register:4040:8"]]
- 007bea18 ["INT_ADD", "register:40f0:8", ["const:7bea18:8", "const:4:8"]]
- 007bea18 ["CALLIND", null, ["register:0:8"]]
+ 007c18b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007c18b8 ["INT_ADD", "register:40f0:8", ["const:7c18b8:8", "const:4:8"]]
+ 007c18b8 ["CALLIND", null, ["register:0:8"]]
- 007bea18 bytes 00013fd6
+ 007c18b8 bytes 00013fd6
~~~


<a id="compare-e1ab0e4acd0f2a587914d0ab90a35d61"></a>

### [`007c8f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007c8/007c8f64.md) → [`007cbdd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007cb/007cbdd0.md) FUN_007cbdd0

採用 · 移動量 `+0x2e6c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 1件 [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) · 呼出先 5件 [`007f2fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f2/007f2fb4.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`007c19e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c19e0.md) · 呼出先 5件 [`007f5624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007f5/007f5624.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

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
      "definition_site": "007cbdfc",
      "incomplete_value": true,
      "site": "007cbe00",
      "value": [
        "live",
        "register:40a8:8"
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`007c8f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007c8/007c8f64.md#insn-007c8f94) · [`007c8fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007c8/007c8f64.md#insn-007c8fac) · [`007c8fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007c8/007c8f64.md#insn-007c8fc8)
- 新版 [`007cbe00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007cb/007cbdd0.md#insn-007cbe00) · [`007cbe18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007cb/007cbdd0.md#insn-007cbe18) · [`007cbe34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007cb/007cbdd0.md#insn-007cbe34)

~~~diff
- 007c8f94 ["INT_ADD", "register:40f0:8", ["const:7c8f94:8", "const:4:8"]]
- 007c8f94 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007cbe00 ["INT_ADD", "register:40f0:8", ["const:7cbe00:8", "const:4:8"]]
+ 007cbe00 ["CALL", null, ["callee:00c5cae0:8"]]
- 007c8f94 bytes 8b401294
+ 007cbe00 bytes 38431294
- 007c8fac ["INT_ADD", "register:40f0:8", ["const:7c8fac:8", "const:4:8"]]
- 007c8fac ["CALL", null, ["callee:00c5cc50:8"]]
+ 007cbe18 ["INT_ADD", "register:40f0:8", ["const:7cbe18:8", "const:4:8"]]
+ 007cbe18 ["CALL", null, ["callee:00c5cc50:8"]]
- 007c8fac bytes e1401294
+ 007cbe18 bytes 8e431294
- 007c8fc8 ["INT_ADD", "register:40f0:8", ["const:7c8fc8:8", "const:4:8"]]
- 007c8fc8 ["CALL", null, ["callee:007f5624:8"]]
+ 007cbe34 ["INT_ADD", "register:40f0:8", ["const:7cbe34:8", "const:4:8"]]
+ 007cbe34 ["CALL", null, ["callee:007f5624:8"]]
- 007c8fc8 bytes fba70094
+ 007cbe34 bytes fca50094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d3302ef3cc9792cd48885654970f8d1"></a>

### [`007de034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de034.md) → [`007e0698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e0698.md) FUN_007e0698

採用 · 移動量 `+0x2664` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007de050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de034.md#insn-007de050) · [`007de070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de034.md#insn-007de070)
- 新版 [`007e06b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e0698.md#insn-007e06b4) · [`007e06d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e0698.md#insn-007e06d4)

~~~diff
- 007de050 ["INT_ADD", "register:40f0:8", ["const:7de050:8", "const:4:8"]]
- 007de050 ["CALL", null, ["callee:00c58950:8"]]
+ 007e06b4 ["INT_ADD", "register:40f0:8", ["const:7e06b4:8", "const:4:8"]]
+ 007e06b4 ["CALL", null, ["callee:00c58950:8"]]
- 007de050 bytes f4db1194
+ 007e06b4 bytes a7e01194
- 007de070 ["COPY", "register:0:8", ["register:4040:8"]]
- 007de070 ["INT_ADD", "register:40f0:8", ["const:7de070:8", "const:4:8"]]
- 007de070 ["CALLIND", null, ["register:0:8"]]
+ 007e06d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007e06d4 ["INT_ADD", "register:40f0:8", ["const:7e06d4:8", "const:4:8"]]
+ 007e06d4 ["CALLIND", null, ["register:0:8"]]
- 007de070 bytes 00013fd6
+ 007e06d4 bytes 00013fd6
~~~


<a id="compare-5b09b3608e328516774b391084f8d313"></a>

### [`007de084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de084.md) → [`007e06e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e06e8.md) FUN_007e06e8

採用 · 移動量 `+0x2664` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`00916198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00916/00916198.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 2件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`00918948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00918/00918948.md) · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007de0a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de084.md#insn-007de0a8) · [`007de0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de084.md#insn-007de0f0) · [`007de110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de084.md#insn-007de110)
- 新版 [`007e070c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e06e8.md#insn-007e070c) · [`007e0754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e06e8.md#insn-007e0754) · [`007e0774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e06e8.md#insn-007e0774)

~~~diff
- 007de0a8 ["INT_ADD", "register:40f0:8", ["const:7de0a8:8", "const:4:8"]]
- 007de0a8 ["CALL", null, ["callee:00c5cc30:8"]]
+ 007e070c ["INT_ADD", "register:40f0:8", ["const:7e070c:8", "const:4:8"]]
+ 007e070c ["CALL", null, ["callee:00c5cc30:8"]]
- 007de0a8 bytes 9aec1194
+ 007e070c bytes 49f11194
- 007de0f0 ["INT_ADD", "register:40f0:8", ["const:7de0f0:8", "const:4:8"]]
- 007de0f0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007e0754 ["INT_ADD", "register:40f0:8", ["const:7e0754:8", "const:4:8"]]
+ 007e0754 ["CALL", null, ["callee:00c5cae0:8"]]
- 007de0f0 bytes 34ec1194
+ 007e0754 bytes e3f01194
- 007de110 ["INT_ADD", "register:40f0:8", ["const:7de110:8", "const:4:8"]]
- 007de110 ["CALL", null, ["callee:00c5cb90:8"]]
+ 007e0774 ["INT_ADD", "register:40f0:8", ["const:7e0774:8", "const:4:8"]]
+ 007e0774 ["CALL", null, ["callee:00c5cb90:8"]]
- 007de110 bytes 58ec1194
+ 007e0774 bytes 07f11194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee14609e63993d54ca0f97611b2c1877"></a>

### [`007de1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de1f4.md) → [`007e0858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e0858.md) FUN_007e0858

採用 · 移動量 `+0x2664` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007de218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de1f4.md#insn-007de218) · [`007de260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de1f4.md#insn-007de260) · [`007de280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de1f4.md#insn-007de280)
- 新版 [`007e087c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e0858.md#insn-007e087c) · [`007e08c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e0858.md#insn-007e08c4) · [`007e08e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e0858.md#insn-007e08e4)

~~~diff
- 007de218 ["INT_ADD", "register:40f0:8", ["const:7de218:8", "const:4:8"]]
- 007de218 ["CALL", null, ["callee:00c5cc30:8"]]
+ 007e087c ["INT_ADD", "register:40f0:8", ["const:7e087c:8", "const:4:8"]]
+ 007e087c ["CALL", null, ["callee:00c5cc30:8"]]
- 007de218 bytes 3eec1194
+ 007e087c bytes edf01194
- 007de260 ["INT_ADD", "register:40f0:8", ["const:7de260:8", "const:4:8"]]
- 007de260 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007e08c4 ["INT_ADD", "register:40f0:8", ["const:7e08c4:8", "const:4:8"]]
+ 007e08c4 ["CALL", null, ["callee:00c5cae0:8"]]
- 007de260 bytes d8eb1194
+ 007e08c4 bytes 87f01194
- 007de280 ["INT_ADD", "register:40f0:8", ["const:7de280:8", "const:4:8"]]
- 007de280 ["CALL", null, ["callee:00c5cb90:8"]]
+ 007e08e4 ["INT_ADD", "register:40f0:8", ["const:7e08e4:8", "const:4:8"]]
+ 007e08e4 ["CALL", null, ["callee:00c5cb90:8"]]
- 007de280 bytes fceb1194
+ 007e08e4 bytes abf01194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2986f829d4e481b8bbab26d8d512f94c"></a>

### [`007de2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de2bc.md) → [`007e0920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e0920.md) FUN_007e0920

採用 · 移動量 `+0x2664` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007de2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de2bc.md#insn-007de2e0) · [`007de328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de2bc.md#insn-007de328) · [`007de348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de2bc.md#insn-007de348)
- 新版 [`007e0944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e0920.md#insn-007e0944) · [`007e098c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e0920.md#insn-007e098c) · [`007e09ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e0920.md#insn-007e09ac)

~~~diff
- 007de2e0 ["INT_ADD", "register:40f0:8", ["const:7de2e0:8", "const:4:8"]]
- 007de2e0 ["CALL", null, ["callee:00c5cc30:8"]]
+ 007e0944 ["INT_ADD", "register:40f0:8", ["const:7e0944:8", "const:4:8"]]
+ 007e0944 ["CALL", null, ["callee:00c5cc30:8"]]
- 007de2e0 bytes 0cec1194
+ 007e0944 bytes bbf01194
- 007de328 ["INT_ADD", "register:40f0:8", ["const:7de328:8", "const:4:8"]]
- 007de328 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007e098c ["INT_ADD", "register:40f0:8", ["const:7e098c:8", "const:4:8"]]
+ 007e098c ["CALL", null, ["callee:00c5cae0:8"]]
- 007de328 bytes a6eb1194
+ 007e098c bytes 55f01194
- 007de348 ["INT_ADD", "register:40f0:8", ["const:7de348:8", "const:4:8"]]
- 007de348 ["CALL", null, ["callee:00c5cb90:8"]]
+ 007e09ac ["INT_ADD", "register:40f0:8", ["const:7e09ac:8", "const:4:8"]]
+ 007e09ac ["CALL", null, ["callee:00c5cb90:8"]]
- 007de348 bytes caeb1194
+ 007e09ac bytes 79f01194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e020b813e7c6655fcf3802e84593daa0"></a>

### [`007de384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de384.md) → [`007e09e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e09e8.md) FUN_007e09e8

採用 · 移動量 `+0x2664` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007de3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de384.md#insn-007de3ec) · [`007de438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de384.md#insn-007de438)
- 新版 [`007e0a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e09e8.md#insn-007e0a50) · [`007e0a9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e09e8.md#insn-007e0a9c)

~~~diff
- 007de3ec ["INT_ADD", "register:40f0:8", ["const:7de3ec:8", "const:4:8"]]
- 007de3ec ["CALL", null, ["callee:00c5cae0:8"]]
+ 007e0a50 ["INT_ADD", "register:40f0:8", ["const:7e0a50:8", "const:4:8"]]
+ 007e0a50 ["CALL", null, ["callee:00c5cae0:8"]]
- 007de3ec bytes 75eb1194
+ 007e0a50 bytes 24f01194
- 007de438 ["INT_ADD", "register:40f0:8", ["const:7de438:8", "const:4:8"]]
- 007de438 ["CALL", null, ["callee:0043e144:8"]]
+ 007e0a9c ["INT_ADD", "register:40f0:8", ["const:7e0a9c:8", "const:4:8"]]
+ 007e0a9c ["CALL", null, ["callee:0043e144:8"]]
- 007de438 bytes b776f197
+ 007e0a9c bytes aa75f197
~~~


<a id="compare-c7118e9422daa0bf907530ce767f6702"></a>

### [`007df624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007df/007df624.md) → [`007e1c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e1/007e1c88.md) FUN_007e1c88

採用 · 移動量 `+0x2664` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) [`00a670d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a67/00a670d4.md) [`00ab448c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab4/00ab448c.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 4件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`007e2848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e2/007e2848.md) [`00a6a520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6a/00a6a520.md) [`00ab77c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab7/00ab77c8.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007df68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007df/007df624.md#insn-007df68c) · [`007df6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007df/007df624.md#insn-007df6d0)
- 新版 [`007e1cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e1/007e1c88.md#insn-007e1cf0) · [`007e1d34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e1/007e1c88.md#insn-007e1d34)

~~~diff
- 007df68c ["INT_ADD", "register:40f0:8", ["const:7df68c:8", "const:4:8"]]
- 007df68c ["CALL", null, ["callee:00c5cae0:8"]]
+ 007e1cf0 ["INT_ADD", "register:40f0:8", ["const:7e1cf0:8", "const:4:8"]]
+ 007e1cf0 ["CALL", null, ["callee:00c5cae0:8"]]
- 007df68c bytes cde61194
+ 007e1cf0 bytes 7ceb1194
- 007df6d0 ["INT_ADD", "register:40f0:8", ["const:7df6d0:8", "const:4:8"]]
- 007df6d0 ["CALL", null, ["callee:0043e144:8"]]
+ 007e1d34 ["INT_ADD", "register:40f0:8", ["const:7e1d34:8", "const:4:8"]]
+ 007e1d34 ["CALL", null, ["callee:0043e144:8"]]
- 007df6d0 bytes 1172f197
+ 007e1d34 bytes 0471f197
~~~


<a id="compare-ab465f046c3888fedcf22174b23542e9"></a>

### [`007f4f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f4/007f4f64.md) → [`007f75d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007f7/007f75d4.md) FUN_007f75d4

採用 · 移動量 `+0x2670` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbb0.md)
- 新版 呼出元 1件 [`007c19e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c19e0.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007f4f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f4/007f4f64.md#insn-007f4f74)
- 新版 [`007f75e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007f7/007f75d4.md#insn-007f75e4)

~~~diff
- 007f4f74 ["INT_ADD", "register:40f0:8", ["const:7f4f74:8", "const:4:8"]]
- 007f4f74 ["CALL", null, ["callee:00c5f4d0:8"]]
+ 007f75e4 ["INT_ADD", "register:40f0:8", ["const:7f75e4:8", "const:4:8"]]
+ 007f75e4 ["CALL", null, ["callee:00c5f4d0:8"]]
- 007f4f74 bytes 0f9b1194
+ 007f75e4 bytes bb9f1194
~~~


<a id="compare-926bf1c2688b4f97d5bb7e28ced4bf1b"></a>

### [`007fa6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa6dc.md) → [`007fcd5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcd5c.md) FUN_007fcd5c

採用 · 移動量 `+0x2680` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`009e37cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e37cc.md) [`009e4d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4d60.md) [`009e4de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4de8.md) [`009e68a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e68a0.md) [`00a1ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1ba0c.md)
- 新版 呼出元 0件  · 呼出先 5件 [`009e68c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e6/009e68c8.md) [`009e7e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e7/009e7e5c.md) [`009e7ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e7/009e7ee4.md) [`009e999c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e9/009e999c.md) [`00a1ebb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ebb4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007fa708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa6dc.md#insn-007fa708) · [`007fa718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa6dc.md#insn-007fa718) · [`007fa728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa6dc.md#insn-007fa728)
- 新版 [`007fcd88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcd5c.md#insn-007fcd88) · [`007fcd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcd5c.md#insn-007fcd98) · [`007fcda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcd5c.md#insn-007fcda8)

~~~diff
- 007fa708 ["INT_ADD", "register:40f0:8", ["const:7fa708:8", "const:4:8"]]
- 007fa708 ["CALL", null, ["callee:009e68c8:8"]]
+ 007fcd88 ["INT_ADD", "register:40f0:8", ["const:7fcd88:8", "const:4:8"]]
+ 007fcd88 ["CALL", null, ["callee:009e68c8:8"]]
- 007fa708 bytes 31a40794
+ 007fcd88 bytes d0a60794
- 007fa718 ["INT_ADD", "register:40f0:8", ["const:7fa718:8", "const:4:8"]]
- 007fa718 ["CALL", null, ["callee:009e7ee4:8"]]
+ 007fcd98 ["INT_ADD", "register:40f0:8", ["const:7fcd98:8", "const:4:8"]]
+ 007fcd98 ["CALL", null, ["callee:009e7ee4:8"]]
- 007fa718 bytes b4a90794
+ 007fcd98 bytes 53ac0794
- 007fa728 ["INT_ADD", "register:40f0:8", ["const:7fa728:8", "const:4:8"]]
- 007fa728 ["CALL", null, ["callee:009e7e5c:8"]]
+ 007fcda8 ["INT_ADD", "register:40f0:8", ["const:7fcda8:8", "const:4:8"]]
+ 007fcda8 ["CALL", null, ["callee:009e7e5c:8"]]
- 007fa728 bytes 8ea90794
+ 007fcda8 bytes 2dac0794
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e61ccb7573a5d5820d681cc0d48d256a"></a>

### [`007fa8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa8bc.md) → [`007fcf3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcf3c.md) FUN_007fcf3c

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007fa8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa8bc.md#insn-007fa8d8) · [`007fa8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa8bc.md#insn-007fa8f8)
- 新版 [`007fcf58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcf3c.md#insn-007fcf58) · [`007fcf78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcf3c.md#insn-007fcf78)

~~~diff
- 007fa8d8 ["INT_ADD", "register:40f0:8", ["const:7fa8d8:8", "const:4:8"]]
- 007fa8d8 ["CALL", null, ["callee:00c58950:8"]]
+ 007fcf58 ["INT_ADD", "register:40f0:8", ["const:7fcf58:8", "const:4:8"]]
+ 007fcf58 ["CALL", null, ["callee:00c58950:8"]]
- 007fa8d8 bytes d2691194
+ 007fcf58 bytes 7e6e1194
- 007fa8f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 007fa8f8 ["INT_ADD", "register:40f0:8", ["const:7fa8f8:8", "const:4:8"]]
- 007fa8f8 ["CALLIND", null, ["register:0:8"]]
+ 007fcf78 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007fcf78 ["INT_ADD", "register:40f0:8", ["const:7fcf78:8", "const:4:8"]]
+ 007fcf78 ["CALLIND", null, ["register:0:8"]]
- 007fa8f8 bytes 00013fd6
+ 007fcf78 bytes 00013fd6
~~~


<a id="compare-a304c1bf847319505e04aa5692b302e2"></a>

### [`007fa90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa90c.md) → [`007fcf8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcf8c.md) FUN_007fcf8c

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007fa92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa90c.md#insn-007fa92c) · [`007fa940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa90c.md#insn-007fa940) · [`007fa948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa90c.md#insn-007fa948)
- 新版 [`007fcfac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcf8c.md#insn-007fcfac) · [`007fcfc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcf8c.md#insn-007fcfc0) · [`007fcfc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcf8c.md#insn-007fcfc8)

~~~diff
- 007fa92c ["INT_ADD", "register:40f0:8", ["const:7fa92c:8", "const:4:8"]]
- 007fa92c ["CALL", null, ["callee:00c58950:8"]]
+ 007fcfac ["INT_ADD", "register:40f0:8", ["const:7fcfac:8", "const:4:8"]]
+ 007fcfac ["CALL", null, ["callee:00c58950:8"]]
- 007fa92c bytes bd691194
+ 007fcfac bytes 696e1194
- 007fa940 ["COPY", "register:0:8", ["register:4040:8"]]
- 007fa940 ["INT_ADD", "register:40f0:8", ["const:7fa940:8", "const:4:8"]]
- 007fa940 ["CALLIND", null, ["register:0:8"]]
+ 007fcfc0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007fcfc0 ["INT_ADD", "register:40f0:8", ["const:7fcfc0:8", "const:4:8"]]
+ 007fcfc0 ["CALLIND", null, ["register:0:8"]]
- 007fa940 bytes 00013fd6
+ 007fcfc0 bytes 00013fd6
- 007fa948 ["INT_ADD", "register:40f0:8", ["const:7fa948:8", "const:4:8"]]
- 007fa948 ["CALL", null, ["callee:00c5cad0:8"]]
+ 007fcfc8 ["INT_ADD", "register:40f0:8", ["const:7fcfc8:8", "const:4:8"]]
+ 007fcfc8 ["CALL", null, ["callee:00c5cad0:8"]]
- 007fa948 bytes 1a7a1194
+ 007fcfc8 bytes c27e1194
~~~


<a id="compare-c963803f8d5a53137cb57827225175f1"></a>

### [`007faccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faccc.md) → [`007fd34c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd34c.md) FUN_007fd34c

採用 · 移動量 `+0x2680` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007fa95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa95c.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`007faf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faf80.md) [`007faf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faf94.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`007fcfdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcfdc.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`007fd600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd600.md) [`007fd614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd614.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007fadc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faccc.md#insn-007fadc8) · [`007fae18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faccc.md#insn-007fae18) · [`007fae2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faccc.md#insn-007fae2c)
- 新版 [`007fd448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd34c.md#insn-007fd448) · [`007fd498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd34c.md#insn-007fd498) · [`007fd4ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd34c.md#insn-007fd4ac)

~~~diff
- 007fadc8 ["INT_ADD", "register:40f0:8", ["const:7fadc8:8", "const:4:8"]]
- 007fadc8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007fd448 ["INT_ADD", "register:40f0:8", ["const:7fd448:8", "const:4:8"]]
+ 007fd448 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fadc8 bytes fe781194
+ 007fd448 bytes a67d1194
- 007fae18 ["INT_ADD", "register:40f0:8", ["const:7fae18:8", "const:4:8"]]
- 007fae18 ["CALL", null, ["callee:007fd614:8"]]
+ 007fd498 ["INT_ADD", "register:40f0:8", ["const:7fd498:8", "const:4:8"]]
+ 007fd498 ["CALL", null, ["callee:007fd614:8"]]
- 007fae18 bytes 5f000094
+ 007fd498 bytes 5f000094
- 007fae2c ["INT_ADD", "register:40f0:8", ["const:7fae2c:8", "const:4:8"]]
- 007fae2c ["CALL", null, ["callee:00c5cc50:8"]]
+ 007fd4ac ["INT_ADD", "register:40f0:8", ["const:7fd4ac:8", "const:4:8"]]
+ 007fd4ac ["CALL", null, ["callee:00c5cc50:8"]]
- 007fae2c bytes 41791194
+ 007fd4ac bytes e97d1194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-042a1d44d77fc9f7292b093e8ddf5b3c"></a>

### [`007ff8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff8a8.md) → [`00801f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801f28.md) FUN_00801f28

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cc6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cc/007cc6dc.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`007cf540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007cf/007cf540.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007ff8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff8a8.md#insn-007ff8c8)
- 新版 [`00801f48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801f28.md#insn-00801f48)

~~~diff
- 007ff8c8 ["INT_ADD", "register:40f0:8", ["const:7ff8c8:8", "const:4:8"]]
- 007ff8c8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00801f48 ["INT_ADD", "register:40f0:8", ["const:801f48:8", "const:4:8"]]
+ 00801f48 ["CALL", null, ["callee:00c5cb00:8"]]
- 007ff8c8 bytes 46661194
+ 00801f48 bytes ee6a1194
~~~


<a id="compare-5ca5a4769ca75782f59d1c876c9c49ed"></a>

### [`00800c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800c44.md) → [`008032c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/008032c4.md) FUN_008032c4

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cbbc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cb/007cbbc4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`007cea28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ce/007cea28.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00800c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800c44.md#insn-00800c64)
- 新版 [`008032e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/008032c4.md#insn-008032e4)

~~~diff
- 00800c64 ["INT_ADD", "register:40f0:8", ["const:800c64:8", "const:4:8"]]
- 00800c64 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008032e4 ["INT_ADD", "register:40f0:8", ["const:8032e4:8", "const:4:8"]]
+ 008032e4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00800c64 bytes 5f611194
+ 008032e4 bytes 07661194
~~~


<a id="compare-c49e99a81b427c52018785ff4f0ee614"></a>

### [`008035a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008035a8.md) → [`00805c28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805c28.md) FUN_00805c28

採用 · 移動量 `+0x2680` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`0060e4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e4c4.md) [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) [`00ab17e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab17e4.md) · 呼出先 1件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)
- 新版 呼出元 5件 [`00610514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00610/00610514.md) [`0069c954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0069c/0069c954.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) [`00ab4b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab4/00ab4b28.md) · 呼出先 1件 [`00c5d0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008035c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008035a8.md#insn-008035c8)
- 新版 [`00805c48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805c28.md#insn-00805c48)

~~~diff
- 008035c8 ["INT_ADD", "register:40f0:8", ["const:8035c8:8", "const:4:8"]]
- 008035c8 ["CALL", null, ["callee:00c5d0a0:8"]]
+ 00805c48 ["INT_ADD", "register:40f0:8", ["const:805c48:8", "const:4:8"]]
+ 00805c48 ["CALL", null, ["callee:00c5d0a0:8"]]
- 008035c8 bytes 6e581194
+ 00805c48 bytes 165d1194
~~~


<a id="compare-460412b0d5435b16b6215c2c8a7a7a39"></a>

### [`008035ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008035ec.md) → [`00805c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805c6c.md) FUN_00805c6c

採用 · 移動量 `+0x2680` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) · 呼出先 1件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)
- 新版 呼出元 1件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) · 呼出先 1件 [`00c5d0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080360c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008035ec.md#insn-0080360c)
- 新版 [`00805c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805c6c.md#insn-00805c8c)

~~~diff
- 0080360c ["INT_ADD", "register:40f0:8", ["const:80360c:8", "const:4:8"]]
- 0080360c ["CALL", null, ["callee:00c5d0a0:8"]]
+ 00805c8c ["INT_ADD", "register:40f0:8", ["const:805c8c:8", "const:4:8"]]
+ 00805c8c ["CALL", null, ["callee:00c5d0a0:8"]]
- 0080360c bytes 5d581194
+ 00805c8c bytes 055d1194
~~~


<a id="compare-584c44e4caadda255ce2c4ae425d3b08"></a>

### [`00803630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803630.md) → [`00805cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805cb0.md) FUN_00805cb0

採用 · 移動量 `+0x2680` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b01368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b01/00b01368.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00b04a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b04/00b04a64.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008036c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803630.md#insn-008036c8) · [`008036fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803630.md#insn-008036fc)
- 新版 [`00805d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805cb0.md#insn-00805d48) · [`00805d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805cb0.md#insn-00805d7c)

~~~diff
- 008036c8 ["INT_ADD", "register:40f0:8", ["const:8036c8:8", "const:4:8"]]
- 008036c8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00805d48 ["INT_ADD", "register:40f0:8", ["const:805d48:8", "const:4:8"]]
+ 00805d48 ["CALL", null, ["callee:00c5cae0:8"]]
- 008036c8 bytes be561194
+ 00805d48 bytes 665b1194
- 008036fc ["INT_ADD", "register:40f0:8", ["const:8036fc:8", "const:4:8"]]
- 008036fc ["CALL", null, ["callee:0043e144:8"]]
+ 00805d7c ["INT_ADD", "register:40f0:8", ["const:805d7c:8", "const:4:8"]]
+ 00805d7c ["CALL", null, ["callee:0043e144:8"]]
- 008036fc bytes 06e2f097
+ 00805d7c bytes f2e0f097
~~~


<a id="compare-f70e438a8ae1e608e50b43d3818c1972"></a>

### [`0080372c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/0080372c.md) → [`00805dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805dac.md) FUN_00805dac

採用 · 移動量 `+0x2680` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`00615d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615d10.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`00773cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773cd4.md) [`00785dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/00785dfc.md) [`00787958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00787/00787958.md) · 呼出先 1件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)
- 新版 呼出元 9件 [`00617d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00617/00617d5c.md) [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) [`00775df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00775/00775df8.md) [`00788054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00788/00788054.md) [`00789bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00789/00789bb0.md) · 呼出先 1件 [`00c5d0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080374c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/0080372c.md#insn-0080374c)
- 新版 [`00805dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805dac.md#insn-00805dcc)

~~~diff
- 0080374c ["INT_ADD", "register:40f0:8", ["const:80374c:8", "const:4:8"]]
- 0080374c ["CALL", null, ["callee:00c5d0a0:8"]]
+ 00805dcc ["INT_ADD", "register:40f0:8", ["const:805dcc:8", "const:4:8"]]
+ 00805dcc ["CALL", null, ["callee:00c5d0a0:8"]]
- 0080374c bytes 0d581194
+ 00805dcc bytes b55c1194
~~~


<a id="compare-ee084d0474baaa48e96ceebc87a3e14e"></a>

### [`00803de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803de8.md) → [`00806468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/00806468.md) FUN_00806468

採用 · 移動量 `+0x2680` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`00803e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803e48.md) [`00a07a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07a94.md) · 呼出先 5件 [`00676b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676b4c.md) [`007bce44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bce44.md) [`008037b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008037b4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00a33db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33db4.md)
- 新版 呼出元 3件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`008064c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/008064c8.md) [`00a0ac2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0ac2c.md) · 呼出先 5件 [`00678b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678b90.md) [`007bfce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007bf/007bfce4.md) [`00805e34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805e34.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00a36f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a36f60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00803df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803de8.md#insn-00803df0) · [`00803e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803de8.md#insn-00803e00) · [`00803e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803de8.md#insn-00803e08)
- 新版 [`00806470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/00806468.md#insn-00806470) · [`00806480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/00806468.md#insn-00806480) · [`00806488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/00806468.md#insn-00806488)

~~~diff
- 00803df0 ["INT_ADD", "register:40f0:8", ["const:803df0:8", "const:4:8"]]
- 00803df0 ["CALL", null, ["callee:00854db4:8"]]
+ 00806470 ["INT_ADD", "register:40f0:8", ["const:806470:8", "const:4:8"]]
+ 00806470 ["CALL", null, ["callee:00854db4:8"]]
- 00803df0 bytes 193a0194
+ 00806470 bytes 513a0194
- 00803e00 ["INT_ADD", "register:40f0:8", ["const:803e00:8", "const:4:8"]]
- 00803e00 ["CALL", null, ["callee:00678b90:8"]]
+ 00806480 ["INT_ADD", "register:40f0:8", ["const:806480:8", "const:4:8"]]
+ 00806480 ["CALL", null, ["callee:00678b90:8"]]
- 00803e00 bytes 53cbf997
+ 00806480 bytes c4c9f997
- 00803e08 ["INT_ADD", "register:40f0:8", ["const:803e08:8", "const:4:8"]]
- 00803e08 ["CALL", null, ["callee:00854db4:8"]]
+ 00806488 ["INT_ADD", "register:40f0:8", ["const:806488:8", "const:4:8"]]
+ 00806488 ["CALL", null, ["callee:00854db4:8"]]
- 00803e08 bytes 133a0194
+ 00806488 bytes 4b3a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e76158adc432a2c5f964966bfcf5fdb"></a>

### [`00808e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/00808e5c.md) → [`0080b4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080b/0080b4e4.md) FUN_0080b4e4

採用 · 移動量 `+0x2688` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`0080c420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c420.md)
- 新版 呼出元 1件 [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) · 呼出先 2件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`0080eaa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080eaa8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00808e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/00808e5c.md#insn-00808e78) · [`00808e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/00808e5c.md#insn-00808e90)
- 新版 [`0080b500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080b/0080b4e4.md#insn-0080b500) · [`0080b518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080b/0080b4e4.md#insn-0080b518)

~~~diff
- 00808e78 ["INT_ADD", "register:40f0:8", ["const:808e78:8", "const:4:8"]]
- 00808e78 ["CALL", null, ["callee:005c3dc8:8"]]
+ 0080b500 ["INT_ADD", "register:40f0:8", ["const:80b500:8", "const:4:8"]]
+ 0080b500 ["CALL", null, ["callee:005c3dc8:8"]]
- 00808e78 bytes 49e3f697
+ 0080b500 bytes 32e2f697
- 00808e90 ["INT_ADD", "register:40f0:8", ["const:808e90:8", "const:4:8"]]
- 00808e90 ["CALL", null, ["callee:0080eaa8:8"]]
+ 0080b518 ["INT_ADD", "register:40f0:8", ["const:80b518:8", "const:4:8"]]
+ 0080b518 ["CALL", null, ["callee:0080eaa8:8"]]
- 00808e90 bytes 640d0094
+ 0080b518 bytes 640d0094
~~~


<a id="compare-6fddb952054385a38ad777e25466dd8e"></a>

### [`0080bff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080b/0080bff8.md) → [`0080e680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080e680.md) FUN_0080e680

採用 · 移動量 `+0x2688` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a88db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88db8.md) · 呼出先 1件 [`0080c420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c420.md)
- 新版 呼出元 1件 [`00a8c110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8c/00a8c110.md) · 呼出先 1件 [`0080eaa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080eaa8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080c010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080b/0080bff8.md#insn-0080c010)
- 新版 [`0080e698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080e680.md#insn-0080e698)

~~~diff
- 0080c010 ["INT_ADD", "register:40f0:8", ["const:80c010:8", "const:4:8"]]
- 0080c010 ["CALL", null, ["callee:0080eaa8:8"]]
+ 0080e698 ["INT_ADD", "register:40f0:8", ["const:80e698:8", "const:4:8"]]
+ 0080e698 ["CALL", null, ["callee:0080eaa8:8"]]
- 0080c010 bytes 04010094
+ 0080e698 bytes 04010094
~~~


<a id="compare-9ecd6639d554164256faffc2c9cba6c3"></a>

### [`0080c420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c420.md) → [`0080eaa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080eaa8.md) FUN_0080eaa8

採用 · 移動量 `+0x2688` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`00808e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/00808e5c.md) [`0080aad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080a/0080aad4.md) [`0080bff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080b/0080bff8.md) [`0080c420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c420.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) · 呼出先 2件 [`0080c420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c420.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 6件 [`0080b4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080b/0080b4e4.md) [`0080d15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080d/0080d15c.md) [`0080e680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080e680.md) [`0080eaa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080eaa8.md) [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) · 呼出先 2件 [`0080eaa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080eaa8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080c440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c420.md#insn-0080c440) · [`0080c44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c420.md#insn-0080c44c)
- 新版 [`0080eac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080eaa8.md#insn-0080eac8) · [`0080ead4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080eaa8.md#insn-0080ead4)

~~~diff
- 0080c440 ["INT_ADD", "register:40f0:8", ["const:80c440:8", "const:4:8"]]
- 0080c440 ["CALL", null, ["local:b0:8"]]
+ 0080eac8 ["INT_ADD", "register:40f0:8", ["const:80eac8:8", "const:4:8"]]
+ 0080eac8 ["CALL", null, ["local:b0:8"]]
- 0080c440 bytes f8ffff97
+ 0080eac8 bytes f8ffff97
- 0080c44c ["INT_ADD", "register:40f0:8", ["const:80c44c:8", "const:4:8"]]
- 0080c44c ["CALL", null, ["local:b0:8"]]
+ 0080ead4 ["INT_ADD", "register:40f0:8", ["const:80ead4:8", "const:4:8"]]
+ 0080ead4 ["CALL", null, ["local:b0:8"]]
- 0080c44c bytes f5ffff97
+ 0080ead4 bytes f5ffff97
~~~


<a id="compare-b6363be712fe6e4de8bff8db9c4caebb"></a>

### [`0080c464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c464.md) → [`0080eaec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080eaec.md) FUN_0080eaec

採用 · 移動量 `+0x2688` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00808ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/00808ea8.md) [`0080c464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c464.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a300.md) · 呼出先 2件 [`0080c464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c464.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0080b530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080b/0080b530.md) [`0080eaec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080eaec.md) [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084ca48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084ca48.md) · 呼出先 2件 [`0080eaec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080eaec.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080c480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c464.md#insn-0080c480) · [`0080c48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c464.md#insn-0080c48c) · [`0080c49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c464.md#insn-0080c49c)
- 新版 [`0080eb08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080eaec.md#insn-0080eb08) · [`0080eb14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080eaec.md#insn-0080eb14) · [`0080eb24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080eaec.md#insn-0080eb24)

~~~diff
- 0080c480 ["INT_ADD", "register:40f0:8", ["const:80c480:8", "const:4:8"]]
- 0080c480 ["CALL", null, ["local:b0:8"]]
+ 0080eb08 ["INT_ADD", "register:40f0:8", ["const:80eb08:8", "const:4:8"]]
+ 0080eb08 ["CALL", null, ["local:b0:8"]]
- 0080c480 bytes f9ffff97
+ 0080eb08 bytes f9ffff97
- 0080c48c ["INT_ADD", "register:40f0:8", ["const:80c48c:8", "const:4:8"]]
- 0080c48c ["CALL", null, ["local:b0:8"]]
+ 0080eb14 ["INT_ADD", "register:40f0:8", ["const:80eb14:8", "const:4:8"]]
+ 0080eb14 ["CALL", null, ["local:b0:8"]]
- 0080c48c bytes f6ffff97
+ 0080eb14 bytes f6ffff97
- 0080c49c ["INT_ADD", "register:40f0:8", ["const:80c49c:8", "const:4:8"]]
- 0080c49c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0080eb24 ["INT_ADD", "register:40f0:8", ["const:80eb24:8", "const:4:8"]]
+ 0080eb24 ["CALL", null, ["callee:00c5cb00:8"]]
- 0080c49c bytes 51331194
+ 0080eb24 bytes f7371194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee706b6aed47f405fcb8ecb169300450"></a>

### [`0080d824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080d/0080d824.md) → [`0080feac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080f/0080feac.md) FUN_0080feac

採用 · 移動量 `+0x2688` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 2件 [`00480488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 2件 [`004826b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004826b8.md) [`00482718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482718.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080d850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080d/0080d824.md#insn-0080d850) · [`0080d884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080d/0080d824.md#insn-0080d884) · [`0080d894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080d/0080d824.md#insn-0080d894)
- 新版 [`0080fed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080f/0080feac.md#insn-0080fed8) · [`0080ff0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080f/0080feac.md#insn-0080ff0c) · [`0080ff1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080f/0080feac.md#insn-0080ff1c)

~~~diff
- 0080d850 ["INT_ADD", "register:40f0:8", ["const:80d850:8", "const:4:8"]]
- 0080d850 ["CALL", null, ["callee:00482718:8"]]
+ 0080fed8 ["INT_ADD", "register:40f0:8", ["const:80fed8:8", "const:4:8"]]
+ 0080fed8 ["CALL", null, ["callee:00482718:8"]]
- 0080d850 bytes 26cbf197
+ 0080fed8 bytes 10caf197
- 0080d884 ["INT_ADD", "register:40f0:8", ["const:80d884:8", "const:4:8"]]
- 0080d884 ["CALL", null, ["callee:004826b8:8"]]
+ 0080ff0c ["INT_ADD", "register:40f0:8", ["const:80ff0c:8", "const:4:8"]]
+ 0080ff0c ["CALL", null, ["callee:004826b8:8"]]
- 0080d884 bytes 01cbf197
+ 0080ff0c bytes ebc9f197
- 0080d894 ["INT_ADD", "register:40f0:8", ["const:80d894:8", "const:4:8"]]
- 0080d894 ["CALL", null, ["callee:004826b8:8"]]
+ 0080ff1c ["INT_ADD", "register:40f0:8", ["const:80ff1c:8", "const:4:8"]]
+ 0080ff1c ["CALL", null, ["callee:004826b8:8"]]
- 0080d894 bytes fdcaf197
+ 0080ff1c bytes e7c9f197
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf61cfff91bb876a0d1ab595c677db0c"></a>

### [`0080d974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080d/0080d974.md) → [`0080fffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080f/0080fffc.md) FUN_0080fffc

採用 · 移動量 `+0x2688` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00851934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00851/00851934.md) · 呼出先 1件 [`0080f83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080f83c.md)
- 新版 呼出元 1件 [`00854094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854094.md) · 呼出先 1件 [`00811ec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00811/00811ec4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080d98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080d/0080d974.md#insn-0080d98c)
- 新版 [`00810014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080f/0080fffc.md#insn-00810014)

~~~diff
- 0080d98c ["INT_ADD", "register:40f0:8", ["const:80d98c:8", "const:4:8"]]
- 0080d98c ["CALL", null, ["callee:00811ec4:8"]]
+ 00810014 ["INT_ADD", "register:40f0:8", ["const:810014:8", "const:4:8"]]
+ 00810014 ["CALL", null, ["callee:00811ec4:8"]]
- 0080d98c bytes ac070094
+ 00810014 bytes ac070094
~~~


<a id="compare-e010b047da96e6eafb4a570bee0e125c"></a>

### [`0080f99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080f99c.md) → [`00812024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00812/00812024.md) FUN_00812024

採用 · 移動量 `+0x2688` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0080e604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080e/0080e604.md) [`0080f99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080f99c.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084adf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084adf4.md) · 呼出先 2件 [`0080f99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080f99c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`00810c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00810/00810c8c.md) [`00812024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00812/00812024.md) [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084d53c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d53c.md) · 呼出先 2件 [`00812024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00812/00812024.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080f9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080f99c.md#insn-0080f9bc) · [`0080f9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080f99c.md#insn-0080f9c8)
- 新版 [`00812044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00812/00812024.md#insn-00812044) · [`00812050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00812/00812024.md#insn-00812050)

~~~diff
- 0080f9bc ["INT_ADD", "register:40f0:8", ["const:80f9bc:8", "const:4:8"]]
- 0080f9bc ["CALL", null, ["local:b0:8"]]
+ 00812044 ["INT_ADD", "register:40f0:8", ["const:812044:8", "const:4:8"]]
+ 00812044 ["CALL", null, ["local:b0:8"]]
- 0080f9bc bytes f8ffff97
+ 00812044 bytes f8ffff97
- 0080f9c8 ["INT_ADD", "register:40f0:8", ["const:80f9c8:8", "const:4:8"]]
- 0080f9c8 ["CALL", null, ["local:b0:8"]]
+ 00812050 ["INT_ADD", "register:40f0:8", ["const:812050:8", "const:4:8"]]
+ 00812050 ["CALL", null, ["local:b0:8"]]
- 0080f9c8 bytes f5ffff97
+ 00812050 bytes f5ffff97
~~~


<a id="compare-d05a29362cf2d0d5841a8cb38c8975ce"></a>

### [`00810c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00810/00810c7c.md) → [`00813304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00813/00813304.md) FUN_00813304

採用 · 移動量 `+0x2688` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`007b1b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b1b14.md) [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 1件 [`00811970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00811/00811970.md)
- 新版 呼出元 3件 [`007b49b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b4/007b49b4.md) [`007c19e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c19e0.md) [`007e2848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e2/007e2848.md) · 呼出先 1件 [`00813ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00813/00813ff8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00810ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00810/00810c7c.md#insn-00810ca4)
- 新版 [`0081332c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00813/00813304.md#insn-0081332c)

~~~diff
- 00810ca4 ["INT_ADD", "register:40f0:8", ["const:810ca4:8", "const:4:8"]]
- 00810ca4 ["CALL", null, ["callee:00813ff8:8"]]
+ 0081332c ["INT_ADD", "register:40f0:8", ["const:81332c:8", "const:4:8"]]
+ 0081332c ["CALL", null, ["callee:00813ff8:8"]]
- 00810ca4 bytes 33030094
+ 0081332c bytes 33030094
~~~


<a id="compare-7478f0ad93228f73135a64a36089d311"></a>

### [`0081aaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081aaf0.md) → [`0081d1b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081d/0081d1b8.md) FUN_0081d1b8

採用 · 移動量 `+0x26c8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) · 呼出先 1件 [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md)
- 新版 呼出元 1件 [`0081e028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081e/0081e028.md) · 呼出先 1件 [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081ab0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081aaf0.md#insn-0081ab0c) · [`0081ab1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081aaf0.md#insn-0081ab1c) · [`0081ab2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081aaf0.md#insn-0081ab2c)
- 新版 [`0081d1d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081d/0081d1b8.md#insn-0081d1d4) · [`0081d1e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081d/0081d1b8.md#insn-0081d1e4) · [`0081d1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081d/0081d1b8.md#insn-0081d1f4)

~~~diff
- 0081ab0c ["INT_ADD", "register:40f0:8", ["const:81ab0c:8", "const:4:8"]]
- 0081ab0c ["CALL", null, ["callee:00489edc:8"]]
+ 0081d1d4 ["INT_ADD", "register:40f0:8", ["const:81d1d4:8", "const:4:8"]]
+ 0081d1d4 ["CALL", null, ["callee:00489edc:8"]]
- 0081ab0c bytes 68b4f197
+ 0081d1d4 bytes 42b3f197
- 0081ab1c ["INT_ADD", "register:40f0:8", ["const:81ab1c:8", "const:4:8"]]
- 0081ab1c ["CALL", null, ["callee:00489edc:8"]]
+ 0081d1e4 ["INT_ADD", "register:40f0:8", ["const:81d1e4:8", "const:4:8"]]
+ 0081d1e4 ["CALL", null, ["callee:00489edc:8"]]
- 0081ab1c bytes 64b4f197
+ 0081d1e4 bytes 3eb3f197
- 0081ab2c ["INT_ADD", "register:40f0:8", ["const:81ab2c:8", "const:4:8"]]
- 0081ab2c ["CALL", null, ["callee:00489edc:8"]]
+ 0081d1f4 ["INT_ADD", "register:40f0:8", ["const:81d1f4:8", "const:4:8"]]
+ 0081d1f4 ["CALL", null, ["callee:00489edc:8"]]
- 0081ab2c bytes 60b4f197
+ 0081d1f4 bytes 3ab3f197
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8baef624ee65e17e39fae00b44ec8fe1"></a>

### [`0081b908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b908.md) → [`0081dfd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081d/0081dfd8.md) FUN_0081dfd8

採用 · 移動量 `+0x26d0` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`008311bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008311bc.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0083388c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/0083388c.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081b924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b908.md#insn-0081b924) · [`0081b944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b908.md#insn-0081b944)
- 新版 [`0081dff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081d/0081dfd8.md#insn-0081dff4) · [`0081e014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081d/0081dfd8.md#insn-0081e014)

~~~diff
- 0081b924 ["INT_ADD", "register:40f0:8", ["const:81b924:8", "const:4:8"]]
- 0081b924 ["CALL", null, ["callee:00c58950:8"]]
+ 0081dff4 ["INT_ADD", "register:40f0:8", ["const:81dff4:8", "const:4:8"]]
+ 0081dff4 ["CALL", null, ["callee:00c58950:8"]]
- 0081b924 bytes bfe51094
+ 0081dff4 bytes 57ea1094
- 0081b944 ["COPY", "register:0:8", ["register:4040:8"]]
- 0081b944 ["INT_ADD", "register:40f0:8", ["const:81b944:8", "const:4:8"]]
- 0081b944 ["CALLIND", null, ["register:0:8"]]
+ 0081e014 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0081e014 ["INT_ADD", "register:40f0:8", ["const:81e014:8", "const:4:8"]]
+ 0081e014 ["CALLIND", null, ["register:0:8"]]
- 0081b944 bytes 00013fd6
+ 0081e014 bytes 00013fd6
~~~


<a id="compare-692ee4239f8a86566fd17c6cf9fde7f1"></a>

### [`0081d3e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d3e8.md) → [`0081fab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081fab8.md) FUN_0081fab8

採用 · 移動量 `+0x26d0` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081d404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d3e8.md#insn-0081d404) · [`0081d424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d3e8.md#insn-0081d424)
- 新版 [`0081fad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081fab8.md#insn-0081fad4) · [`0081faf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081fab8.md#insn-0081faf4)

~~~diff
- 0081d404 ["INT_ADD", "register:40f0:8", ["const:81d404:8", "const:4:8"]]
- 0081d404 ["CALL", null, ["callee:00c58950:8"]]
+ 0081fad4 ["INT_ADD", "register:40f0:8", ["const:81fad4:8", "const:4:8"]]
+ 0081fad4 ["CALL", null, ["callee:00c58950:8"]]
- 0081d404 bytes 07df1094
+ 0081fad4 bytes 9fe31094
- 0081d424 ["COPY", "register:0:8", ["register:4040:8"]]
- 0081d424 ["INT_ADD", "register:40f0:8", ["const:81d424:8", "const:4:8"]]
- 0081d424 ["CALLIND", null, ["register:0:8"]]
+ 0081faf4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0081faf4 ["INT_ADD", "register:40f0:8", ["const:81faf4:8", "const:4:8"]]
+ 0081faf4 ["CALLIND", null, ["register:0:8"]]
- 0081d424 bytes 00013fd6
+ 0081faf4 bytes 00013fd6
~~~


<a id="compare-e1137126cf5f89ad931fef517dcfe6b5"></a>

### [`0081d438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d438.md) → [`0081fb08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081fb08.md) FUN_0081fb08

採用 · 移動量 `+0x26d0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) [`0082e904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082e/0082e904.md) [`00831768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831768.md) [`008317b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008317b4.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0081e028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081e/0081e028.md) [`00830fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00830/00830fd4.md) [`00833e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833e38.md) [`00833e84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833e84.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081d458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d438.md#insn-0081d458) · [`0081d494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d438.md#insn-0081d494) · [`0081d4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d438.md#insn-0081d4a8)
- 新版 [`0081fb28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081fb08.md#insn-0081fb28) · [`0081fb64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081fb08.md#insn-0081fb64) · [`0081fb78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081fb08.md#insn-0081fb78)

~~~diff
- 0081d458 ["INT_ADD", "register:40f0:8", ["const:81d458:8", "const:4:8"]]
- 0081d458 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0081fb28 ["INT_ADD", "register:40f0:8", ["const:81fb28:8", "const:4:8"]]
+ 0081fb28 ["CALL", null, ["callee:00c5cb00:8"]]
- 0081d458 bytes 62ef1094
+ 0081fb28 bytes f6f31094
- 0081d494 ["INT_ADD", "register:40f0:8", ["const:81d494:8", "const:4:8"]]
- 0081d494 ["CALL", null, ["callee:00c58950:8"]]
+ 0081fb64 ["INT_ADD", "register:40f0:8", ["const:81fb64:8", "const:4:8"]]
+ 0081fb64 ["CALL", null, ["callee:00c58950:8"]]
- 0081d494 bytes e3de1094
+ 0081fb64 bytes 7be31094
- 0081d4a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0081d4a8 ["INT_ADD", "register:40f0:8", ["const:81d4a8:8", "const:4:8"]]
- 0081d4a8 ["CALLIND", null, ["register:0:8"]]
+ 0081fb78 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0081fb78 ["INT_ADD", "register:40f0:8", ["const:81fb78:8", "const:4:8"]]
+ 0081fb78 ["CALLIND", null, ["register:0:8"]]
- 0081d4a8 bytes 00013fd6
+ 0081fb78 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b969d1fce2463a7b8f75463d6bc48d7"></a>

### [`0081d550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d550.md) → [`0081fc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081fc20.md) FUN_0081fc20

採用 · 移動量 `+0x26d0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0081e028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081e/0081e028.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081d588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d550.md#insn-0081d588) · [`0081d5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d550.md#insn-0081d5d0) · [`0081d5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d550.md#insn-0081d5e4)
- 新版 [`0081fc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081fc20.md#insn-0081fc58) · [`0081fca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081fc20.md#insn-0081fca0) · [`0081fcb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081fc20.md#insn-0081fcb4)

~~~diff
- 0081d588 ["INT_ADD", "register:40f0:8", ["const:81d588:8", "const:4:8"]]
- 0081d588 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0081fc58 ["INT_ADD", "register:40f0:8", ["const:81fc58:8", "const:4:8"]]
+ 0081fc58 ["CALL", null, ["callee:00c5cb00:8"]]
- 0081d588 bytes 16ef1094
+ 0081fc58 bytes aaf31094
- 0081d5d0 ["INT_ADD", "register:40f0:8", ["const:81d5d0:8", "const:4:8"]]
- 0081d5d0 ["CALL", null, ["callee:00c58950:8"]]
+ 0081fca0 ["INT_ADD", "register:40f0:8", ["const:81fca0:8", "const:4:8"]]
+ 0081fca0 ["CALL", null, ["callee:00c58950:8"]]
- 0081d5d0 bytes 94de1094
+ 0081fca0 bytes 2ce31094
- 0081d5e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0081d5e4 ["INT_ADD", "register:40f0:8", ["const:81d5e4:8", "const:4:8"]]
- 0081d5e4 ["CALLIND", null, ["register:0:8"]]
+ 0081fcb4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0081fcb4 ["INT_ADD", "register:40f0:8", ["const:81fcb4:8", "const:4:8"]]
+ 0081fcb4 ["CALLIND", null, ["register:0:8"]]
- 0081d5e4 bytes 00013fd6
+ 0081fcb4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e68d97e52b80a9648c313a52d3a2b52f"></a>

### [`0081d694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d694.md) → [`0081fd64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081fd64.md) FUN_0081fd64

採用 · 移動量 `+0x26d0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) · 呼出先 10件 [`0081ae20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081ae20.md) [`00830ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00830/00830ec8.md) [`008311a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008311a8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`0081e028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081e/0081e028.md) · 呼出先 10件 [`0081d4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081d/0081d4e8.md) [`00833598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833598.md) [`00833878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833878.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081d6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d694.md#insn-0081d6e8) · [`0081d730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d694.md#insn-0081d730) · [`0081d764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d694.md#insn-0081d764)
- 新版 [`0081fdb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081fd64.md#insn-0081fdb8) · [`0081fe00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081fd64.md#insn-0081fe00) · [`0081fe34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081fd64.md#insn-0081fe34)

~~~diff
- 0081d6e8 ["INT_ADD", "register:40f0:8", ["const:81d6e8:8", "const:4:8"]]
- 0081d6e8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0081fdb8 ["INT_ADD", "register:40f0:8", ["const:81fdb8:8", "const:4:8"]]
+ 0081fdb8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0081d6e8 bytes b6ee1094
+ 0081fdb8 bytes 4af31094
- 0081d730 ["INT_ADD", "register:40f0:8", ["const:81d730:8", "const:4:8"]]
- 0081d730 ["CALL", null, ["callee:00c58920:8"]]
+ 0081fe00 ["INT_ADD", "register:40f0:8", ["const:81fe00:8", "const:4:8"]]
+ 0081fe00 ["CALL", null, ["callee:00c58920:8"]]
- 0081d730 bytes 30de1094
+ 0081fe00 bytes c8e21094
- 0081d764 ["INT_ADD", "register:40f0:8", ["const:81d764:8", "const:4:8"]]
- 0081d764 ["CALL", null, ["callee:00833598:8"]]
+ 0081fe34 ["INT_ADD", "register:40f0:8", ["const:81fe34:8", "const:4:8"]]
+ 0081fe34 ["CALL", null, ["callee:00833598:8"]]
- 0081d764 bytes d94d0094
+ 0081fe34 bytes d94d0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f722e9055e2c86a460e20d9c1bb8b805"></a>

### [`0081d84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d84c.md) → [`0081ff1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081ff1c.md) FUN_0081ff1c

採用 · 移動量 `+0x26d0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00822778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00822/00822778.md) · 呼出先 5件 [`008313d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008313d0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00824e48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00824/00824e48.md) · 呼出先 5件 [`00833aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833aa0.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081d8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d84c.md#insn-0081d8ec) · [`0081d904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d84c.md#insn-0081d904) · [`0081d914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d84c.md#insn-0081d914)
- 新版 [`0081ffbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081ff1c.md#insn-0081ffbc) · [`0081ffd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081ff1c.md#insn-0081ffd4) · [`0081ffe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081ff1c.md#insn-0081ffe4)

~~~diff
- 0081d8ec ["INT_ADD", "register:40f0:8", ["const:81d8ec:8", "const:4:8"]]
- 0081d8ec ["CALL", null, ["callee:00c5cae0:8"]]
+ 0081ffbc ["INT_ADD", "register:40f0:8", ["const:81ffbc:8", "const:4:8"]]
+ 0081ffbc ["CALL", null, ["callee:00c5cae0:8"]]
- 0081d8ec bytes 35ee1094
+ 0081ffbc bytes c9f21094
- 0081d904 ["INT_ADD", "register:40f0:8", ["const:81d904:8", "const:4:8"]]
- 0081d904 ["CALL", null, ["callee:00c5cc50:8"]]
+ 0081ffd4 ["INT_ADD", "register:40f0:8", ["const:81ffd4:8", "const:4:8"]]
+ 0081ffd4 ["CALL", null, ["callee:00c5cc50:8"]]
- 0081d904 bytes 8bee1094
+ 0081ffd4 bytes 1ff31094
- 0081d914 ["INT_ADD", "register:40f0:8", ["const:81d914:8", "const:4:8"]]
- 0081d914 ["CALL", null, ["callee:00833aa0:8"]]
+ 0081ffe4 ["INT_ADD", "register:40f0:8", ["const:81ffe4:8", "const:4:8"]]
+ 0081ffe4 ["CALL", null, ["callee:00833aa0:8"]]
- 0081d914 bytes af4e0094
+ 0081ffe4 bytes af4e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c9440c4c18d26751d85b4e175aea629"></a>

### [`0081d938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d938.md) → [`00820008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00820/00820008.md) FUN_00820008

採用 · 移動量 `+0x26d0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00823f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823f34.md) [`00824074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824074.md) [`00824154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824154.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 3件 [`00826604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00826/00826604.md) [`00826744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00826/00826744.md) [`00826824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00826/00826824.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081d9ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d938.md#insn-0081d9ec) · [`0081da20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d938.md#insn-0081da20)
- 新版 [`008200bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00820/00820008.md#insn-008200bc) · [`008200f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00820/00820008.md#insn-008200f0)

~~~diff
- 0081d9ec ["INT_ADD", "register:40f0:8", ["const:81d9ec:8", "const:4:8"]]
- 0081d9ec ["CALL", null, ["callee:00c5cae0:8"]]
+ 008200bc ["INT_ADD", "register:40f0:8", ["const:8200bc:8", "const:4:8"]]
+ 008200bc ["CALL", null, ["callee:00c5cae0:8"]]
- 0081d9ec bytes f5ed1094
+ 008200bc bytes 89f21094
- 0081da20 ["INT_ADD", "register:40f0:8", ["const:81da20:8", "const:4:8"]]
- 0081da20 ["CALL", null, ["callee:0043e144:8"]]
+ 008200f0 ["INT_ADD", "register:40f0:8", ["const:8200f0:8", "const:4:8"]]
+ 008200f0 ["CALL", null, ["callee:0043e144:8"]]
- 0081da20 bytes 3d79f097
+ 008200f0 bytes 1578f097
~~~


<a id="compare-18bc76029c55d7796e6e780116bae173"></a>

### [`00821860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00821/00821860.md) → [`00823f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00823/00823f30.md) FUN_00823f30

採用 · 移動量 `+0x26d0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`008213dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00821/008213dc.md) [`00823ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823ddc.md) [`00824154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824154.md) [`008311bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008311bc.md) · 呼出先 10件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`0081aeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081aeb8.md) [`008311a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008311a8.md) [`008312cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008312cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 4件 [`00823aac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00823/00823aac.md) [`008264ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00826/008264ac.md) [`00826824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00826/00826824.md) [`0083388c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/0083388c.md) · 呼出先 10件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`0081d580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081d/0081d580.md) [`00833878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833878.md) [`0083399c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/0083399c.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008218b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00821/00821860.md#insn-008218b8) · [`008218d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00821/00821860.md#insn-008218d0) · [`008218fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00821/00821860.md#insn-008218fc)
- 新版 [`00823f88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00823/00823f30.md#insn-00823f88) · [`00823fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00823/00823f30.md#insn-00823fa0) · [`00823fcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00823/00823f30.md#insn-00823fcc)

~~~diff
- 008218b8 ["INT_ADD", "register:40f0:8", ["const:8218b8:8", "const:4:8"]]
- 008218b8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00823f88 ["INT_ADD", "register:40f0:8", ["const:823f88:8", "const:4:8"]]
+ 00823f88 ["CALL", null, ["callee:00c5cae0:8"]]
- 008218b8 bytes 42de1094
+ 00823f88 bytes d6e21094
- 008218d0 ["INT_ADD", "register:40f0:8", ["const:8218d0:8", "const:4:8"]]
- 008218d0 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00823fa0 ["INT_ADD", "register:40f0:8", ["const:823fa0:8", "const:4:8"]]
+ 00823fa0 ["CALL", null, ["callee:00c5cc50:8"]]
- 008218d0 bytes 98de1094
+ 00823fa0 bytes 2ce31094
- 008218fc ["INT_ADD", "register:40f0:8", ["const:8218fc:8", "const:4:8"]]
- 008218fc ["CALL", null, ["callee:00c58920:8"]]
+ 00823fcc ["INT_ADD", "register:40f0:8", ["const:823fcc:8", "const:4:8"]]
+ 00823fcc ["CALL", null, ["callee:00c58920:8"]]
- 008218fc bytes bdcd1094
+ 00823fcc bytes 55d21094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01a4e8f957a42a3db070cd14cc76f75e"></a>

### [`00823f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823f34.md) → [`00826604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00826/00826604.md) FUN_00826604

採用 · 移動量 `+0x26d0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00824154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824154.md) · 呼出先 3件 [`0049f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md) [`0081d938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d938.md) [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)
- 新版 呼出元 1件 [`00826824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00826/00826824.md) · 呼出先 3件 [`004a1990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1990.md) [`00820008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00820/00820008.md) [`00c5d0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00823fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823f34.md#insn-00823fa4) · [`00823fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823f34.md#insn-00823fd8) · [`00824070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823f34.md#insn-00824070)
- 新版 [`00826674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00826/00826604.md#insn-00826674) · [`008266a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00826/00826604.md#insn-008266a8) · [`00826740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00826/00826604.md#insn-00826740)

~~~diff
- 00823fa4 ["INT_ADD", "register:40f0:8", ["const:823fa4:8", "const:4:8"]]
- 00823fa4 ["CALL", null, ["callee:00c5d0a0:8"]]
+ 00826674 ["INT_ADD", "register:40f0:8", ["const:826674:8", "const:4:8"]]
+ 00826674 ["CALL", null, ["callee:00c5d0a0:8"]]
- 00823fa4 bytes f7d51094
+ 00826674 bytes 8bda1094
- 00823fd8 ["INT_ADD", "register:40f0:8", ["const:823fd8:8", "const:4:8"]]
- 00823fd8 ["CALL", null, ["callee:00c5d0a0:8"]]
+ 008266a8 ["INT_ADD", "register:40f0:8", ["const:8266a8:8", "const:4:8"]]
+ 008266a8 ["CALL", null, ["callee:00c5d0a0:8"]]
- 00823fd8 bytes ead51094
+ 008266a8 bytes 7eda1094
- 00824070 ["INT_ADD", "register:40f0:8", ["const:824070:8", "const:4:8"]]
- 00824070 ["CALL", null, ["callee:004a1990:8"]]
+ 00826740 ["INT_ADD", "register:40f0:8", ["const:826740:8", "const:4:8"]]
+ 00826740 ["CALL", null, ["callee:004a1990:8"]]
- 00824070 bytes bcedf197
+ 00826740 bytes 94ecf197
~~~


<a id="compare-3939b355ef37b62ec2f88a6014520ac9"></a>

### [`00824074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824074.md) → [`00826744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00826/00826744.md) FUN_00826744

採用 · 移動量 `+0x26d0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00824154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824154.md) · 呼出先 3件 [`0049f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md) [`0081d938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d938.md) [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)
- 新版 呼出元 1件 [`00826824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00826/00826824.md) · 呼出先 3件 [`004a1990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1990.md) [`00820008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00820/00820008.md) [`00c5d0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00824104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824074.md#insn-00824104) · [`00824150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824074.md#insn-00824150)
- 新版 [`008267d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00826/00826744.md#insn-008267d4) · [`00826820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00826/00826744.md#insn-00826820)

~~~diff
- 00824104 ["INT_ADD", "register:40f0:8", ["const:824104:8", "const:4:8"]]
- 00824104 ["CALL", null, ["callee:00c5d0a0:8"]]
+ 008267d4 ["INT_ADD", "register:40f0:8", ["const:8267d4:8", "const:4:8"]]
+ 008267d4 ["CALL", null, ["callee:00c5d0a0:8"]]
- 00824104 bytes 9fd51094
+ 008267d4 bytes 33da1094
- 00824150 ["INT_ADD", "register:40f0:8", ["const:824150:8", "const:4:8"]]
- 00824150 ["CALL", null, ["callee:004a1990:8"]]
+ 00826820 ["INT_ADD", "register:40f0:8", ["const:826820:8", "const:4:8"]]
+ 00826820 ["CALL", null, ["callee:004a1990:8"]]
- 00824150 bytes 84edf197
+ 00826820 bytes 5cecf197
~~~


<a id="compare-b83f564e94e5fd3c5061029dbd7c4f6b"></a>

### [`0082c644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082c/0082c644.md) → [`0082ed14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082e/0082ed14.md) FUN_0082ed14

採用 · 移動量 `+0x26d0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0082bdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082b/0082bdb4.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00832c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00832/00832c54.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0082e484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082e/0082e484.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00835324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00835/00835324.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0082c694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082c/0082c644.md#insn-0082c694) · [`0082c6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082c/0082c644.md#insn-0082c6c4) · [`0082c6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082c/0082c644.md#insn-0082c6d8)
- 新版 [`0082ed64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082e/0082ed14.md#insn-0082ed64) · [`0082ed94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082e/0082ed14.md#insn-0082ed94) · [`0082eda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082e/0082ed14.md#insn-0082eda8)

~~~diff
- 0082c694 ["INT_ADD", "register:40f0:8", ["const:82c694:8", "const:4:8"]]
- 0082c694 ["CALL", null, ["callee:0043e144:8"]]
+ 0082ed64 ["INT_ADD", "register:40f0:8", ["const:82ed64:8", "const:4:8"]]
+ 0082ed64 ["CALL", null, ["callee:0043e144:8"]]
- 0082c694 bytes 203ef097
+ 0082ed64 bytes f83cf097
- 0082c6c4 ["INT_ADD", "register:40f0:8", ["const:82c6c4:8", "const:4:8"]]
- 0082c6c4 ["CALL", null, ["callee:00835324:8"]]
+ 0082ed94 ["INT_ADD", "register:40f0:8", ["const:82ed94:8", "const:4:8"]]
+ 0082ed94 ["CALL", null, ["callee:00835324:8"]]
- 0082c6c4 bytes 64190094
+ 0082ed94 bytes 64190094
- 0082c6d8 ["INT_ADD", "register:40f0:8", ["const:82c6d8:8", "const:4:8"]]
- 0082c6d8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0082eda8 ["INT_ADD", "register:40f0:8", ["const:82eda8:8", "const:4:8"]]
+ 0082eda8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0082c6d8 bytes bab21094
+ 0082eda8 bytes 4eb71094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e12ac987e6e2550def1e68447ef98ca"></a>

### [`0082f05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082f/0082f05c.md) → [`00831730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00831/00831730.md) FUN_00831730

採用 · 移動量 `+0x26d4` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008409e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00840/008409e0.md) · 呼出先 2件 [`0046eb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eb34.md) [`0046f268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f268.md)
- 新版 呼出元 1件 [`0084311c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00843/0084311c.md) · 呼出先 2件 [`00470d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d64.md) [`00471498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/00471498.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0082f070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082f/0082f05c.md#insn-0082f070) · [`0082f078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082f/0082f05c.md#insn-0082f078)
- 新版 [`00831744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00831/00831730.md#insn-00831744) · [`0083174c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00831/00831730.md#insn-0083174c)

~~~diff
- 0082f070 ["INT_ADD", "register:40f0:8", ["const:82f070:8", "const:4:8"]]
- 0082f070 ["CALL", null, ["callee:00471498:8"]]
+ 00831744 ["INT_ADD", "register:40f0:8", ["const:831744:8", "const:4:8"]]
+ 00831744 ["CALL", null, ["callee:00471498:8"]]
- 0082f070 bytes 7e00f197
+ 00831744 bytes 55fff097
- 0082f078 ["INT_ADD", "register:40f0:8", ["const:82f078:8", "const:4:8"]]
- 0082f078 ["CALL", null, ["callee:00470d64:8"]]
+ 0083174c ["INT_ADD", "register:40f0:8", ["const:83174c:8", "const:4:8"]]
+ 0083174c ["CALL", null, ["callee:00470d64:8"]]
- 0082f078 bytes affef097
+ 0083174c bytes 86fdf097
~~~


<a id="compare-cbe599fcd5618587eaed80302e9d646e"></a>

### [`008311bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008311bc.md) → [`0083388c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/0083388c.md) FUN_0083388c

採用 · 移動量 `+0x26d0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0082e904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082e/0082e904.md) [`00831954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831954.md) · 呼出先 7件 [`0081b908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b908.md) [`00821860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00821/00821860.md) [`008313d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008313d0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)
- 新版 呼出元 2件 [`00830fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00830/00830fd4.md) [`00834024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00834/00834024.md) · 呼出先 7件 [`0081dfd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081d/0081dfd8.md) [`00823f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00823/00823f30.md) [`00833aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833aa0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00831200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008311bc.md#insn-00831200) · [`0083120c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008311bc.md#insn-0083120c) · [`00831258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008311bc.md#insn-00831258)
- 新版 [`008338d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/0083388c.md#insn-008338d0) · [`008338dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/0083388c.md#insn-008338dc) · [`00833928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/0083388c.md#insn-00833928)

~~~diff
- 00831200 ["INT_ADD", "register:40f0:8", ["const:831200:8", "const:4:8"]]
- 00831200 ["CALL", null, ["callee:00c58920:8"]]
+ 008338d0 ["INT_ADD", "register:40f0:8", ["const:8338d0:8", "const:4:8"]]
+ 008338d0 ["CALL", null, ["callee:00c58920:8"]]
- 00831200 bytes 7c8f1094
+ 008338d0 bytes 14941094
- 0083120c ["INT_ADD", "register:40f0:8", ["const:83120c:8", "const:4:8"]]
- 0083120c ["CALL", null, ["callee:00823f30:8"]]
+ 008338dc ["INT_ADD", "register:40f0:8", ["const:8338dc:8", "const:4:8"]]
+ 008338dc ["CALL", null, ["callee:00823f30:8"]]
- 0083120c bytes 95c1ff97
+ 008338dc bytes 95c1ff97
- 00831258 ["INT_ADD", "register:40f0:8", ["const:831258:8", "const:4:8"]]
- 00831258 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00833928 ["INT_ADD", "register:40f0:8", ["const:833928:8", "const:4:8"]]
+ 00833928 ["CALL", null, ["callee:00c5cae0:8"]]
- 00831258 bytes da9f1094
+ 00833928 bytes 6ea41094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb96b44fe6a7069d62966110d81191f2"></a>

### [`008312cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008312cc.md) → [`0083399c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/0083399c.md) FUN_0083399c

採用 · 移動量 `+0x26d0` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00821860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00821/00821860.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00823f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00823/00823f30.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0083133c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008312cc.md#insn-0083133c) · [`00831350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008312cc.md#insn-00831350) · [`00831358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008312cc.md#insn-00831358)
- 新版 [`00833a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/0083399c.md#insn-00833a0c) · [`00833a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/0083399c.md#insn-00833a20) · [`00833a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/0083399c.md#insn-00833a28)

~~~diff
- 0083133c ["INT_ADD", "register:40f0:8", ["const:83133c:8", "const:4:8"]]
- 0083133c ["CALL", null, ["callee:00c58950:8"]]
+ 00833a0c ["INT_ADD", "register:40f0:8", ["const:833a0c:8", "const:4:8"]]
+ 00833a0c ["CALL", null, ["callee:00c58950:8"]]
- 0083133c bytes 398f1094
+ 00833a0c bytes d1931094
- 00831350 ["COPY", "register:0:8", ["register:4040:8"]]
- 00831350 ["INT_ADD", "register:40f0:8", ["const:831350:8", "const:4:8"]]
- 00831350 ["CALLIND", null, ["register:0:8"]]
+ 00833a20 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00833a20 ["INT_ADD", "register:40f0:8", ["const:833a20:8", "const:4:8"]]
+ 00833a20 ["CALLIND", null, ["register:0:8"]]
- 00831350 bytes 00013fd6
+ 00833a20 bytes 00013fd6
- 00831358 ["INT_ADD", "register:40f0:8", ["const:831358:8", "const:4:8"]]
- 00831358 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00833a28 ["INT_ADD", "register:40f0:8", ["const:833a28:8", "const:4:8"]]
+ 00833a28 ["CALL", null, ["callee:00c5cad0:8"]]
- 00831358 bytes 969f1094
+ 00833a28 bytes 2aa41094
~~~


<a id="compare-145cb9d8f49844643fa74efaf1bb7c98"></a>

### [`00831380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831380.md) → [`00833a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833a50.md) FUN_00833a50

採用 · 移動量 `+0x26d0` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`008168a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00816/008168a0.md) [`00831380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831380.md) [`008489bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/008489bc.md) · 呼出先 2件 [`00831380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831380.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`00818f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00818/00818f68.md) [`00833a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833a50.md) [`0084b104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b104.md) · 呼出先 2件 [`00833a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833a50.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0083139c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831380.md#insn-0083139c) · [`008313a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831380.md#insn-008313a8) · [`008313b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831380.md#insn-008313b8)
- 新版 [`00833a6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833a50.md#insn-00833a6c) · [`00833a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833a50.md#insn-00833a78) · [`00833a88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833a50.md#insn-00833a88)

~~~diff
- 0083139c ["INT_ADD", "register:40f0:8", ["const:83139c:8", "const:4:8"]]
- 0083139c ["CALL", null, ["local:b0:8"]]
+ 00833a6c ["INT_ADD", "register:40f0:8", ["const:833a6c:8", "const:4:8"]]
+ 00833a6c ["CALL", null, ["local:b0:8"]]
- 0083139c bytes f9ffff97
+ 00833a6c bytes f9ffff97
- 008313a8 ["INT_ADD", "register:40f0:8", ["const:8313a8:8", "const:4:8"]]
- 008313a8 ["CALL", null, ["local:b0:8"]]
+ 00833a78 ["INT_ADD", "register:40f0:8", ["const:833a78:8", "const:4:8"]]
+ 00833a78 ["CALL", null, ["local:b0:8"]]
- 008313a8 bytes f6ffff97
+ 00833a78 bytes f6ffff97
- 008313b8 ["INT_ADD", "register:40f0:8", ["const:8313b8:8", "const:4:8"]]
- 008313b8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00833a88 ["INT_ADD", "register:40f0:8", ["const:833a88:8", "const:4:8"]]
+ 00833a88 ["CALL", null, ["callee:00c5cb00:8"]]
- 008313b8 bytes 8a9f1094
+ 00833a88 bytes 1ea41094
~~~


<a id="compare-276cd8c79af64b30037f1b08f8ddbdf1"></a>

### [`00831494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831494.md) → [`00833b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833b64.md) FUN_00833b64

採用 · 移動量 `+0x26d0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0081e028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081e/0081e028.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008314b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831494.md#insn-008314b0) · [`008314c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831494.md#insn-008314c0)
- 新版 [`00833b80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833b64.md#insn-00833b80) · [`00833b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833b64.md#insn-00833b90)

~~~diff
- 008314b0 ["INT_ADD", "register:40f0:8", ["const:8314b0:8", "const:4:8"]]
- 008314b0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00833b80 ["INT_ADD", "register:40f0:8", ["const:833b80:8", "const:4:8"]]
+ 00833b80 ["CALL", null, ["callee:00c5cb00:8"]]
- 008314b0 bytes 4c9f1094
+ 00833b80 bytes e0a31094
- 008314c0 ["INT_ADD", "register:40f0:8", ["const:8314c0:8", "const:4:8"]]
- 008314c0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00833b90 ["INT_ADD", "register:40f0:8", ["const:833b90:8", "const:4:8"]]
+ 00833b90 ["CALL", null, ["callee:00c5cb00:8"]]
- 008314c0 bytes 489f1094
+ 00833b90 bytes dca31094
~~~


<a id="compare-3320a571c6582dbc28b95f919f999059"></a>

### [`008314ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008314ec.md) → [`00833bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833bbc.md) FUN_00833bbc

採用 · 移動量 `+0x26d0` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) [`008314ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008314ec.md) [`008489bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/008489bc.md) · 呼出先 4件 [`008314ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008314ec.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0081e028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081e/0081e028.md) [`00833bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833bbc.md) [`0084b104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b104.md) · 呼出先 4件 [`00833bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833bbc.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00831508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008314ec.md#insn-00831508) · [`00831514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008314ec.md#insn-00831514) · [`00831528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008314ec.md#insn-00831528)
- 新版 [`00833bd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833bbc.md#insn-00833bd8) · [`00833be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833bbc.md#insn-00833be4) · [`00833bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833bbc.md#insn-00833bf8)

~~~diff
- 00831508 ["INT_ADD", "register:40f0:8", ["const:831508:8", "const:4:8"]]
- 00831508 ["CALL", null, ["local:b0:8"]]
+ 00833bd8 ["INT_ADD", "register:40f0:8", ["const:833bd8:8", "const:4:8"]]
+ 00833bd8 ["CALL", null, ["local:b0:8"]]
- 00831508 bytes f9ffff97
+ 00833bd8 bytes f9ffff97
- 00831514 ["INT_ADD", "register:40f0:8", ["const:831514:8", "const:4:8"]]
- 00831514 ["CALL", null, ["local:b0:8"]]
+ 00833be4 ["INT_ADD", "register:40f0:8", ["const:833be4:8", "const:4:8"]]
+ 00833be4 ["CALL", null, ["local:b0:8"]]
- 00831514 bytes f6ffff97
+ 00833be4 bytes f6ffff97
- 00831528 ["INT_ADD", "register:40f0:8", ["const:831528:8", "const:4:8"]]
- 00831528 ["CALL", null, ["callee:00c58950:8"]]
+ 00833bf8 ["INT_ADD", "register:40f0:8", ["const:833bf8:8", "const:4:8"]]
+ 00833bf8 ["CALL", null, ["callee:00c58950:8"]]
- 00831528 bytes be8e1094
+ 00833bf8 bytes 56931094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-23f950b0b9edaf6fefec68a64645bc4c"></a>

### [`008315a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008315a8.md) → [`00833c78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833c78.md) FUN_00833c78

採用 · 移動量 `+0x26d0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0083159c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/0083159c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00833c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833c6c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008315c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008315a8.md#insn-008315c4) · [`008315d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008315a8.md#insn-008315d4) · [`008315e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008315a8.md#insn-008315e4)
- 新版 [`00833c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833c78.md#insn-00833c94) · [`00833ca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833c78.md#insn-00833ca4) · [`00833cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833c78.md#insn-00833cb4)

~~~diff
- 008315c4 ["INT_ADD", "register:40f0:8", ["const:8315c4:8", "const:4:8"]]
- 008315c4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00833c94 ["INT_ADD", "register:40f0:8", ["const:833c94:8", "const:4:8"]]
+ 00833c94 ["CALL", null, ["callee:00c5cb00:8"]]
- 008315c4 bytes 079f1094
+ 00833c94 bytes 9ba31094
- 008315d4 ["INT_ADD", "register:40f0:8", ["const:8315d4:8", "const:4:8"]]
- 008315d4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00833ca4 ["INT_ADD", "register:40f0:8", ["const:833ca4:8", "const:4:8"]]
+ 00833ca4 ["CALL", null, ["callee:00c5cb00:8"]]
- 008315d4 bytes 039f1094
+ 00833ca4 bytes 97a31094
- 008315e4 ["INT_ADD", "register:40f0:8", ["const:8315e4:8", "const:4:8"]]
- 008315e4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00833cb4 ["INT_ADD", "register:40f0:8", ["const:833cb4:8", "const:4:8"]]
+ 00833cb4 ["CALL", null, ["callee:00c5cb00:8"]]
- 008315e4 bytes ff9e1094
+ 00833cb4 bytes 93a31094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-829e1d14f910f33508b6dc1c5d8a6ab1"></a>

### [`00831768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831768.md) → [`00833e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833e38.md) FUN_00833e38

採用 · 移動量 `+0x26d0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 11件 [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) [`0081da48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081da48.md) [`00824154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824154.md) [`008249a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/008249a4.md) [`0082a4d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082a/0082a4d8.md) · 呼出先 3件 [`0081d438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d438.md) [`00831768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831768.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 11件 [`0081e028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081e/0081e028.md) [`00820118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00820/00820118.md) [`00826824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00826/00826824.md) [`00827074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00827/00827074.md) [`0082cba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082c/0082cba8.md) · 呼出先 3件 [`0081fb08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081fb08.md) [`00833e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833e38.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00831788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831768.md#insn-00831788) · [`00831794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831768.md#insn-00831794) · [`0083179c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831768.md#insn-0083179c)
- 新版 [`00833e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833e38.md#insn-00833e58) · [`00833e64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833e38.md#insn-00833e64) · [`00833e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833e38.md#insn-00833e6c)

~~~diff
- 00831788 ["INT_ADD", "register:40f0:8", ["const:831788:8", "const:4:8"]]
- 00831788 ["CALL", null, ["local:b0:8"]]
+ 00833e58 ["INT_ADD", "register:40f0:8", ["const:833e58:8", "const:4:8"]]
+ 00833e58 ["CALL", null, ["local:b0:8"]]
- 00831788 bytes f8ffff97
+ 00833e58 bytes f8ffff97
- 00831794 ["INT_ADD", "register:40f0:8", ["const:831794:8", "const:4:8"]]
- 00831794 ["CALL", null, ["local:b0:8"]]
+ 00833e64 ["INT_ADD", "register:40f0:8", ["const:833e64:8", "const:4:8"]]
+ 00833e64 ["CALL", null, ["local:b0:8"]]
- 00831794 bytes f5ffff97
+ 00833e64 bytes f5ffff97
- 0083179c ["INT_ADD", "register:40f0:8", ["const:83179c:8", "const:4:8"]]
- 0083179c ["CALL", null, ["callee:0081fb08:8"]]
+ 00833e6c ["INT_ADD", "register:40f0:8", ["const:833e6c:8", "const:4:8"]]
+ 00833e6c ["CALL", null, ["callee:0081fb08:8"]]
- 0083179c bytes 27afff97
+ 00833e6c bytes 27afff97
~~~



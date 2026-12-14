# v16.0.4 → v16.1.0 · 要調査の変更候補 (21)

[一覧の目次](README.md)

<a id="compare-23e075e1f7463a3de3d80fb4dcd08745"></a>

### [`008fd694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd694.md) → [`008ffe5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008ffe5c.md) FUN_008ffe5c

採用 · 移動量 `+0x27c8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`008fd7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd7c8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`009d4788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d4/009d4788.md) · 呼出先 3件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`008fff90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008fff90.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008fd73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd694.md#insn-008fd73c) · [`008fd770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd694.md#insn-008fd770) · [`008fd7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd694.md#insn-008fd7bc)
- 新版 [`008fff04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008ffe5c.md#insn-008fff04) · [`008fff38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008ffe5c.md#insn-008fff38) · [`008fff84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008ffe5c.md#insn-008fff84)

~~~diff
- 008fd73c ["INT_ADD", "register:40f0:8", ["const:8fd73c:8", "const:4:8"]]
- 008fd73c ["CALL", null, ["callee:00c5cae0:8"]]
+ 008fff04 ["INT_ADD", "register:40f0:8", ["const:8fff04:8", "const:4:8"]]
+ 008fff04 ["CALL", null, ["callee:00c5cae0:8"]]
- 008fd73c bytes a16e0d94
+ 008fff04 bytes f7720d94
- 008fd770 ["INT_ADD", "register:40f0:8", ["const:8fd770:8", "const:4:8"]]
- 008fd770 ["CALL", null, ["callee:0043e144:8"]]
+ 008fff38 ["INT_ADD", "register:40f0:8", ["const:8fff38:8", "const:4:8"]]
+ 008fff38 ["CALL", null, ["callee:0043e144:8"]]
- 008fd770 bytes e9f9ec97
+ 008fff38 bytes 83f8ec97
- 008fd7bc ["INT_ADD", "register:40f0:8", ["const:8fd7bc:8", "const:4:8"]]
- 008fd7bc ["CALL", null, ["callee:008fff90:8"]]
+ 008fff84 ["INT_ADD", "register:40f0:8", ["const:8fff84:8", "const:4:8"]]
+ 008fff84 ["CALL", null, ["callee:008fff90:8"]]
- 008fd7bc bytes 03000094
+ 008fff84 bytes 03000094
~~~


<a id="compare-2b4fdbddaf4bfdf36cecccdbf34fca0a"></a>

### [`008fd7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd7c8.md) → [`008fff90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008fff90.md) FUN_008fff90

採用 · 移動量 `+0x27c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008fd694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd694.md) · 呼出先 3件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008ffe5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008ffe5c.md) · 呼出先 3件 [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008fd878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd7c8.md#insn-008fd878) · [`008fd880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd7c8.md#insn-008fd880) · [`008fd934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd7c8.md#insn-008fd934)
- 新版 [`00900040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008fff90.md#insn-00900040) · [`00900048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008fff90.md#insn-00900048) · [`009000fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008fff90.md#insn-009000fc)

~~~diff
- 008fd878 ["INT_ADD", "register:40f0:8", ["const:8fd878:8", "const:4:8"]]
- 008fd878 ["CALL", null, ["callee:00496bb0:8"]]
+ 00900040 ["INT_ADD", "register:40f0:8", ["const:900040:8", "const:4:8"]]
+ 00900040 ["CALL", null, ["callee:00496bb0:8"]]
- 008fd878 bytes 425cee97
+ 00900040 bytes dc5aee97
- 008fd880 ["INT_ADD", "register:40f0:8", ["const:8fd880:8", "const:4:8"]]
- 008fd880 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00900048 ["INT_ADD", "register:40f0:8", ["const:900048:8", "const:4:8"]]
+ 00900048 ["CALL", null, ["callee:00c5cb00:8"]]
- 008fd880 bytes 586e0d94
+ 00900048 bytes ae720d94
- 008fd934 ["INT_ADD", "register:40f0:8", ["const:8fd934:8", "const:4:8"]]
- 008fd934 ["CALL", null, ["callee:00496bb0:8"]]
+ 009000fc ["INT_ADD", "register:40f0:8", ["const:9000fc:8", "const:4:8"]]
+ 009000fc ["CALL", null, ["callee:00496bb0:8"]]
- 008fd934 bytes 135cee97
+ 009000fc bytes ad5aee97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9cde3aebca4ddb5958a8701b888b1266"></a>

### [`008ff94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ff/008ff94c.md) → [`00902114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902114.md) FUN_00902114

採用 · 移動量 `+0x27c8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008ff964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ff/008ff94c.md#insn-008ff964) · [`008ff970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ff/008ff94c.md#insn-008ff970)
- 新版 [`0090212c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902114.md#insn-0090212c) · [`00902138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902114.md#insn-00902138)

~~~diff
- 008ff964 ["INT_ADD", "register:40f0:8", ["const:8ff964:8", "const:4:8"]]
- 008ff964 ["CALL", null, ["callee:005c3dc8:8"]]
+ 0090212c ["INT_ADD", "register:40f0:8", ["const:90212c:8", "const:4:8"]]
+ 0090212c ["CALL", null, ["callee:005c3dc8:8"]]
- 008ff964 bytes 8e08f397
+ 0090212c bytes 2707f397
- 008ff970 ["INT_ADD", "register:40f0:8", ["const:8ff970:8", "const:4:8"]]
- 008ff970 ["CALL", null, ["callee:005c3dc8:8"]]
+ 00902138 ["INT_ADD", "register:40f0:8", ["const:902138:8", "const:4:8"]]
+ 00902138 ["CALL", null, ["callee:005c3dc8:8"]]
- 008ff970 bytes 8b08f397
+ 00902138 bytes 2407f397
~~~


<a id="compare-5862ad57001efbc27086ec80c581731e"></a>

### [`0090078c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/0090078c.md) → [`00902f58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902f58.md) FUN_00902f58

採用 · 移動量 `+0x27cc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008fe868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fe/008fe868.md) · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00901030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00901/00901030.md) · 呼出先 2件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009007a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/0090078c.md#insn-009007a4) · [`009007b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/0090078c.md#insn-009007b0) · [`009007c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/0090078c.md#insn-009007c0)
- 新版 [`00902f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902f58.md#insn-00902f70) · [`00902f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902f58.md#insn-00902f7c) · [`00902f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902f58.md#insn-00902f8c)

~~~diff
- 009007a4 ["INT_ADD", "register:40f0:8", ["const:9007a4:8", "const:4:8"]]
- 009007a4 ["CALL", null, ["callee:005c3dc8:8"]]
+ 00902f70 ["INT_ADD", "register:40f0:8", ["const:902f70:8", "const:4:8"]]
+ 00902f70 ["CALL", null, ["callee:005c3dc8:8"]]
- 009007a4 bytes fe04f397
+ 00902f70 bytes 9603f397
- 009007b0 ["INT_ADD", "register:40f0:8", ["const:9007b0:8", "const:4:8"]]
- 009007b0 ["CALL", null, ["callee:005c3dc8:8"]]
+ 00902f7c ["INT_ADD", "register:40f0:8", ["const:902f7c:8", "const:4:8"]]
+ 00902f7c ["CALL", null, ["callee:005c3dc8:8"]]
- 009007b0 bytes fb04f397
+ 00902f7c bytes 9303f397
- 009007c0 ["INT_ADD", "register:40f0:8", ["const:9007c0:8", "const:4:8"]]
- 009007c0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00902f8c ["INT_ADD", "register:40f0:8", ["const:902f8c:8", "const:4:8"]]
+ 00902f8c ["CALL", null, ["callee:00c5cb00:8"]]
- 009007c0 bytes 88620d94
+ 00902f8c bytes dd660d94
~~~


<a id="compare-94a312a6950074fe22c43930e3ab936d"></a>

### [`00904ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00904/00904ce4.md) → [`009074b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/009074b0.md) FUN_009074b0

採用 · 移動量 `+0x27cc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 2件 [`00904d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00904/00904d08.md) [`00904fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00904/00904fd8.md)
- 新版 呼出元 1件 [`00b2dba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2dba4.md) · 呼出先 2件 [`009074d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/009074d4.md) [`009077a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/009077a4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00904cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00904/00904ce4.md#insn-00904cf4)
- 新版 [`009074c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/009074b0.md#insn-009074c0)

~~~diff
- 00904cf4 ["INT_ADD", "register:40f0:8", ["const:904cf4:8", "const:4:8"]]
- 00904cf4 ["CALL", null, ["callee:009074d4:8"]]
+ 009074c0 ["INT_ADD", "register:40f0:8", ["const:9074c0:8", "const:4:8"]]
+ 009074c0 ["CALL", null, ["callee:009074d4:8"]]
- 00904cf4 bytes 05000094
+ 009074c0 bytes 05000094
~~~


<a id="compare-7ba5a3d84f04493dd2b2fb1bd73234fb"></a>

### [`0090560c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/0090560c.md) → [`00907dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907dd8.md) FUN_00907dd8

採用 · 移動量 `+0x27cc` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 1件 [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 1件 [`00482898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482898.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00905620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/0090560c.md#insn-00905620)
- 新版 [`00907dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907dd8.md#insn-00907dec)

~~~diff
- 00905620 ["INT_ADD", "register:40f0:8", ["const:905620:8", "const:4:8"]]
- 00905620 ["CALL", null, ["callee:00482898:8"]]
+ 00907dec ["INT_ADD", "register:40f0:8", ["const:907dec:8", "const:4:8"]]
+ 00907dec ["CALL", null, ["callee:00482898:8"]]
- 00905620 bytes 12eced97
+ 00907dec bytes abeaed97
~~~


<a id="compare-70a1ebdca29427257c3efe3596654273"></a>

### [`0090565c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/0090565c.md) → [`00907e28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907e28.md) FUN_00907e28

採用 · 移動量 `+0x27cc` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00904d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00904/00904d08.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009057e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/009057e0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009074d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/009074d4.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00907fac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907fac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009056e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/0090565c.md#insn-009056e4) · [`0090579c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/0090565c.md#insn-0090579c) · [`009057b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/0090565c.md#insn-009057b8)
- 新版 [`00907eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907e28.md#insn-00907eb0) · [`00907f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907e28.md#insn-00907f68) · [`00907f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907e28.md#insn-00907f84)

~~~diff
- 009056e4 ["INT_ADD", "register:40f0:8", ["const:9056e4:8", "const:4:8"]]
- 009056e4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00907eb0 ["INT_ADD", "register:40f0:8", ["const:907eb0:8", "const:4:8"]]
+ 00907eb0 ["CALL", null, ["callee:00c5cae0:8"]]
- 009056e4 bytes b74e0d94
+ 00907eb0 bytes 0c530d94
- 0090579c ["INT_ADD", "register:40f0:8", ["const:90579c:8", "const:4:8"]]
- 0090579c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00907f68 ["INT_ADD", "register:40f0:8", ["const:907f68:8", "const:4:8"]]
+ 00907f68 ["CALL", null, ["callee:00c5cb00:8"]]
- 0090579c bytes 914e0d94
+ 00907f68 bytes e6520d94
- 009057b8 ["INT_ADD", "register:40f0:8", ["const:9057b8:8", "const:4:8"]]
- 009057b8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00907f84 ["INT_ADD", "register:40f0:8", ["const:907f84:8", "const:4:8"]]
+ 00907f84 ["CALL", null, ["callee:00c5cb00:8"]]
- 009057b8 bytes 8a4e0d94
+ 00907f84 bytes df520d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a83b14b5f05c6113d446856629e8e2e0"></a>

### [`009057f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/009057f4.md) → [`00907fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907fc0.md) FUN_00907fc0

採用 · 移動量 `+0x27cc` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00904fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00904/00904fd8.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00905978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/00905978.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009077a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/009077a4.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00908144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00908/00908144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0090587c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/009057f4.md#insn-0090587c) · [`00905934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/009057f4.md#insn-00905934) · [`00905950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/009057f4.md#insn-00905950)
- 新版 [`00908048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907fc0.md#insn-00908048) · [`00908100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907fc0.md#insn-00908100) · [`0090811c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907fc0.md#insn-0090811c)

~~~diff
- 0090587c ["INT_ADD", "register:40f0:8", ["const:90587c:8", "const:4:8"]]
- 0090587c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00908048 ["INT_ADD", "register:40f0:8", ["const:908048:8", "const:4:8"]]
+ 00908048 ["CALL", null, ["callee:00c5cae0:8"]]
- 0090587c bytes 514e0d94
+ 00908048 bytes a6520d94
- 00905934 ["INT_ADD", "register:40f0:8", ["const:905934:8", "const:4:8"]]
- 00905934 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00908100 ["INT_ADD", "register:40f0:8", ["const:908100:8", "const:4:8"]]
+ 00908100 ["CALL", null, ["callee:00c5cb00:8"]]
- 00905934 bytes 2b4e0d94
+ 00908100 bytes 80520d94
- 00905950 ["INT_ADD", "register:40f0:8", ["const:905950:8", "const:4:8"]]
- 00905950 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0090811c ["INT_ADD", "register:40f0:8", ["const:90811c:8", "const:4:8"]]
+ 0090811c ["CALL", null, ["callee:00c5cb00:8"]]
- 00905950 bytes 244e0d94
+ 0090811c bytes 79520d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3215091c73bc16ffd5a2e8f6fc2fe7a2"></a>

### [`0092b73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b73c.md) → [`0092e584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092e/0092e584.md) FUN_0092e584

採用 · 移動量 `+0x2e48` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0092b3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b3b8.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0092e200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092e/0092e200.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0092b744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b73c.md#insn-0092b744)
- 新版 [`0092e58c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092e/0092e584.md#insn-0092e58c)

~~~diff
- 0092b744 ["INT_ADD", "register:40f0:8", ["const:92b744:8", "const:4:8"]]
- 0092b744 ["CALL", null, ["callee:00854db4:8"]]
+ 0092e58c ["INT_ADD", "register:40f0:8", ["const:92e58c:8", "const:4:8"]]
+ 0092e58c ["CALL", null, ["callee:00854db4:8"]]
- 0092b744 bytes c49bfc97
+ 0092e58c bytes 0a9afc97
~~~


<a id="compare-727bc44e5b8892aab55ac4945d19c9c4"></a>

### [`00936dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936dd8.md) → [`0093aa98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093aa98.md) FUN_0093aa98

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00936df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936dd8.md#insn-00936df4) · [`00936e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936dd8.md#insn-00936e14)
- 新版 [`0093aab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093aa98.md#insn-0093aab4) · [`0093aad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093aa98.md#insn-0093aad4)

~~~diff
- 00936df4 ["INT_ADD", "register:40f0:8", ["const:936df4:8", "const:4:8"]]
- 00936df4 ["CALL", null, ["callee:00c58950:8"]]
+ 0093aab4 ["INT_ADD", "register:40f0:8", ["const:93aab4:8", "const:4:8"]]
+ 0093aab4 ["CALL", null, ["callee:00c58950:8"]]
- 00936df4 bytes 8b780c94
+ 0093aab4 bytes a7770c94
- 00936e14 ["COPY", "register:0:8", ["register:4040:8"]]
- 00936e14 ["INT_ADD", "register:40f0:8", ["const:936e14:8", "const:4:8"]]
- 00936e14 ["CALLIND", null, ["register:0:8"]]
+ 0093aad4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0093aad4 ["INT_ADD", "register:40f0:8", ["const:93aad4:8", "const:4:8"]]
+ 0093aad4 ["CALLIND", null, ["register:0:8"]]
- 00936e14 bytes 00013fd6
+ 0093aad4 bytes 00013fd6
~~~


<a id="compare-376729b9f188682d8c48ad517b4a725a"></a>

### [`00936e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936e28.md) → [`0093aae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093aae8.md) FUN_0093aae8

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00936e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936e28.md#insn-00936e44) · [`00936e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936e28.md#insn-00936e64)
- 新版 [`0093ab04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093aae8.md#insn-0093ab04) · [`0093ab24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093aae8.md#insn-0093ab24)

~~~diff
- 00936e44 ["INT_ADD", "register:40f0:8", ["const:936e44:8", "const:4:8"]]
- 00936e44 ["CALL", null, ["callee:00c58950:8"]]
+ 0093ab04 ["INT_ADD", "register:40f0:8", ["const:93ab04:8", "const:4:8"]]
+ 0093ab04 ["CALL", null, ["callee:00c58950:8"]]
- 00936e44 bytes 77780c94
+ 0093ab04 bytes 93770c94
- 00936e64 ["COPY", "register:0:8", ["register:4040:8"]]
- 00936e64 ["INT_ADD", "register:40f0:8", ["const:936e64:8", "const:4:8"]]
- 00936e64 ["CALLIND", null, ["register:0:8"]]
+ 0093ab24 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0093ab24 ["INT_ADD", "register:40f0:8", ["const:93ab24:8", "const:4:8"]]
+ 0093ab24 ["CALLIND", null, ["register:0:8"]]
- 00936e64 bytes 00013fd6
+ 0093ab24 bytes 00013fd6
~~~


<a id="compare-fdf0e5a1e877f20deb2d540d427c402c"></a>

### [`009371a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/009371a4.md) → [`0093ae64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093ae64.md) FUN_0093ae64

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b9c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9c40.md) · 呼出先 2件 [`0057c9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c9c4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`009bcd88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bc/009bcd88.md) · 呼出先 2件 [`0057ebf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057ebf4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009371e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/009371a4.md#insn-009371e0) · [`0093720c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/009371a4.md#insn-0093720c) · [`0093721c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/009371a4.md#insn-0093721c)
- 新版 [`0093aea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093ae64.md#insn-0093aea0) · [`0093aecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093ae64.md#insn-0093aecc) · [`0093aedc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093ae64.md#insn-0093aedc)

~~~diff
- 009371e0 ["COPY", "register:0:8", ["register:4048:8"]]
- 009371e0 ["INT_ADD", "register:40f0:8", ["const:9371e0:8", "const:4:8"]]
- 009371e0 ["CALLIND", null, ["register:0:8"]]
+ 0093aea0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0093aea0 ["INT_ADD", "register:40f0:8", ["const:93aea0:8", "const:4:8"]]
+ 0093aea0 ["CALLIND", null, ["register:0:8"]]
- 009371e0 bytes 20013fd6
+ 0093aea0 bytes 20013fd6
- 0093720c ["COPY", "register:0:8", ["register:4040:8"]]
- 0093720c ["INT_ADD", "register:40f0:8", ["const:93720c:8", "const:4:8"]]
- 0093720c ["CALLIND", null, ["register:0:8"]]
+ 0093aecc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0093aecc ["INT_ADD", "register:40f0:8", ["const:93aecc:8", "const:4:8"]]
+ 0093aecc ["CALLIND", null, ["register:0:8"]]
- 0093720c bytes 00013fd6
+ 0093aecc bytes 00013fd6
- 0093721c ["INT_ADD", "register:40f0:8", ["const:93721c:8", "const:4:8"]]
- 0093721c ["CALL", null, ["callee:0057ebf4:8"]]
+ 0093aedc ["INT_ADD", "register:40f0:8", ["const:93aedc:8", "const:4:8"]]
+ 0093aedc ["CALL", null, ["callee:0057ebf4:8"]]
- 0093721c bytes ea15f197
+ 0093aedc bytes 460ff197
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e462858f3cee2d329127f91a29c4688e"></a>

### [`00937fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/00937fec.md) → [`0093bcac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093b/0093bcac.md) FUN_0093bcac

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 1件 [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md)
- 新版 呼出元 1件 [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) · 呼出先 1件 [`005c64a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c6/005c64a8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00938004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/00937fec.md#insn-00938004)
- 新版 [`0093bcc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093b/0093bcac.md#insn-0093bcc4)

~~~diff
- 00938004 ["INT_ADD", "register:40f0:8", ["const:938004:8", "const:4:8"]]
- 00938004 ["CALL", null, ["callee:005c64a8:8"]]
+ 0093bcc4 ["INT_ADD", "register:40f0:8", ["const:93bcc4:8", "const:4:8"]]
+ 0093bcc4 ["CALL", null, ["callee:005c64a8:8"]]
- 00938004 bytes 9e30f297
+ 0093bcc4 bytes f929f297
~~~


<a id="compare-28fdefac433e5dcd512a05bd92595905"></a>

### [`00938d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00938/00938d08.md) → [`0093c9c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093c/0093c9c8.md) FUN_0093c9c8

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`0093cad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093cad8.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 3件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`00940798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/00940798.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00938da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00938/00938d08.md#insn-00938da0) · [`00938df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00938/00938d08.md#insn-00938df8)
- 新版 [`0093ca60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093c/0093c9c8.md#insn-0093ca60) · [`0093cab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093c/0093c9c8.md#insn-0093cab8)

~~~diff
- 00938da0 ["INT_ADD", "register:40f0:8", ["const:938da0:8", "const:4:8"]]
- 00938da0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0093ca60 ["INT_ADD", "register:40f0:8", ["const:93ca60:8", "const:4:8"]]
+ 0093ca60 ["CALL", null, ["callee:00c5cae0:8"]]
- 00938da0 bytes 08810c94
+ 0093ca60 bytes 20800c94
- 00938df8 ["INT_ADD", "register:40f0:8", ["const:938df8:8", "const:4:8"]]
- 00938df8 ["CALL", null, ["callee:0043e144:8"]]
+ 0093cab8 ["INT_ADD", "register:40f0:8", ["const:93cab8:8", "const:4:8"]]
+ 0093cab8 ["CALL", null, ["callee:0043e144:8"]]
- 00938df8 bytes 470cec97
+ 0093cab8 bytes a305ec97
~~~


<a id="compare-925540510faf871098ff2ac20d1548eb"></a>

### [`0093934c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/0093934c.md) → [`0093d00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093d/0093d00c.md) FUN_0093d00c

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 2件 [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md)
- 新版 呼出元 1件 [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 2件 [`00483130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483130.md) [`00483188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483188.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00939374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/0093934c.md#insn-00939374) · [`009393b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/0093934c.md#insn-009393b0) · [`009393c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/0093934c.md#insn-009393c4)
- 新版 [`0093d034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093d/0093d00c.md#insn-0093d034) · [`0093d070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093d/0093d00c.md#insn-0093d070) · [`0093d084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093d/0093d00c.md#insn-0093d084)

~~~diff
- 00939374 ["INT_ADD", "register:40f0:8", ["const:939374:8", "const:4:8"]]
- 00939374 ["CALL", null, ["callee:00483130:8"]]
+ 0093d034 ["INT_ADD", "register:40f0:8", ["const:93d034:8", "const:4:8"]]
+ 0093d034 ["CALL", null, ["callee:00483130:8"]]
- 00939374 bytes e31eed97
+ 0093d034 bytes 3f18ed97
- 009393b0 ["INT_ADD", "register:40f0:8", ["const:9393b0:8", "const:4:8"]]
- 009393b0 ["CALL", null, ["callee:00483188:8"]]
+ 0093d070 ["INT_ADD", "register:40f0:8", ["const:93d070:8", "const:4:8"]]
+ 0093d070 ["CALL", null, ["callee:00483188:8"]]
- 009393b0 bytes ea1eed97
+ 0093d070 bytes 4618ed97
- 009393c4 ["INT_ADD", "register:40f0:8", ["const:9393c4:8", "const:4:8"]]
- 009393c4 ["CALL", null, ["callee:00483130:8"]]
+ 0093d084 ["INT_ADD", "register:40f0:8", ["const:93d084:8", "const:4:8"]]
+ 0093d084 ["CALL", null, ["callee:00483130:8"]]
- 009393c4 bytes cf1eed97
+ 0093d084 bytes 2b18ed97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43239d68612d63b4d93320691c2bb2f6"></a>

### [`0093b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b4e0.md) → [`0093f1a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f1a0.md) FUN_0093f1a0

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093b4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b4e0.md#insn-0093b4fc)
- 新版 [`0093f1bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f1a0.md#insn-0093f1bc)

~~~diff
- 0093b4fc ["INT_ADD", "register:40f0:8", ["const:93b4fc:8", "const:4:8"]]
- 0093b4fc ["CALL", null, ["callee:00c5cb00:8"]]
+ 0093f1bc ["INT_ADD", "register:40f0:8", ["const:93f1bc:8", "const:4:8"]]
+ 0093f1bc ["CALL", null, ["callee:00c5cb00:8"]]
- 0093b4fc bytes 39770c94
+ 0093f1bc bytes 51760c94
~~~


<a id="compare-f0b1d6c032f1ffa367bb0248bfe727e9"></a>

### [`0093b524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b524.md) → [`0093f1e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f1e4.md) FUN_0093f1e4

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 2件 [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md)
- 新版 呼出元 1件 [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) · 呼出先 2件 [`005c64a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c6/005c64a8.md) [`00678ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678ea4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093b540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b524.md#insn-0093b540) · [`0093b558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b524.md#insn-0093b558)
- 新版 [`0093f200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f1e4.md#insn-0093f200) · [`0093f218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f1e4.md#insn-0093f218)

~~~diff
- 0093b540 ["INT_ADD", "register:40f0:8", ["const:93b540:8", "const:4:8"]]
- 0093b540 ["CALL", null, ["callee:005c64a8:8"]]
+ 0093f200 ["INT_ADD", "register:40f0:8", ["const:93f200:8", "const:4:8"]]
+ 0093f200 ["CALL", null, ["callee:005c64a8:8"]]
- 0093b540 bytes 4f23f297
+ 0093f200 bytes aa1cf297
- 0093b558 ["INT_ADD", "register:40f0:8", ["const:93b558:8", "const:4:8"]]
- 0093b558 ["CALL", null, ["callee:00678ea4:8"]]
+ 0093f218 ["INT_ADD", "register:40f0:8", ["const:93f218:8", "const:4:8"]]
+ 0093f218 ["CALL", null, ["callee:00678ea4:8"]]
- 0093b558 bytes 42eef497
+ 0093f218 bytes 23e7f497
~~~


<a id="compare-73d13956557b924b30b3cebf755069ff"></a>

### [`0093b570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b570.md) → [`0093f230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f230.md) FUN_0093f230

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 9件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00480548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md) [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 9件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00482778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482778.md) [`005c64a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c6/005c64a8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093b5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b570.md#insn-0093b5a8) · [`0093b5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b570.md#insn-0093b5b8) · [`0093b5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b570.md#insn-0093b5ec)
- 新版 [`0093f268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f230.md#insn-0093f268) · [`0093f278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f230.md#insn-0093f278) · [`0093f2ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f230.md#insn-0093f2ac)

~~~diff
- 0093b5a8 ["INT_ADD", "register:40f0:8", ["const:93b5a8:8", "const:4:8"]]
- 0093b5a8 ["CALL", null, ["callee:005c64a8:8"]]
+ 0093f268 ["INT_ADD", "register:40f0:8", ["const:93f268:8", "const:4:8"]]
+ 0093f268 ["CALL", null, ["callee:005c64a8:8"]]
- 0093b5a8 bytes 3523f297
+ 0093f268 bytes 901cf297
- 0093b5b8 ["INT_ADD", "register:40f0:8", ["const:93b5b8:8", "const:4:8"]]
- 0093b5b8 ["CALL", null, ["callee:00482778:8"]]
+ 0093f278 ["INT_ADD", "register:40f0:8", ["const:93f278:8", "const:4:8"]]
+ 0093f278 ["CALL", null, ["callee:00482778:8"]]
- 0093b5b8 bytes e413ed97
+ 0093f278 bytes 400ded97
- 0093b5ec ["INT_ADD", "register:40f0:8", ["const:93b5ec:8", "const:4:8"]]
- 0093b5ec ["CALL", null, ["callee:00482778:8"]]
+ 0093f2ac ["INT_ADD", "register:40f0:8", ["const:93f2ac:8", "const:4:8"]]
+ 0093f2ac ["CALL", null, ["callee:00482778:8"]]
- 0093b5ec bytes d713ed97
+ 0093f2ac bytes 330ded97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-516c3b4fc7aa73a8c743d6ea98e9e347"></a>

### [`0093b8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b8a8.md) → [`0093f568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f568.md) FUN_0093f568

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 6件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 6件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00483188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483188.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093b8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b8a8.md#insn-0093b8ec) · [`0093b938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b8a8.md#insn-0093b938) · [`0093b94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b8a8.md#insn-0093b94c)
- 新版 [`0093f5ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f568.md#insn-0093f5ac) · [`0093f5f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f568.md#insn-0093f5f8) · [`0093f60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f568.md#insn-0093f60c)

~~~diff
- 0093b8ec ["INT_ADD", "register:40f0:8", ["const:93b8ec:8", "const:4:8"]]
- 0093b8ec ["CALL", null, ["callee:00483188:8"]]
+ 0093f5ac ["INT_ADD", "register:40f0:8", ["const:93f5ac:8", "const:4:8"]]
+ 0093f5ac ["CALL", null, ["callee:00483188:8"]]
- 0093b8ec bytes 9b15ed97
+ 0093f5ac bytes f70eed97
- 0093b938 ["INT_ADD", "register:40f0:8", ["const:93b938:8", "const:4:8"]]
- 0093b938 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0093f5f8 ["INT_ADD", "register:40f0:8", ["const:93f5f8:8", "const:4:8"]]
+ 0093f5f8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0093b938 bytes 22760c94
+ 0093f5f8 bytes 3a750c94
- 0093b94c ["INT_ADD", "register:40f0:8", ["const:93b94c:8", "const:4:8"]]
- 0093b94c ["CALL", null, ["callee:00c5cc50:8"]]
+ 0093f60c ["INT_ADD", "register:40f0:8", ["const:93f60c:8", "const:4:8"]]
+ 0093f60c ["CALL", null, ["callee:00c5cc50:8"]]
- 0093b94c bytes 79760c94
+ 0093f60c bytes 91750c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-894a4bf03f27564fcb89b896aa2430af"></a>

### [`0093bb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093bb40.md) → [`0093f800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f800.md) FUN_0093f800

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`006076a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00607/006076a0.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093bbd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093bb40.md#insn-0093bbd8) · [`0093bc18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093bb40.md#insn-0093bc18)
- 新版 [`0093f898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f800.md#insn-0093f898) · [`0093f8d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f800.md#insn-0093f8d8)

~~~diff
- 0093bbd8 ["INT_ADD", "register:40f0:8", ["const:93bbd8:8", "const:4:8"]]
- 0093bbd8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0093f898 ["INT_ADD", "register:40f0:8", ["const:93f898:8", "const:4:8"]]
+ 0093f898 ["CALL", null, ["callee:00c5cae0:8"]]
- 0093bbd8 bytes 7a750c94
+ 0093f898 bytes 92740c94
- 0093bc18 ["INT_ADD", "register:40f0:8", ["const:93bc18:8", "const:4:8"]]
- 0093bc18 ["CALL", null, ["callee:0043e144:8"]]
+ 0093f8d8 ["INT_ADD", "register:40f0:8", ["const:93f8d8:8", "const:4:8"]]
+ 0093f8d8 ["CALL", null, ["callee:0043e144:8"]]
- 0093bc18 bytes bf00ec97
+ 0093f8d8 bytes 1bfaeb97
~~~


<a id="compare-015fca6ee7b11d4cfd24296f70c441d9"></a>

### [`0093bc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093bc48.md) → [`0093f908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f908.md) FUN_0093f908

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0061492c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/0061492c.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`00608f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00608/00608f30.md) [`00616978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00616/00616978.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093bcc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093bc48.md#insn-0093bcc0) · [`0093bd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093bc48.md#insn-0093bd34) · [`0093bd74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093bc48.md#insn-0093bd74)
- 新版 [`0093f980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f908.md#insn-0093f980) · [`0093f9f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f908.md#insn-0093f9f4) · [`0093fa34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093f908.md#insn-0093fa34)

~~~diff
- 0093bcc0 ["INT_ADD", "register:40f0:8", ["const:93bcc0:8", "const:4:8"]]
- 0093bcc0 ["CALL", null, ["callee:0043e144:8"]]
+ 0093f980 ["INT_ADD", "register:40f0:8", ["const:93f980:8", "const:4:8"]]
+ 0093f980 ["CALL", null, ["callee:0043e144:8"]]
- 0093bcc0 bytes 9500ec97
+ 0093f980 bytes f1f9eb97
- 0093bd34 ["INT_ADD", "register:40f0:8", ["const:93bd34:8", "const:4:8"]]
- 0093bd34 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0093f9f4 ["INT_ADD", "register:40f0:8", ["const:93f9f4:8", "const:4:8"]]
+ 0093f9f4 ["CALL", null, ["callee:00c5cae0:8"]]
- 0093bd34 bytes 23750c94
+ 0093f9f4 bytes 3b740c94
- 0093bd74 ["INT_ADD", "register:40f0:8", ["const:93bd74:8", "const:4:8"]]
- 0093bd74 ["CALL", null, ["callee:0043e144:8"]]
+ 0093fa34 ["INT_ADD", "register:40f0:8", ["const:93fa34:8", "const:4:8"]]
+ 0093fa34 ["CALL", null, ["callee:0043e144:8"]]
- 0093bd74 bytes 6800ec97
+ 0093fa34 bytes c4f9eb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c83fe124bd7bb86c6215dd2aaa4972b"></a>

### [`0093beec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093beec.md) → [`0093fbac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093fbac.md) FUN_0093fbac

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) [`0093cad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093cad8.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)
- 新版 呼出元 3件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`006076a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00607/006076a0.md) [`00940798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/00940798.md) · 呼出先 3件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5d0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093bf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093beec.md#insn-0093bf8c) · [`0093bfc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093beec.md#insn-0093bfc8) · [`0093c030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093beec.md#insn-0093c030)
- 新版 [`0093fc4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093fbac.md#insn-0093fc4c) · [`0093fc88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093fbac.md#insn-0093fc88) · [`0093fcf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093fbac.md#insn-0093fcf0)

~~~diff
- 0093bf8c ["INT_ADD", "register:40f0:8", ["const:93bf8c:8", "const:4:8"]]
- 0093bf8c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0093fc4c ["INT_ADD", "register:40f0:8", ["const:93fc4c:8", "const:4:8"]]
+ 0093fc4c ["CALL", null, ["callee:00c5cae0:8"]]
- 0093bf8c bytes 8d740c94
+ 0093fc4c bytes a5730c94
- 0093bfc8 ["INT_ADD", "register:40f0:8", ["const:93bfc8:8", "const:4:8"]]
- 0093bfc8 ["CALL", null, ["callee:0043e144:8"]]
+ 0093fc88 ["INT_ADD", "register:40f0:8", ["const:93fc88:8", "const:4:8"]]
+ 0093fc88 ["CALL", null, ["callee:0043e144:8"]]
- 0093bfc8 bytes d3ffeb97
+ 0093fc88 bytes 2ff9eb97
- 0093c030 ["INT_ADD", "register:40f0:8", ["const:93c030:8", "const:4:8"]]
- 0093c030 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0093fcf0 ["INT_ADD", "register:40f0:8", ["const:93fcf0:8", "const:4:8"]]
+ 0093fcf0 ["CALL", null, ["callee:00c5cae0:8"]]
- 0093c030 bytes 64740c94
+ 0093fcf0 bytes 7c730c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d9e6275aa59ac431ef9e4ba3fd4e2721"></a>

### [`0093c158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c158.md) → [`0093fe18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093fe18.md) FUN_0093fe18

採用 · 移動量 `+0x3cc0` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) · 呼出先 8件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`006076a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00607/006076a0.md) · 呼出先 8件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093c1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c158.md#insn-0093c1d4) · [`0093c210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c158.md#insn-0093c210) · [`0093c268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c158.md#insn-0093c268)
- 新版 [`0093fe94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093fe18.md#insn-0093fe94) · [`0093fed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093fe18.md#insn-0093fed0) · [`0093ff28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093f/0093fe18.md#insn-0093ff28)

~~~diff
- 0093c1d4 ["INT_ADD", "register:40f0:8", ["const:93c1d4:8", "const:4:8"]]
- 0093c1d4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0093fe94 ["INT_ADD", "register:40f0:8", ["const:93fe94:8", "const:4:8"]]
+ 0093fe94 ["CALL", null, ["callee:00c5cae0:8"]]
- 0093c1d4 bytes fb730c94
+ 0093fe94 bytes 13730c94
- 0093c210 ["INT_ADD", "register:40f0:8", ["const:93c210:8", "const:4:8"]]
- 0093c210 ["CALL", null, ["callee:0043e144:8"]]
+ 0093fed0 ["INT_ADD", "register:40f0:8", ["const:93fed0:8", "const:4:8"]]
+ 0093fed0 ["CALL", null, ["callee:0043e144:8"]]
- 0093c210 bytes 41ffeb97
+ 0093fed0 bytes 9df8eb97
- 0093c268 ["INT_ADD", "register:40f0:8", ["const:93c268:8", "const:4:8"]]
- 0093c268 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0093ff28 ["INT_ADD", "register:40f0:8", ["const:93ff28:8", "const:4:8"]]
+ 0093ff28 ["CALL", null, ["callee:00c5cae0:8"]]
- 0093c268 bytes d6730c94
+ 0093ff28 bytes ee720c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6bca65d52a12a9cd5e5d4d298ecfe4c"></a>

### [`0093c7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c7c8.md) → [`00940488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/00940488.md) FUN_00940488

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 6件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00719b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719b4c.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00a6a798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a798.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009d4788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d4/009d4788.md) · 呼出先 6件 [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`0071bcf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071b/0071bcf0.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00a6db08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6db08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093c838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c7c8.md#insn-0093c838) · [`0093c8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c7c8.md#insn-0093c8cc) · [`0093c8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c7c8.md#insn-0093c8d4)
- 新版 [`009404f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/00940488.md#insn-009404f8) · [`0094058c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/00940488.md#insn-0094058c) · [`00940594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/00940488.md#insn-00940594)

~~~diff
- 0093c838 ["INT_ADD", "register:40f0:8", ["const:93c838:8", "const:4:8"]]
- 0093c838 ["CALL", null, ["callee:0071bcf0:8"]]
+ 009404f8 ["INT_ADD", "register:40f0:8", ["const:9404f8:8", "const:4:8"]]
+ 009404f8 ["CALL", null, ["callee:0071bcf0:8"]]
- 0093c838 bytes c574f797
+ 009404f8 bytes fe6df797
- 0093c8cc ["INT_ADD", "register:40f0:8", ["const:93c8cc:8", "const:4:8"]]
- 0093c8cc ["CALL", null, ["callee:00496bb0:8"]]
+ 0094058c ["INT_ADD", "register:40f0:8", ["const:94058c:8", "const:4:8"]]
+ 0094058c ["CALL", null, ["callee:00496bb0:8"]]
- 0093c8cc bytes 2d60ed97
+ 0094058c bytes 8959ed97
- 0093c8d4 ["INT_ADD", "register:40f0:8", ["const:93c8d4:8", "const:4:8"]]
- 0093c8d4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00940594 ["INT_ADD", "register:40f0:8", ["const:940594:8", "const:4:8"]]
+ 00940594 ["CALL", null, ["callee:00c5cb00:8"]]
- 0093c8d4 bytes 43720c94
+ 00940594 bytes 5b710c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a4273de18ba19fd0543039f02bc5108"></a>

### [`0093c948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c948.md) → [`00940608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/00940608.md) FUN_00940608

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093c9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c948.md#insn-0093c9ac) · [`0093c9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c948.md#insn-0093c9e4)
- 新版 [`0094066c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/00940608.md#insn-0094066c) · [`009406a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/00940608.md#insn-009406a4)

~~~diff
- 0093c9ac ["INT_ADD", "register:40f0:8", ["const:93c9ac:8", "const:4:8"]]
- 0093c9ac ["CALL", null, ["callee:00c5cae0:8"]]
+ 0094066c ["INT_ADD", "register:40f0:8", ["const:94066c:8", "const:4:8"]]
+ 0094066c ["CALL", null, ["callee:00c5cae0:8"]]
- 0093c9ac bytes 05720c94
+ 0094066c bytes 1d710c94
- 0093c9e4 ["INT_ADD", "register:40f0:8", ["const:93c9e4:8", "const:4:8"]]
- 0093c9e4 ["CALL", null, ["callee:0043e144:8"]]
+ 009406a4 ["INT_ADD", "register:40f0:8", ["const:9406a4:8", "const:4:8"]]
+ 009406a4 ["CALL", null, ["callee:0043e144:8"]]
- 0093c9e4 bytes 4cfdeb97
+ 009406a4 bytes a8f6eb97
~~~


<a id="compare-f93f6887430c0c33490a94b1f618eed2"></a>

### [`0093ca0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093ca0c.md) → [`009406cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/009406cc.md) FUN_009406cc

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093ca74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093ca0c.md#insn-0093ca74) · [`0093caac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093ca0c.md#insn-0093caac)
- 新版 [`00940734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/009406cc.md#insn-00940734) · [`0094076c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/009406cc.md#insn-0094076c)

~~~diff
- 0093ca74 ["INT_ADD", "register:40f0:8", ["const:93ca74:8", "const:4:8"]]
- 0093ca74 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00940734 ["INT_ADD", "register:40f0:8", ["const:940734:8", "const:4:8"]]
+ 00940734 ["CALL", null, ["callee:00c5cae0:8"]]
- 0093ca74 bytes d3710c94
+ 00940734 bytes eb700c94
- 0093caac ["INT_ADD", "register:40f0:8", ["const:93caac:8", "const:4:8"]]
- 0093caac ["CALL", null, ["callee:0043e144:8"]]
+ 0094076c ["INT_ADD", "register:40f0:8", ["const:94076c:8", "const:4:8"]]
+ 0094076c ["CALL", null, ["callee:0043e144:8"]]
- 0093caac bytes 1afdeb97
+ 0094076c bytes 76f6eb97
~~~


<a id="compare-301f7360c3d4754ee9063e1743d5cbd2"></a>

### [`00940384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/00940384.md) → [`00944044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00944/00944044.md) FUN_00944044

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009403cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/00940384.md#insn-009403cc)
- 新版 [`0094408c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00944/00944044.md#insn-0094408c)

~~~diff
- 009403cc ["INT_ADD", "register:40f0:8", ["const:9403cc:8", "const:4:8"]]
- 009403cc ["CALL", null, ["callee:00c5cb00:8"]]
+ 0094408c ["INT_ADD", "register:40f0:8", ["const:94408c:8", "const:4:8"]]
+ 0094408c ["CALL", null, ["callee:00c5cb00:8"]]
- 009403cc bytes 85630c94
+ 0094408c bytes 9d620c94
~~~


<a id="compare-c94aff3fad2d47088a20a119713d9e6c"></a>

### [`00944b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00944/00944b80.md) → [`00948840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00948/00948840.md) FUN_00948840

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0094072c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/0094072c.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`009443ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00944/009443ec.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00944c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00944/00944b80.md#insn-00944c38) · [`00944c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00944/00944b80.md#insn-00944c88) · [`00944cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00944/00944b80.md#insn-00944cb0)
- 新版 [`009488f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00948/00948840.md#insn-009488f8) · [`00948948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00948/00948840.md#insn-00948948) · [`00948970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00948/00948840.md#insn-00948970)

~~~diff
- 00944c38 ["INT_ADD", "register:40f0:8", ["const:944c38:8", "const:4:8"]]
- 00944c38 ["CALL", null, ["callee:00c5cb00:8"]]
+ 009488f8 ["INT_ADD", "register:40f0:8", ["const:9488f8:8", "const:4:8"]]
+ 009488f8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00944c38 bytes 6a510c94
+ 009488f8 bytes 82500c94
- 00944c88 ["INT_ADD", "register:40f0:8", ["const:944c88:8", "const:4:8"]]
- 00944c88 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00948948 ["INT_ADD", "register:40f0:8", ["const:948948:8", "const:4:8"]]
+ 00948948 ["CALL", null, ["callee:00c5cb00:8"]]
- 00944c88 bytes 56510c94
+ 00948948 bytes 6e500c94
- 00944cb0 ["INT_ADD", "register:40f0:8", ["const:944cb0:8", "const:4:8"]]
- 00944cb0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00948970 ["INT_ADD", "register:40f0:8", ["const:948970:8", "const:4:8"]]
+ 00948970 ["CALL", null, ["callee:00c5cb00:8"]]
- 00944cb0 bytes 4c510c94
+ 00948970 bytes 64500c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77f9b862a750c80e881ed8358691fce3"></a>

### [`009454e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00945/009454e0.md) → [`009491a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00949/009491a0.md) FUN_009491a0

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0094072c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/0094072c.md) [`00943bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00943/00943bf4.md) [`00944d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00944/00944d00.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00943a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00943/00943a74.md) [`009442fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00944/009442fc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 3件 [`009443ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00944/009443ec.md) [`009478b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00947/009478b4.md) [`009489c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00948/009489c0.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00947734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00947/00947734.md) [`00947fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00947/00947fbc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00945518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00945/009454e0.md#insn-00945518) · [`00945558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00945/009454e0.md#insn-00945558) · [`00945588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00945/009454e0.md#insn-00945588)
- 新版 [`009491d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00949/009491a0.md#insn-009491d8) · [`00949218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00949/009491a0.md#insn-00949218) · [`00949248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00949/009491a0.md#insn-00949248)

~~~diff
- 00945518 ["INT_ADD", "register:40f0:8", ["const:945518:8", "const:4:8"]]
- 00945518 ["CALL", null, ["callee:00947fbc:8"]]
+ 009491d8 ["INT_ADD", "register:40f0:8", ["const:9491d8:8", "const:4:8"]]
+ 009491d8 ["CALL", null, ["callee:00947fbc:8"]]
- 00945518 bytes 79fbff97
+ 009491d8 bytes 79fbff97
- 00945558 ["INT_ADD", "register:40f0:8", ["const:945558:8", "const:4:8"]]
- 00945558 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00949218 ["INT_ADD", "register:40f0:8", ["const:949218:8", "const:4:8"]]
+ 00949218 ["CALL", null, ["callee:0043e0c0:8"]]
- 00945558 bytes 4edaeb97
+ 00949218 bytes aad3eb97
- 00945588 ["INT_ADD", "register:40f0:8", ["const:945588:8", "const:4:8"]]
- 00945588 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00949248 ["INT_ADD", "register:40f0:8", ["const:949248:8", "const:4:8"]]
+ 00949248 ["CALL", null, ["callee:0043e0c0:8"]]
- 00945588 bytes 42daeb97
+ 00949248 bytes 9ed3eb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a40795b175942bb7911451296f451000"></a>

### [`00945a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00945/00945a40.md) → [`00949700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00949/00949700.md) FUN_00949700

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0093cad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093cad8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00940798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/00940798.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00945aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00945/00945a40.md#insn-00945aac) · [`00945abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00945/00945a40.md#insn-00945abc) · [`00945acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00945/00945a40.md#insn-00945acc)
- 新版 [`0094976c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00949/00949700.md#insn-0094976c) · [`0094977c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00949/00949700.md#insn-0094977c) · [`0094978c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00949/00949700.md#insn-0094978c)

~~~diff
- 00945aac ["INT_ADD", "register:40f0:8", ["const:945aac:8", "const:4:8"]]
- 00945aac ["CALL", null, ["callee:00c5cb00:8"]]
+ 0094976c ["INT_ADD", "register:40f0:8", ["const:94976c:8", "const:4:8"]]
+ 0094976c ["CALL", null, ["callee:00c5cb00:8"]]
- 00945aac bytes cd4d0c94
+ 0094976c bytes e54c0c94
- 00945abc ["INT_ADD", "register:40f0:8", ["const:945abc:8", "const:4:8"]]
- 00945abc ["CALL", null, ["callee:00c5cb00:8"]]
+ 0094977c ["INT_ADD", "register:40f0:8", ["const:94977c:8", "const:4:8"]]
+ 0094977c ["CALL", null, ["callee:00c5cb00:8"]]
- 00945abc bytes c94d0c94
+ 0094977c bytes e14c0c94
- 00945acc ["INT_ADD", "register:40f0:8", ["const:945acc:8", "const:4:8"]]
- 00945acc ["CALL", null, ["callee:00c5cb00:8"]]
+ 0094978c ["INT_ADD", "register:40f0:8", ["const:94978c:8", "const:4:8"]]
+ 0094978c ["CALL", null, ["callee:00c5cb00:8"]]
- 00945acc bytes c54d0c94
+ 0094978c bytes dd4c0c94
~~~


<a id="compare-6bc13bb188e2e712c12b6933962bc436"></a>

### [`009465f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/009465f0.md) → [`0094a2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094a/0094a2b0.md) FUN_0094a2b0

採用 · 移動量 `+0x3cc0` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0093cad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093cad8.md) [`009465f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/009465f0.md) · 呼出先 7件 [`009465f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/009465f0.md) [`009475f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/009475f0.md) [`0094792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/0094792c.md) [`00947c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947c84.md) [`00947fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947fb8.md)
- 新版 呼出元 2件 [`00940798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/00940798.md) [`0094a2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094a/0094a2b0.md) · 呼出先 7件 [`0094a2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094a/0094a2b0.md) [`0094b2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094b2b0.md) [`0094b5ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094b5ec.md) [`0094b944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094b944.md) [`0094bc78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094bc78.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009466c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/009465f0.md#insn-009466c8) · [`009466ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/009465f0.md#insn-009466ec) · [`009466fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/009465f0.md#insn-009466fc)
- 新版 [`0094a388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094a/0094a2b0.md#insn-0094a388) · [`0094a3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094a/0094a2b0.md#insn-0094a3ac) · [`0094a3bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094a/0094a2b0.md#insn-0094a3bc)

~~~diff
- 009466c8 ["INT_ADD", "register:40f0:8", ["const:9466c8:8", "const:4:8"]]
- 009466c8 ["CALL", null, ["callee:0094b5ec:8"]]
+ 0094a388 ["INT_ADD", "register:40f0:8", ["const:94a388:8", "const:4:8"]]
+ 0094a388 ["CALL", null, ["callee:0094b5ec:8"]]
- 009466c8 bytes 99040094
+ 0094a388 bytes 99040094
- 009466ec ["INT_ADD", "register:40f0:8", ["const:9466ec:8", "const:4:8"]]
- 009466ec ["CALL", null, ["callee:0094b5ec:8"]]
+ 0094a3ac ["INT_ADD", "register:40f0:8", ["const:94a3ac:8", "const:4:8"]]
+ 0094a3ac ["CALL", null, ["callee:0094b5ec:8"]]
- 009466ec bytes 90040094
+ 0094a3ac bytes 90040094
- 009466fc ["INT_ADD", "register:40f0:8", ["const:9466fc:8", "const:4:8"]]
- 009466fc ["CALL", null, ["callee:0094b5ec:8"]]
+ 0094a3bc ["INT_ADD", "register:40f0:8", ["const:94a3bc:8", "const:4:8"]]
+ 0094a3bc ["CALL", null, ["callee:0094b5ec:8"]]
- 009466fc bytes 8c040094
+ 0094a3bc bytes 8c040094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-edff6fd172f1688482d1d5722a78a723"></a>

### [`00947c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947c84.md) → [`0094b944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094b944.md) FUN_0094b944

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009465f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/009465f0.md) · 呼出先 5件 [`009475f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/009475f0.md) [`0094792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/0094792c.md) [`00947fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947fb8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0094a2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094a/0094a2b0.md) · 呼出先 5件 [`0094b2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094b2b0.md) [`0094b5ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094b5ec.md) [`0094bc78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094bc78.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00947d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947c84.md#insn-00947d0c) · [`00947da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947c84.md#insn-00947da4) · [`00947dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947c84.md#insn-00947dd8)
- 新版 [`0094b9cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094b944.md#insn-0094b9cc) · [`0094ba64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094b944.md#insn-0094ba64) · [`0094ba98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094b944.md#insn-0094ba98)

~~~diff
- 00947d0c ["INT_ADD", "register:40f0:8", ["const:947d0c:8", "const:4:8"]]
- 00947d0c ["CALL", null, ["callee:0094b2b0:8"]]
+ 0094b9cc ["INT_ADD", "register:40f0:8", ["const:94b9cc:8", "const:4:8"]]
+ 0094b9cc ["CALL", null, ["callee:0094b2b0:8"]]
- 00947d0c bytes 39feff97
+ 0094b9cc bytes 39feff97
- 00947da4 ["INT_ADD", "register:40f0:8", ["const:947da4:8", "const:4:8"]]
- 00947da4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0094ba64 ["INT_ADD", "register:40f0:8", ["const:94ba64:8", "const:4:8"]]
+ 0094ba64 ["CALL", null, ["callee:00c5cb00:8"]]
- 00947da4 bytes 0f450c94
+ 0094ba64 bytes 27440c94
- 00947dd8 ["INT_ADD", "register:40f0:8", ["const:947dd8:8", "const:4:8"]]
- 00947dd8 ["CALL", null, ["callee:0094b5ec:8"]]
+ 0094ba98 ["INT_ADD", "register:40f0:8", ["const:94ba98:8", "const:4:8"]]
+ 0094ba98 ["CALL", null, ["callee:0094b5ec:8"]]
- 00947dd8 bytes d5feff97
+ 0094ba98 bytes d5feff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de33de2248328a22d4e2cd96bac379d6"></a>

### [`00947fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947fb8.md) → [`0094bc78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094bc78.md) FUN_0094bc78

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009465f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/009465f0.md) [`009475f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/009475f0.md) [`00947c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947c84.md) · 呼出先 3件 [`0094792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/0094792c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 3件 [`0094a2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094a/0094a2b0.md) [`0094b2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094b2b0.md) [`0094b944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094b944.md) · 呼出先 3件 [`0094b5ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094b5ec.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00947ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947fb8.md#insn-00947ff4) · [`00948088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947fb8.md#insn-00948088) · [`0094813c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947fb8.md#insn-0094813c)
- 新版 [`0094bcb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094bc78.md#insn-0094bcb4) · [`0094bd48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094bc78.md#insn-0094bd48) · [`0094bdfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094b/0094bc78.md#insn-0094bdfc)

~~~diff
- 00947ff4 ["INT_ADD", "register:40f0:8", ["const:947ff4:8", "const:4:8"]]
- 00947ff4 ["CALL", null, ["callee:0094b5ec:8"]]
+ 0094bcb4 ["INT_ADD", "register:40f0:8", ["const:94bcb4:8", "const:4:8"]]
+ 0094bcb4 ["CALL", null, ["callee:0094b5ec:8"]]
- 00947ff4 bytes 4efeff97
+ 0094bcb4 bytes 4efeff97
- 00948088 ["INT_ADD", "register:40f0:8", ["const:948088:8", "const:4:8"]]
- 00948088 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0094bd48 ["INT_ADD", "register:40f0:8", ["const:94bd48:8", "const:4:8"]]
+ 0094bd48 ["CALL", null, ["callee:00c5cb00:8"]]
- 00948088 bytes 56440c94
+ 0094bd48 bytes 6e430c94
- 0094813c ["INT_ADD", "register:40f0:8", ["const:94813c:8", "const:4:8"]]
- 0094813c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0094bdfc ["INT_ADD", "register:40f0:8", ["const:94bdfc:8", "const:4:8"]]
+ 0094bdfc ["CALL", null, ["callee:00c5cb00:8"]]
- 0094813c bytes 29440c94
+ 0094bdfc bytes 41430c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c60f43688915405e6b88ec4666c65eab"></a>

### [`00983768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983768.md) → [`00986944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00986/00986944.md) FUN_00986944

採用 · 移動量 `+0x31dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009837a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983768.md#insn-009837a0)
- 新版 [`0098697c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00986/00986944.md#insn-0098697c)

~~~diff
- 009837a0 ["INT_ADD", "register:40f0:8", ["const:9837a0:8", "const:4:8"]]
- 009837a0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0098697c ["INT_ADD", "register:40f0:8", ["const:98697c:8", "const:4:8"]]
+ 0098697c ["CALL", null, ["callee:00c5cb00:8"]]
- 009837a0 bytes 90560b94
+ 0098697c bytes 61580b94
~~~


<a id="compare-00338799b570eb8295b70802dd0faf63"></a>

### [`0098dcbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098d/0098dcbc.md) → [`00990e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00990/00990e58.md) FUN_00990e58

採用 · 移動量 `+0x319c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009983a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00998/009983a4.md) [`00ae25a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ae2/00ae25a0.md) · 呼出先 1件 [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md)
- 新版 呼出元 2件 [`0099b4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0099b/0099b4e8.md) [`00ae58c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ae5/00ae58c8.md) · 呼出先 1件 [`00678ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678ea4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0098dce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098d/0098dcbc.md#insn-0098dce0)
- 新版 [`00990e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00990/00990e58.md#insn-00990e7c)

~~~diff
- 0098dce0 ["INT_ADD", "register:40f0:8", ["const:98dce0:8", "const:4:8"]]
- 0098dce0 ["CALL", null, ["callee:00678ea4:8"]]
+ 00990e7c ["INT_ADD", "register:40f0:8", ["const:990e7c:8", "const:4:8"]]
+ 00990e7c ["CALL", null, ["callee:00678ea4:8"]]
- 0098dce0 bytes 60a4f397
+ 00990e7c bytes 0aa0f397
~~~


<a id="compare-758dbd706c8de48333f91acabf36406a"></a>

### [`009a7b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7b3c.md) → [`009aac80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009aa/009aac80.md) FUN_009aac80

採用 · 移動量 `+0x3144` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009a7b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7b3c.md#insn-009a7b58) · [`009a7b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7b3c.md#insn-009a7b78)
- 新版 [`009aac9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009aa/009aac80.md#insn-009aac9c) · [`009aacbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009aa/009aac80.md#insn-009aacbc)

~~~diff
- 009a7b58 ["INT_ADD", "register:40f0:8", ["const:9a7b58:8", "const:4:8"]]
- 009a7b58 ["CALL", null, ["callee:00c58950:8"]]
+ 009aac9c ["INT_ADD", "register:40f0:8", ["const:9aac9c:8", "const:4:8"]]
+ 009aac9c ["CALL", null, ["callee:00c58950:8"]]
- 009a7b58 bytes 32b50a94
+ 009aac9c bytes 2db70a94
- 009a7b78 ["COPY", "register:0:8", ["register:4040:8"]]
- 009a7b78 ["INT_ADD", "register:40f0:8", ["const:9a7b78:8", "const:4:8"]]
- 009a7b78 ["CALLIND", null, ["register:0:8"]]
+ 009aacbc ["COPY", "register:0:8", ["register:4040:8"]]
+ 009aacbc ["INT_ADD", "register:40f0:8", ["const:9aacbc:8", "const:4:8"]]
+ 009aacbc ["CALLIND", null, ["register:0:8"]]
- 009a7b78 bytes 00013fd6
+ 009aacbc bytes 00013fd6
~~~


<a id="compare-edd8db7ec2a8aaf9458b57215de5e5ca"></a>

### [`009a7f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7f10.md) → [`009ab054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ab/009ab054.md) FUN_009ab054

採用 · 移動量 `+0x3144` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009a7db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7db4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009aaef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009aa/009aaef8.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009a7f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7f10.md#insn-009a7f74)
- 新版 [`009ab0b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ab/009ab054.md#insn-009ab0b8)

~~~diff
- 009a7f74 ["INT_ADD", "register:40f0:8", ["const:9a7f74:8", "const:4:8"]]
- 009a7f74 ["CALL", null, ["callee:00c5cb00:8"]]
+ 009ab0b8 ["INT_ADD", "register:40f0:8", ["const:9ab0b8:8", "const:4:8"]]
+ 009ab0b8 ["CALL", null, ["callee:00c5cb00:8"]]
- 009a7f74 bytes 9bc40a94
+ 009ab0b8 bytes 92c60a94
~~~


<a id="compare-41caafd0b464395b8f8ddb7203119dae"></a>

### [`009a98b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a98b0.md) → [`009ac9f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ac/009ac9f4.md) FUN_009ac9f4

採用 · 移動量 `+0x3144` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009a6428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6428.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009a956c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009a9/009a956c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009a98f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a98b0.md#insn-009a98f0) · [`009a991c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a98b0.md#insn-009a991c)
- 新版 [`009aca34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ac/009ac9f4.md#insn-009aca34) · [`009aca60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ac/009ac9f4.md#insn-009aca60)

~~~diff
- 009a98f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 009a98f0 ["INT_ADD", "register:40f0:8", ["const:9a98f0:8", "const:4:8"]]
- 009a98f0 ["CALLIND", null, ["register:0:8"]]
+ 009aca34 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009aca34 ["INT_ADD", "register:40f0:8", ["const:9aca34:8", "const:4:8"]]
+ 009aca34 ["CALLIND", null, ["register:0:8"]]
- 009a98f0 bytes 00013fd6
+ 009aca34 bytes 00013fd6
- 009a991c ["COPY", "register:0:8", ["register:4040:8"]]
- 009a991c ["INT_ADD", "register:40f0:8", ["const:9a991c:8", "const:4:8"]]
- 009a991c ["CALLIND", null, ["register:0:8"]]
+ 009aca60 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009aca60 ["INT_ADD", "register:40f0:8", ["const:9aca60:8", "const:4:8"]]
+ 009aca60 ["CALLIND", null, ["register:0:8"]]
- 009a991c bytes 00013fd6
+ 009aca60 bytes 00013fd6
~~~


<a id="compare-93544244b877118c8e96dd96e4cb13f6"></a>

### [`009ad474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad474.md) → [`009b05b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b0/009b05b8.md) FUN_009b05b8

採用 · 移動量 `+0x3144` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`009ad4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad4ac.md)
- 新版 呼出元 0件  · 呼出先 1件 [`009b05f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b0/009b05f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ad49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad474.md#insn-009ad49c)
- 新版 [`009b05e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b0/009b05b8.md#insn-009b05e0)

~~~diff
- 009ad49c ["INT_ADD", "register:40f0:8", ["const:9ad49c:8", "const:4:8"]]
- 009ad49c ["CALL", null, ["callee:009b05f0:8"]]
+ 009b05e0 ["INT_ADD", "register:40f0:8", ["const:9b05e0:8", "const:4:8"]]
+ 009b05e0 ["CALL", null, ["callee:009b05f0:8"]]
- 009ad49c bytes 04000094
+ 009b05e0 bytes 04000094
~~~


<a id="compare-cb609d5e9f870b2816563abeaeba54d1"></a>

### [`009adb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adb60.md) → [`009b0ca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b0/009b0ca4.md) FUN_009b0ca4

採用 · 移動量 `+0x3144` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0086e5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086e/0086e5b0.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00870da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00870/00870da0.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009adbac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adb60.md#insn-009adbac) · [`009adbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adb60.md#insn-009adbc0) · [`009adbc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adb60.md#insn-009adbc8)
- 新版 [`009b0cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b0/009b0ca4.md#insn-009b0cf0) · [`009b0d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b0/009b0ca4.md#insn-009b0d04) · [`009b0d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b0/009b0ca4.md#insn-009b0d0c)

~~~diff
- 009adbac ["INT_ADD", "register:40f0:8", ["const:9adbac:8", "const:4:8"]]
- 009adbac ["CALL", null, ["callee:00c58950:8"]]
+ 009b0cf0 ["INT_ADD", "register:40f0:8", ["const:9b0cf0:8", "const:4:8"]]
+ 009b0cf0 ["CALL", null, ["callee:00c58950:8"]]
- 009adbac bytes 1d9d0a94
+ 009b0cf0 bytes 189f0a94
- 009adbc0 ["COPY", "register:0:8", ["register:4040:8"]]
- 009adbc0 ["INT_ADD", "register:40f0:8", ["const:9adbc0:8", "const:4:8"]]
- 009adbc0 ["CALLIND", null, ["register:0:8"]]
+ 009b0d04 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b0d04 ["INT_ADD", "register:40f0:8", ["const:9b0d04:8", "const:4:8"]]
+ 009b0d04 ["CALLIND", null, ["register:0:8"]]
- 009adbc0 bytes 00013fd6
+ 009b0d04 bytes 00013fd6
- 009adbc8 ["INT_ADD", "register:40f0:8", ["const:9adbc8:8", "const:4:8"]]
- 009adbc8 ["CALL", null, ["callee:00c5cad0:8"]]
+ 009b0d0c ["INT_ADD", "register:40f0:8", ["const:9b0d0c:8", "const:4:8"]]
+ 009b0d0c ["CALL", null, ["callee:00c5cad0:8"]]
- 009adbc8 bytes 7aad0a94
+ 009b0d0c bytes 71af0a94
~~~


<a id="compare-808174ff8bc437a40733067344f2819d"></a>

### [`009add8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009add8c.md) → [`009b0ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b0/009b0ed0.md) FUN_009b0ed0

採用 · 移動量 `+0x3144` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b0cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0cf0.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`009b3e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b3/009b3e38.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009adda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009add8c.md#insn-009adda8) · [`009addc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009add8c.md#insn-009addc8)
- 新版 [`009b0eec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b0/009b0ed0.md#insn-009b0eec) · [`009b0f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b0/009b0ed0.md#insn-009b0f0c)

~~~diff
- 009adda8 ["INT_ADD", "register:40f0:8", ["const:9adda8:8", "const:4:8"]]
- 009adda8 ["CALL", null, ["callee:00c58950:8"]]
+ 009b0eec ["INT_ADD", "register:40f0:8", ["const:9b0eec:8", "const:4:8"]]
+ 009b0eec ["CALL", null, ["callee:00c58950:8"]]
- 009adda8 bytes 9e9c0a94
+ 009b0eec bytes 999e0a94
- 009addc8 ["COPY", "register:0:8", ["register:4040:8"]]
- 009addc8 ["INT_ADD", "register:40f0:8", ["const:9addc8:8", "const:4:8"]]
- 009addc8 ["CALLIND", null, ["register:0:8"]]
+ 009b0f0c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b0f0c ["INT_ADD", "register:40f0:8", ["const:9b0f0c:8", "const:4:8"]]
+ 009b0f0c ["CALLIND", null, ["register:0:8"]]
- 009addc8 bytes 00013fd6
+ 009b0f0c bytes 00013fd6
~~~


<a id="compare-9eb293336afd45d4f53ae94cfcf8992b"></a>

### [`009af250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af250.md) → [`009b2398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b2/009b2398.md) FUN_009b2398

採用 · 移動量 `+0x3148` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) [`00614064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/00614064.md) [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 6件 [`009b6ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6ffc.md) [`009b701c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b701c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 4件 [`006076a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00607/006076a0.md) [`006160b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00616/006160b0.md) [`00702fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702fd4.md) [`007e2848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e2/007e2848.md) · 呼出先 6件 [`009ba144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ba/009ba144.md) [`009ba164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ba/009ba164.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009af29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af250.md#insn-009af29c) · [`009af2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af250.md#insn-009af2a4) · [`009af2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af250.md#insn-009af2b8)
- 新版 [`009b23e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b2/009b2398.md#insn-009b23e4) · [`009b23ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b2/009b2398.md#insn-009b23ec) · [`009b2400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b2/009b2398.md#insn-009b2400)

~~~diff
- 009af29c ["INT_ADD", "register:40f0:8", ["const:9af29c:8", "const:4:8"]]
- 009af29c ["CALL", null, ["callee:00c58920:8"]]
+ 009b23e4 ["INT_ADD", "register:40f0:8", ["const:9b23e4:8", "const:4:8"]]
+ 009b23e4 ["CALL", null, ["callee:00c58920:8"]]
- 009af29c bytes 55970a94
+ 009b23e4 bytes 4f990a94
- 009af2a4 ["INT_ADD", "register:40f0:8", ["const:9af2a4:8", "const:4:8"]]
- 009af2a4 ["CALL", null, ["callee:009ba144:8"]]
+ 009b23ec ["INT_ADD", "register:40f0:8", ["const:9b23ec:8", "const:4:8"]]
+ 009b23ec ["CALL", null, ["callee:009ba144:8"]]
- 009af2a4 bytes 561f0094
+ 009b23ec bytes 561f0094
- 009af2b8 ["INT_ADD", "register:40f0:8", ["const:9af2b8:8", "const:4:8"]]
- 009af2b8 ["CALL", null, ["callee:00c58950:8"]]
+ 009b2400 ["INT_ADD", "register:40f0:8", ["const:9b2400:8", "const:4:8"]]
+ 009b2400 ["CALL", null, ["callee:00c58950:8"]]
- 009af2b8 bytes 5a970a94
+ 009b2400 bytes 54990a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f59881249b7ea8e3ff4e12f7c4083243"></a>

### [`009b6f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6f94.md) → [`009ba0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ba/009ba0dc.md) FUN_009ba0dc

採用 · 移動量 `+0x3148` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009ae80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae80c.md) · 呼出先 3件 [`009aa668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa668.md) [`009aa958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa958.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`009b1954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b1/009b1954.md) · 呼出先 3件 [`009ad7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ad/009ad7ac.md) [`009ada9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ad/009ada9c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b6fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6f94.md#insn-009b6fbc) · [`009b6fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6f94.md#insn-009b6fdc)
- 新版 [`009ba104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ba/009ba0dc.md#insn-009ba104) · [`009ba124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ba/009ba0dc.md#insn-009ba124)

~~~diff
- 009b6fbc ["INT_ADD", "register:40f0:8", ["const:9b6fbc:8", "const:4:8"]]
- 009b6fbc ["CALL", null, ["callee:00c5cae0:8"]]
+ 009ba104 ["INT_ADD", "register:40f0:8", ["const:9ba104:8", "const:4:8"]]
+ 009ba104 ["CALL", null, ["callee:00c5cae0:8"]]
- 009b6fbc bytes 81880a94
+ 009ba104 bytes 778a0a94
- 009b6fdc ["INT_ADD", "register:40f0:8", ["const:9b6fdc:8", "const:4:8"]]
- 009b6fdc ["CALL", null, ["callee:009ad7ac:8"]]
+ 009ba124 ["INT_ADD", "register:40f0:8", ["const:9ba124:8", "const:4:8"]]
+ 009ba124 ["CALL", null, ["callee:009ad7ac:8"]]
- 009b6fdc bytes a3cdff97
+ 009ba124 bytes a2cdff97
~~~


<a id="compare-aad54781848355b60b5ed008ba4f8c0c"></a>

### [`009b7338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7338.md) → [`009ba480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ba/009ba480.md) FUN_009ba480

採用 · 移動量 `+0x3148` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005aa584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005ac7b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac7b4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b7360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7338.md#insn-009b7360)
- 新版 [`009ba4a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ba/009ba480.md#insn-009ba4a8)

~~~diff
- 009b7360 ["INT_ADD", "register:40f0:8", ["const:9b7360:8", "const:4:8"]]
- 009b7360 ["CALL", null, ["callee:005ac7b4:8"]]
+ 009ba4a8 ["INT_ADD", "register:40f0:8", ["const:9ba4a8:8", "const:4:8"]]
+ 009ba4a8 ["CALL", null, ["callee:005ac7b4:8"]]
- 009b7360 bytes 89ccef97
+ 009ba4a8 bytes c3c8ef97
~~~


<a id="compare-fd4ea80ae4a6aa432398ea7563ef1cd4"></a>

### [`009b7588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7588.md) → [`009ba6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ba/009ba6d0.md) FUN_009ba6d0

採用 · 移動量 `+0x3148` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b4ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4ed0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009b8018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b8/009b8018.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b75c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7588.md#insn-009b75c4)
- 新版 [`009ba70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ba/009ba6d0.md#insn-009ba70c)

~~~diff
- 009b75c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b75c4 ["INT_ADD", "register:40f0:8", ["const:9b75c4:8", "const:4:8"]]
- 009b75c4 ["CALLIND", null, ["register:0:8"]]
+ 009ba70c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009ba70c ["INT_ADD", "register:40f0:8", ["const:9ba70c:8", "const:4:8"]]
+ 009ba70c ["CALLIND", null, ["register:0:8"]]
- 009b75c4 bytes 00013fd6
+ 009ba70c bytes 00013fd6
~~~


<a id="compare-728312ce70dd219c61e7e74332a38af3"></a>

### [`009b7f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7f70.md) → [`009bb0b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bb/009bb0b8.md) FUN_009bb0b8

採用 · 移動量 `+0x3148` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b6194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6194.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009b92dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b9/009b92dc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b7fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7f70.md#insn-009b7fac)
- 新版 [`009bb0f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bb/009bb0b8.md#insn-009bb0f4)

~~~diff
- 009b7fac ["COPY", "register:0:8", ["register:4040:8"]]
- 009b7fac ["INT_ADD", "register:40f0:8", ["const:9b7fac:8", "const:4:8"]]
- 009b7fac ["CALLIND", null, ["register:0:8"]]
+ 009bb0f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009bb0f4 ["INT_ADD", "register:40f0:8", ["const:9bb0f4:8", "const:4:8"]]
+ 009bb0f4 ["CALLIND", null, ["register:0:8"]]
- 009b7fac bytes 00013fd6
+ 009bb0f4 bytes 00013fd6
~~~


<a id="compare-4a5ee275e39045dbbb495749f6abe4f4"></a>

### [`009b8360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8360.md) → [`009bb4a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bb/009bb4a8.md) FUN_009bb4a8

採用 · 移動量 `+0x3148` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b83a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8360.md#insn-009b83a0) · [`009b83d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8360.md#insn-009b83d4) · [`009b83d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8360.md#insn-009b83d8)
- 新版 [`009bb4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bb/009bb4a8.md#insn-009bb4e8) · [`009bb51c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bb/009bb4a8.md#insn-009bb51c) · [`009bb520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bb/009bb4a8.md#insn-009bb520)

~~~diff
- 009b83a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b83a0 ["INT_ADD", "register:40f0:8", ["const:9b83a0:8", "const:4:8"]]
- 009b83a0 ["CALLIND", null, ["register:0:8"]]
+ 009bb4e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009bb4e8 ["INT_ADD", "register:40f0:8", ["const:9bb4e8:8", "const:4:8"]]
+ 009bb4e8 ["CALLIND", null, ["register:0:8"]]
- 009b83a0 bytes 00013fd6
+ 009bb4e8 bytes 00013fd6
- 009b83d4 ["INT_ADD", "register:40f0:8", ["const:9b83d4:8", "const:4:8"]]
- 009b83d4 ["CALL", null, ["callee:0045c314:8"]]
+ 009bb51c ["INT_ADD", "register:40f0:8", ["const:9bb51c:8", "const:4:8"]]
+ 009bb51c ["CALL", null, ["callee:0045c314:8"]]
- 009b83d4 bytes 4487ea97
+ 009bb51c bytes 7e83ea97
- 009b83d8 ["INT_ADD", "register:40f0:8", ["const:9b83d8:8", "const:4:8"]]
- 009b83d8 ["CALL", null, ["callee:00c5cb30:8"]]
+ 009bb520 ["INT_ADD", "register:40f0:8", ["const:9bb520:8", "const:4:8"]]
+ 009bb520 ["CALL", null, ["callee:00c5cb30:8"]]
- 009b83d8 bytes 8e830a94
+ 009bb520 bytes 84850a94
~~~


<a id="compare-2745d3b657f5dc227472d2ed5d850bd3"></a>

### [`009b8750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8750.md) → [`009bb898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bb/009bb898.md) FUN_009bb898

採用 · 移動量 `+0x3148` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b6724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6724.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009b986c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b9/009b986c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b878c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8750.md#insn-009b878c)
- 新版 [`009bb8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bb/009bb898.md#insn-009bb8d4)

~~~diff
- 009b878c ["COPY", "register:0:8", ["register:4040:8"]]
- 009b878c ["INT_ADD", "register:40f0:8", ["const:9b878c:8", "const:4:8"]]
- 009b878c ["CALLIND", null, ["register:0:8"]]
+ 009bb8d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009bb8d4 ["INT_ADD", "register:40f0:8", ["const:9bb8d4:8", "const:4:8"]]
+ 009bb8d4 ["CALLIND", null, ["register:0:8"]]
- 009b878c bytes 00013fd6
+ 009bb8d4 bytes 00013fd6
~~~


<a id="compare-78a859cc194694076498b90fbca102b1"></a>

### [`009b8a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8a10.md) → [`009bbb58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bb/009bbb58.md) FUN_009bbb58

採用 · 移動量 `+0x3148` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b6724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6724.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009b986c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b9/009b986c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b8a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8a10.md#insn-009b8a4c)
- 新版 [`009bbb94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bb/009bbb58.md#insn-009bbb94)

~~~diff
- 009b8a4c ["COPY", "register:0:8", ["register:4040:8"]]
- 009b8a4c ["INT_ADD", "register:40f0:8", ["const:9b8a4c:8", "const:4:8"]]
- 009b8a4c ["CALLIND", null, ["register:0:8"]]
+ 009bbb94 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009bbb94 ["INT_ADD", "register:40f0:8", ["const:9bbb94:8", "const:4:8"]]
+ 009bbb94 ["CALLIND", null, ["register:0:8"]]
- 009b8a4c bytes 00013fd6
+ 009bbb94 bytes 00013fd6
~~~


<a id="compare-e71f48ed13b39a954eca5f63e5114e90"></a>

### [`009b8a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8a60.md) → [`009bbba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bb/009bbba8.md) FUN_009bbba8

採用 · 移動量 `+0x3148` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b8a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8a60.md#insn-009b8a7c)
- 新版 [`009bbbc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bb/009bbba8.md#insn-009bbbc4)

~~~diff
- 009b8a7c ["INT_ADD", "register:40f0:8", ["const:9b8a7c:8", "const:4:8"]]
- 009b8a7c ["CALL", null, ["callee:0045c314:8"]]
+ 009bbbc4 ["INT_ADD", "register:40f0:8", ["const:9bbbc4:8", "const:4:8"]]
+ 009bbbc4 ["CALL", null, ["callee:0045c314:8"]]
- 009b8a7c bytes 9a85ea97
+ 009bbbc4 bytes d481ea97
~~~


<a id="compare-264cd54d16ccd2e0cabd6b5988a7bb7e"></a>

### [`009b8df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8df4.md) → [`009bbf3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bb/009bbf3c.md) FUN_009bbf3c

採用 · 移動量 `+0x3148` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b5c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b5c68.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009b8db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b8/009b8db0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b8e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8df4.md#insn-009b8e30)
- 新版 [`009bbf78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bb/009bbf3c.md#insn-009bbf78)

~~~diff
- 009b8e30 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b8e30 ["INT_ADD", "register:40f0:8", ["const:9b8e30:8", "const:4:8"]]
- 009b8e30 ["CALLIND", null, ["register:0:8"]]
+ 009bbf78 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009bbf78 ["INT_ADD", "register:40f0:8", ["const:9bbf78:8", "const:4:8"]]
+ 009bbf78 ["CALLIND", null, ["register:0:8"]]
- 009b8e30 bytes 00013fd6
+ 009bbf78 bytes 00013fd6
~~~


<a id="compare-c059aec824c771da6419026dbbc2ef4c"></a>

### [`009b90b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b90b4.md) → [`009bc1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bc/009bc1fc.md) FUN_009bc1fc

採用 · 移動量 `+0x3148` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b5c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b5c68.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009b8db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b8/009b8db0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b90f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b90b4.md#insn-009b90f0)
- 新版 [`009bc238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bc/009bc1fc.md#insn-009bc238)

~~~diff
- 009b90f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b90f0 ["INT_ADD", "register:40f0:8", ["const:9b90f0:8", "const:4:8"]]
- 009b90f0 ["CALLIND", null, ["register:0:8"]]
+ 009bc238 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009bc238 ["INT_ADD", "register:40f0:8", ["const:9bc238:8", "const:4:8"]]
+ 009bc238 ["CALLIND", null, ["register:0:8"]]
- 009b90f0 bytes 00013fd6
+ 009bc238 bytes 00013fd6
~~~


<a id="compare-a3452e56cdcb94a458adf04352f66b72"></a>

### [`009b9104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9104.md) → [`009bc24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bc/009bc24c.md) FUN_009bc24c

採用 · 移動量 `+0x3148` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b9120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9104.md#insn-009b9120)
- 新版 [`009bc268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bc/009bc24c.md#insn-009bc268)

~~~diff
- 009b9120 ["INT_ADD", "register:40f0:8", ["const:9b9120:8", "const:4:8"]]
- 009b9120 ["CALL", null, ["callee:0045c314:8"]]
+ 009bc268 ["INT_ADD", "register:40f0:8", ["const:9bc268:8", "const:4:8"]]
+ 009bc268 ["CALL", null, ["callee:0045c314:8"]]
- 009b9120 bytes f183ea97
+ 009bc268 bytes 2b80ea97
~~~


<a id="compare-ca26ae2e369097385e831f45cd65497a"></a>

### [`009b9758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9758.md) → [`009bc8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bc/009bc8a0.md) FUN_009bc8a0

採用 · 移動量 `+0x3148` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b54cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b54cc.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009b8614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b8/009b8614.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b9794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9758.md#insn-009b9794)
- 新版 [`009bc8dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bc/009bc8a0.md#insn-009bc8dc)

~~~diff
- 009b9794 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b9794 ["INT_ADD", "register:40f0:8", ["const:9b9794:8", "const:4:8"]]
- 009b9794 ["CALLIND", null, ["register:0:8"]]
+ 009bc8dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 009bc8dc ["INT_ADD", "register:40f0:8", ["const:9bc8dc:8", "const:4:8"]]
+ 009bc8dc ["CALLIND", null, ["register:0:8"]]
- 009b9794 bytes 00013fd6
+ 009bc8dc bytes 00013fd6
~~~


<a id="compare-9b04a08e3ce502062d83e299224450f2"></a>

### [`009b97a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b97a8.md) → [`009bc8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bc/009bc8f0.md) FUN_009bc8f0

採用 · 移動量 `+0x3148` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b97c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b97a8.md#insn-009b97c4)
- 新版 [`009bc90c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bc/009bc8f0.md#insn-009bc90c)

~~~diff
- 009b97c4 ["INT_ADD", "register:40f0:8", ["const:9b97c4:8", "const:4:8"]]
- 009b97c4 ["CALL", null, ["callee:0045c314:8"]]
+ 009bc90c ["INT_ADD", "register:40f0:8", ["const:9bc90c:8", "const:4:8"]]
+ 009bc90c ["CALL", null, ["callee:0045c314:8"]]
- 009b97c4 bytes 4882ea97
+ 009bc90c bytes 827eea97
~~~


<a id="compare-a893cf74ee1a6c3f8681bfc4288d7a3c"></a>

### [`009b9b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9b80.md) → [`009bccc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bc/009bccc8.md) FUN_009bccc8

採用 · 移動量 `+0x3148` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) · 呼出先 2件 [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 1件 [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) · 呼出先 2件 [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b9b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9b80.md#insn-009b9b98) · [`009b9bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9b80.md#insn-009b9bc0)
- 新版 [`009bcce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bc/009bccc8.md#insn-009bcce0) · [`009bcd08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bc/009bccc8.md#insn-009bcd08)

~~~diff
- 009b9b98 ["INT_ADD", "register:40f0:8", ["const:9b9b98:8", "const:4:8"]]
- 009b9b98 ["CALL", null, ["callee:0046ef64:8"]]
+ 009bcce0 ["INT_ADD", "register:40f0:8", ["const:9bcce0:8", "const:4:8"]]
+ 009bcce0 ["CALL", null, ["callee:0046ef64:8"]]
- 009b9b98 bytes 67ccea97
+ 009bcce0 bytes a1c8ea97
- 009b9bc0 ["INT_ADD", "register:40f0:8", ["const:9b9bc0:8", "const:4:8"]]
- 009b9bc0 ["CALL", null, ["callee:00c58920:8"]]
+ 009bcd08 ["INT_ADD", "register:40f0:8", ["const:9bcd08:8", "const:4:8"]]
+ 009bcd08 ["CALL", null, ["callee:00c58920:8"]]
- 009b9bc0 bytes 0c6d0a94
+ 009bcd08 bytes 066f0a94
~~~


<a id="compare-fd2f8f955d2b90db21c78fc9084436db"></a>

### [`009b9bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9bd4.md) → [`009bcd1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bc/009bcd1c.md) FUN_009bcd1c

採用 · 移動量 `+0x3148` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`008498e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008498e8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 3件 [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084c030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c030.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b9bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9bd4.md#insn-009b9bf8) · [`009b9c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9bd4.md#insn-009b9c0c) · [`009b9c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9bd4.md#insn-009b9c2c)
- 新版 [`009bcd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bc/009bcd1c.md#insn-009bcd40) · [`009bcd54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bc/009bcd1c.md#insn-009bcd54) · [`009bcd74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bc/009bcd1c.md#insn-009bcd74)

~~~diff
- 009b9bf8 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b9bf8 ["INT_ADD", "register:40f0:8", ["const:9b9bf8:8", "const:4:8"]]
- 009b9bf8 ["CALLIND", null, ["register:0:8"]]
+ 009bcd40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009bcd40 ["INT_ADD", "register:40f0:8", ["const:9bcd40:8", "const:4:8"]]
+ 009bcd40 ["CALLIND", null, ["register:0:8"]]
- 009b9bf8 bytes 00013fd6
+ 009bcd40 bytes 00013fd6
- 009b9c0c ["INT_ADD", "register:40f0:8", ["const:9b9c0c:8", "const:4:8"]]
- 009b9c0c ["CALL", null, ["callee:00c58950:8"]]
+ 009bcd54 ["INT_ADD", "register:40f0:8", ["const:9bcd54:8", "const:4:8"]]
+ 009bcd54 ["CALL", null, ["callee:00c58950:8"]]
- 009b9c0c bytes 056d0a94
+ 009bcd54 bytes ff6e0a94
- 009b9c2c ["COPY", "register:0:8", ["register:4040:8"]]
- 009b9c2c ["INT_ADD", "register:40f0:8", ["const:9b9c2c:8", "const:4:8"]]
- 009b9c2c ["CALLIND", null, ["register:0:8"]]
+ 009bcd74 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009bcd74 ["INT_ADD", "register:40f0:8", ["const:9bcd74:8", "const:4:8"]]
+ 009bcd74 ["CALLIND", null, ["register:0:8"]]
- 009b9c2c bytes 00013fd6
+ 009bcd74 bytes 00013fd6
~~~


<a id="compare-4a9f530a4d95a33550aae50450882fcb"></a>

### [`009ba7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009ba7f4.md) → [`009bd93c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bd/009bd93c.md) FUN_009bd93c

採用 · 移動量 `+0x3148` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009bb6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bb/009bb6e4.md) · 呼出先 4件 [`0093719c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/0093719c.md) [`009aece8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aece8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`009be82c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009be/009be82c.md) · 呼出先 4件 [`0093ae5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093ae5c.md) [`009b1e30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b1/009b1e30.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ba824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009ba7f4.md#insn-009ba824) · [`009ba87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009ba7f4.md#insn-009ba87c) · [`009ba88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009ba7f4.md#insn-009ba88c)
- 新版 [`009bd96c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bd/009bd93c.md#insn-009bd96c) · [`009bd9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bd/009bd93c.md#insn-009bd9c4) · [`009bd9d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bd/009bd93c.md#insn-009bd9d4)

~~~diff
- 009ba824 ["INT_ADD", "register:40f0:8", ["const:9ba824:8", "const:4:8"]]
- 009ba824 ["CALL", null, ["callee:009b1e30:8"]]
+ 009bd96c ["INT_ADD", "register:40f0:8", ["const:9bd96c:8", "const:4:8"]]
+ 009bd96c ["CALL", null, ["callee:009b1e30:8"]]
- 009ba824 bytes 31d1ff97
+ 009bd96c bytes 31d1ff97
- 009ba87c ["INT_ADD", "register:40f0:8", ["const:9ba87c:8", "const:4:8"]]
- 009ba87c ["CALL", null, ["callee:0093ae5c:8"]]
+ 009bd9c4 ["INT_ADD", "register:40f0:8", ["const:9bd9c4:8", "const:4:8"]]
+ 009bd9c4 ["CALL", null, ["callee:0093ae5c:8"]]
- 009ba87c bytes 48f2fd97
+ 009bd9c4 bytes 26f5fd97
- 009ba88c ["INT_ADD", "register:40f0:8", ["const:9ba88c:8", "const:4:8"]]
- 009ba88c ["CALL", null, ["callee:00c5cb00:8"]]
+ 009bd9d4 ["INT_ADD", "register:40f0:8", ["const:9bd9d4:8", "const:4:8"]]
+ 009bd9d4 ["CALL", null, ["callee:00c5cb00:8"]]
- 009ba88c bytes 557a0a94
+ 009bd9d4 bytes 4b7c0a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d863e4aa4eca117da55db519ffa2ae8"></a>

### [`009baa4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009baa4c.md) → [`009bdb94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bd/009bdb94.md) FUN_009bdb94

採用 · 移動量 `+0x3148` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 2件 [`009aeed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aeed0.md) [`00acd214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd214.md)
- 新版 呼出元 1件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) · 呼出先 2件 [`009b2018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b2/009b2018.md) [`00ad0574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad0574.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009baa70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009baa4c.md#insn-009baa70) · [`009baa84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009baa4c.md#insn-009baa84)
- 新版 [`009bdbb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bd/009bdb94.md#insn-009bdbb8) · [`009bdbcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bd/009bdb94.md#insn-009bdbcc)

~~~diff
- 009baa70 ["INT_ADD", "register:40f0:8", ["const:9baa70:8", "const:4:8"]]
- 009baa70 ["CALL", null, ["callee:009b2018:8"]]
+ 009bdbb8 ["INT_ADD", "register:40f0:8", ["const:9bdbb8:8", "const:4:8"]]
+ 009bdbb8 ["CALL", null, ["callee:009b2018:8"]]
- 009baa70 bytes 18d1ff97
+ 009bdbb8 bytes 18d1ff97
- 009baa84 ["INT_ADD", "register:40f0:8", ["const:9baa84:8", "const:4:8"]]
- 009baa84 ["CALL", null, ["callee:00ad0574:8"]]
+ 009bdbcc ["INT_ADD", "register:40f0:8", ["const:9bdbcc:8", "const:4:8"]]
+ 009bdbcc ["CALL", null, ["callee:00ad0574:8"]]
- 009baa84 bytes e4490494
+ 009bdbcc bytes 6a4a0494
~~~


<a id="compare-3b0d1669f7a24fddfae1f3d38e9d0d47"></a>

### [`009bb3a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bb/009bb3a4.md) → [`009be4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009be/009be4ec.md) FUN_009be4ec

採用 · 移動量 `+0x3148` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 1件 [`009aeed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aeed0.md)
- 新版 呼出元 2件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) · 呼出先 1件 [`009b2018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b2/009b2018.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009bb3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bb/009bb3a4.md#insn-009bb3b8)
- 新版 [`009be500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009be/009be4ec.md#insn-009be500)

~~~diff
- 009bb3b8 ["INT_ADD", "register:40f0:8", ["const:9bb3b8:8", "const:4:8"]]
- 009bb3b8 ["CALL", null, ["callee:009b2018:8"]]
+ 009be500 ["INT_ADD", "register:40f0:8", ["const:9be500:8", "const:4:8"]]
+ 009be500 ["CALL", null, ["callee:009b2018:8"]]
- 009bb3b8 bytes c6ceff97
+ 009be500 bytes c6ceff97
~~~


<a id="compare-ef7209c6f567099055ea073c1d965250"></a>

### [`009c234c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c234c.md) → [`009c5484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009c5/009c5484.md) FUN_009c5484

採用 · 移動量 `+0x3138` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0086ab34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086ab34.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0086d324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086d324.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009c2370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c234c.md#insn-009c2370)
- 新版 [`009c54a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009c5/009c5484.md#insn-009c54a8)

~~~diff
- 009c2370 ["INT_ADD", "register:40f0:8", ["const:9c2370:8", "const:4:8"]]
- 009c2370 ["CALL", null, ["callee:0086d324:8"]]
+ 009c54a8 ["INT_ADD", "register:40f0:8", ["const:9c54a8:8", "const:4:8"]]
+ 009c54a8 ["CALL", null, ["callee:0086d324:8"]]
- 009c2370 bytes f1a1fa97
+ 009c54a8 bytes 9f9ffa97
~~~


<a id="compare-08514dedf7b8e49c3856b3b541332996"></a>

### [`009c46b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c4/009c46b8.md) → [`009c77f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009c7/009c77f0.md) FUN_009c77f0

採用 · 移動量 `+0x3138` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`0086bbf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bbf4.md) [`0086cec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cec0.md)
- 新版 呼出元 1件 [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) · 呼出先 3件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`0086e3e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e3e4.md) [`0086f6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f6b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009c46f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c4/009c46b8.md#insn-009c46f0) · [`009c470c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c4/009c46b8.md#insn-009c470c) · [`009c4724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c4/009c46b8.md#insn-009c4724)
- 新版 [`009c7828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009c7/009c77f0.md#insn-009c7828) · [`009c7844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009c7/009c77f0.md#insn-009c7844) · [`009c785c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009c7/009c77f0.md#insn-009c785c)

~~~diff
- 009c46f0 ["INT_ADD", "register:40f0:8", ["const:9c46f0:8", "const:4:8"]]
- 009c46f0 ["CALL", null, ["callee:005c3dc8:8"]]
+ 009c7828 ["INT_ADD", "register:40f0:8", ["const:9c7828:8", "const:4:8"]]
+ 009c7828 ["CALL", null, ["callee:005c3dc8:8"]]
- 009c46f0 bytes 2bf5ef97
+ 009c7828 bytes 68f1ef97
- 009c470c ["INT_ADD", "register:40f0:8", ["const:9c470c:8", "const:4:8"]]
- 009c470c ["CALL", null, ["callee:0086f6b0:8"]]
+ 009c7844 ["INT_ADD", "register:40f0:8", ["const:9c7844:8", "const:4:8"]]
+ 009c7844 ["CALL", null, ["callee:0086f6b0:8"]]
- 009c470c bytes eda1fa97
+ 009c7844 bytes 9b9ffa97
- 009c4724 ["INT_ADD", "register:40f0:8", ["const:9c4724:8", "const:4:8"]]
- 009c4724 ["CALL", null, ["callee:0086e3e4:8"]]
+ 009c785c ["INT_ADD", "register:40f0:8", ["const:9c785c:8", "const:4:8"]]
+ 009c785c ["CALL", null, ["callee:0086e3e4:8"]]
- 009c4724 bytes 349dfa97
+ 009c785c bytes e29afa97
~~~


<a id="compare-7684928826bae150cccc2451389318c2"></a>

### [`009c9e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9e44.md) → [`009ccf7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009cc/009ccf7c.md) FUN_009ccf7c

採用 · 移動量 `+0x3138` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009c4d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c4/009c4d78.md) · 呼出先 2件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009c7eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009c7/009c7eb0.md) · 呼出先 2件 [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009c9ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9e44.md#insn-009c9ef4) · [`009c9f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9e44.md#insn-009c9f04) · [`009c9f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9e44.md#insn-009c9f0c)
- 新版 [`009cd02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009cc/009ccf7c.md#insn-009cd02c) · [`009cd03c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009cc/009ccf7c.md#insn-009cd03c) · [`009cd044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009cc/009ccf7c.md#insn-009cd044)

~~~diff
- 009c9ef4 ["INT_ADD", "register:40f0:8", ["const:9c9ef4:8", "const:4:8"]]
- 009c9ef4 ["CALL", null, ["callee:00496bb0:8"]]
+ 009cd02c ["INT_ADD", "register:40f0:8", ["const:9cd02c:8", "const:4:8"]]
+ 009cd02c ["CALL", null, ["callee:00496bb0:8"]]
- 009c9ef4 bytes a32aeb97
+ 009cd02c bytes e126eb97
- 009c9f04 ["INT_ADD", "register:40f0:8", ["const:9c9f04:8", "const:4:8"]]
- 009c9f04 ["CALL", null, ["callee:00c5cb00:8"]]
+ 009cd03c ["INT_ADD", "register:40f0:8", ["const:9cd03c:8", "const:4:8"]]
+ 009cd03c ["CALL", null, ["callee:00c5cb00:8"]]
- 009c9f04 bytes b73c0a94
+ 009cd03c bytes b13e0a94
- 009c9f0c ["INT_ADD", "register:40f0:8", ["const:9c9f0c:8", "const:4:8"]]
- 009c9f0c ["CALL", null, ["callee:00c5cb00:8"]]
+ 009cd044 ["INT_ADD", "register:40f0:8", ["const:9cd044:8", "const:4:8"]]
+ 009cd044 ["CALL", null, ["callee:00c5cb00:8"]]
- 009c9f0c bytes b53c0a94
+ 009cd044 bytes af3e0a94
~~~


<a id="compare-946d01d75efe426ca800ccc2b8ea53b5"></a>

### [`009cd9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd9b0.md) → [`009d0ae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d0/009d0ae8.md) FUN_009d0ae8

採用 · 移動量 `+0x3138` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`00804038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00804/00804038.md) · 呼出先 6件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0087fe8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087f/0087fe8c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`008066b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/008066b8.md) · 呼出先 6件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`00882674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00882/00882674.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009cd9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd9b0.md#insn-009cd9e4) · [`009cd9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd9b0.md#insn-009cd9fc) · [`009cda10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd9b0.md#insn-009cda10)
- 新版 [`009d0b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d0/009d0ae8.md#insn-009d0b1c) · [`009d0b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d0/009d0ae8.md#insn-009d0b34) · [`009d0b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d0/009d0ae8.md#insn-009d0b48)

~~~diff
- 009cd9e4 ["INT_ADD", "register:40f0:8", ["const:9cd9e4:8", "const:4:8"]]
- 009cd9e4 ["CALL", null, ["callee:00882674:8"]]
+ 009d0b1c ["INT_ADD", "register:40f0:8", ["const:9d0b1c:8", "const:4:8"]]
+ 009d0b1c ["CALL", null, ["callee:00882674:8"]]
- 009cd9e4 bytes 2ac9fa97
+ 009d0b1c bytes d6c6fa97
- 009cd9fc ["INT_ADD", "register:40f0:8", ["const:9cd9fc:8", "const:4:8"]]
- 009cd9fc ["CALL", null, ["callee:00c58920:8"]]
+ 009d0b34 ["INT_ADD", "register:40f0:8", ["const:9d0b34:8", "const:4:8"]]
+ 009d0b34 ["CALL", null, ["callee:00c58920:8"]]
- 009cd9fc bytes 7d1d0a94
+ 009d0b34 bytes 7b1f0a94
- 009cda10 ["INT_ADD", "register:40f0:8", ["const:9cda10:8", "const:4:8"]]
- 009cda10 ["CALL", null, ["callee:00c58950:8"]]
+ 009d0b48 ["INT_ADD", "register:40f0:8", ["const:9d0b48:8", "const:4:8"]]
+ 009d0b48 ["CALL", null, ["callee:00c58950:8"]]
- 009cda10 bytes 841d0a94
+ 009d0b48 bytes 821f0a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b08c43cb977b0baafd7cd6bcd77f836"></a>

### [`009d490c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d490c.md) → [`009d7a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7a0c.md) FUN_009d7a0c

採用 · 移動量 `+0x3100` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`009d4788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d4/009d4788.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009d4974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d490c.md#insn-009d4974) · [`009d49ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d490c.md#insn-009d49ac)
- 新版 [`009d7a74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7a0c.md#insn-009d7a74) · [`009d7aac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7a0c.md#insn-009d7aac)

~~~diff
- 009d4974 ["INT_ADD", "register:40f0:8", ["const:9d4974:8", "const:4:8"]]
- 009d4974 ["CALL", null, ["callee:00c5cae0:8"]]
+ 009d7a74 ["INT_ADD", "register:40f0:8", ["const:9d7a74:8", "const:4:8"]]
+ 009d7a74 ["CALL", null, ["callee:00c5cae0:8"]]
- 009d4974 bytes 13120a94
+ 009d7a74 bytes 1b140a94
- 009d49ac ["INT_ADD", "register:40f0:8", ["const:9d49ac:8", "const:4:8"]]
- 009d49ac ["CALL", null, ["callee:0043e144:8"]]
+ 009d7aac ["INT_ADD", "register:40f0:8", ["const:9d7aac:8", "const:4:8"]]
+ 009d7aac ["CALL", null, ["callee:0043e144:8"]]
- 009d49ac bytes 5a9de997
+ 009d7aac bytes a699e997
~~~


<a id="compare-0b06926b1503b684b84449fa75b1cf5b"></a>

### [`009d49d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d49d4.md) → [`009d7ad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7ad4.md) FUN_009d7ad4

採用 · 移動量 `+0x3100` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`009d4788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d4/009d4788.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009d4a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d49d4.md#insn-009d4a3c) · [`009d4a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d49d4.md#insn-009d4a74)
- 新版 [`009d7b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7ad4.md#insn-009d7b3c) · [`009d7b74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7ad4.md#insn-009d7b74)

~~~diff
- 009d4a3c ["INT_ADD", "register:40f0:8", ["const:9d4a3c:8", "const:4:8"]]
- 009d4a3c ["CALL", null, ["callee:00c5cae0:8"]]
+ 009d7b3c ["INT_ADD", "register:40f0:8", ["const:9d7b3c:8", "const:4:8"]]
+ 009d7b3c ["CALL", null, ["callee:00c5cae0:8"]]
- 009d4a3c bytes e1110a94
+ 009d7b3c bytes e9130a94
- 009d4a74 ["INT_ADD", "register:40f0:8", ["const:9d4a74:8", "const:4:8"]]
- 009d4a74 ["CALL", null, ["callee:0043e144:8"]]
+ 009d7b74 ["INT_ADD", "register:40f0:8", ["const:9d7b74:8", "const:4:8"]]
+ 009d7b74 ["CALL", null, ["callee:0043e144:8"]]
- 009d4a74 bytes 289de997
+ 009d7b74 bytes 7499e997
~~~


<a id="compare-5c167e24dd54957ec650db0880fbcda6"></a>

### [`009d4a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4a9c.md) → [`009d7b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7b9c.md) FUN_009d7b9c

採用 · 移動量 `+0x3100` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`009d4788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d4/009d4788.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009d4ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4a9c.md#insn-009d4ae0)
- 新版 [`009d7be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7b9c.md#insn-009d7be0)

~~~diff
- 009d4ae0 ["INT_ADD", "register:40f0:8", ["const:9d4ae0:8", "const:4:8"]]
- 009d4ae0 ["CALL", null, ["callee:00c5cca0:8"]]
+ 009d7be0 ["INT_ADD", "register:40f0:8", ["const:9d7be0:8", "const:4:8"]]
+ 009d7be0 ["CALL", null, ["callee:00c5cca0:8"]]
- 009d4ae0 bytes 28120a94
+ 009d7be0 bytes 30140a94
~~~


<a id="compare-c687c536bc5128224812819a53c3bc80"></a>

### [`009d4b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4b04.md) → [`009d7c04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7c04.md) FUN_009d7c04

採用 · 移動量 `+0x3100` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`009d4788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d4/009d4788.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009d4b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4b04.md#insn-009d4b6c) · [`009d4ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4b04.md#insn-009d4ba8)
- 新版 [`009d7c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7c04.md#insn-009d7c6c) · [`009d7ca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7c04.md#insn-009d7ca8)

~~~diff
- 009d4b6c ["INT_ADD", "register:40f0:8", ["const:9d4b6c:8", "const:4:8"]]
- 009d4b6c ["CALL", null, ["callee:00c5cae0:8"]]
+ 009d7c6c ["INT_ADD", "register:40f0:8", ["const:9d7c6c:8", "const:4:8"]]
+ 009d7c6c ["CALL", null, ["callee:00c5cae0:8"]]
- 009d4b6c bytes 95110a94
+ 009d7c6c bytes 9d130a94
- 009d4ba8 ["INT_ADD", "register:40f0:8", ["const:9d4ba8:8", "const:4:8"]]
- 009d4ba8 ["CALL", null, ["callee:0043e144:8"]]
+ 009d7ca8 ["INT_ADD", "register:40f0:8", ["const:9d7ca8:8", "const:4:8"]]
+ 009d7ca8 ["CALL", null, ["callee:0043e144:8"]]
- 009d4ba8 bytes db9ce997
+ 009d7ca8 bytes 2799e997
~~~


<a id="compare-fb950176cd81de4f3f1be545d2701d36"></a>

### [`009d4bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4bd0.md) → [`009d7cd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7cd0.md) FUN_009d7cd0

採用 · 移動量 `+0x3100` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 2件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009d4788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d4/009d4788.md) · 呼出先 2件 [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009d4c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4bd0.md#insn-009d4c7c) · [`009d4c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4bd0.md#insn-009d4c84)
- 新版 [`009d7d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7cd0.md#insn-009d7d7c) · [`009d7d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7cd0.md#insn-009d7d84)

~~~diff
- 009d4c7c ["INT_ADD", "register:40f0:8", ["const:9d4c7c:8", "const:4:8"]]
- 009d4c7c ["CALL", null, ["callee:00496bb0:8"]]
+ 009d7d7c ["INT_ADD", "register:40f0:8", ["const:9d7d7c:8", "const:4:8"]]
+ 009d7d7c ["CALL", null, ["callee:00496bb0:8"]]
- 009d4c7c bytes 41ffea97
+ 009d7d7c bytes 8dfbea97
- 009d4c84 ["INT_ADD", "register:40f0:8", ["const:9d4c84:8", "const:4:8"]]
- 009d4c84 ["CALL", null, ["callee:00c5cb00:8"]]
+ 009d7d84 ["INT_ADD", "register:40f0:8", ["const:9d7d84:8", "const:4:8"]]
+ 009d7d84 ["CALL", null, ["callee:00c5cb00:8"]]
- 009d4c84 bytes 57110a94
+ 009d7d84 bytes 5f130a94
~~~


<a id="compare-bac2632bab03220c1e438b294fad240c"></a>

### [`009d4c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4c98.md) → [`009d7d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7d98.md) FUN_009d7d98

採用 · 移動量 `+0x3100` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 8件 [`00801474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801474.md) [`00a355c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a355c8.md) [`00a35b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a35b00.md) [`00a36a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a36a80.md) [`00a36a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a36a90.md)
- 新版 呼出元 1件 [`009d4788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d4/009d4788.md) · 呼出先 8件 [`00803af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803af4.md) [`00a38774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38774.md) [`00a38cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38cac.md) [`00a39c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a39/00a39c2c.md) [`00a39c3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a39/00a39c3c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009d4cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4c98.md#insn-009d4cdc) · [`009d4ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4c98.md#insn-009d4ce4) · [`009d4ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4c98.md#insn-009d4ce8)
- 新版 [`009d7ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7d98.md#insn-009d7ddc) · [`009d7de4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7d98.md#insn-009d7de4) · [`009d7de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7d98.md#insn-009d7de8)

~~~diff
- 009d4cdc ["INT_ADD", "register:40f0:8", ["const:9d4cdc:8", "const:4:8"]]
- 009d4cdc ["CALL", null, ["callee:00803af4:8"]]
+ 009d7ddc ["INT_ADD", "register:40f0:8", ["const:9d7ddc:8", "const:4:8"]]
+ 009d7ddc ["CALL", null, ["callee:00803af4:8"]]
- 009d4cdc bytes e6b1f897
+ 009d7ddc bytes 46aff897
- 009d4ce4 ["INT_ADD", "register:40f0:8", ["const:9d4ce4:8", "const:4:8"]]
- 009d4ce4 ["CALL", null, ["callee:00a3a0f4:8"]]
+ 009d7de4 ["INT_ADD", "register:40f0:8", ["const:9d7de4:8", "const:4:8"]]
+ 009d7de4 ["CALL", null, ["callee:00a3a0f4:8"]]
- 009d4ce4 bytes 99880194
+ 009d7de4 bytes c4880194
- 009d4ce8 ["INT_ADD", "register:40f0:8", ["const:9d4ce8:8", "const:4:8"]]
- 009d4ce8 ["CALL", null, ["callee:00a3d0c4:8"]]
+ 009d7de8 ["INT_ADD", "register:40f0:8", ["const:9d7de8:8", "const:4:8"]]
+ 009d7de8 ["CALL", null, ["callee:00a3d0c4:8"]]
- 009d4ce8 bytes 8d940194
+ 009d7de8 bytes b7940194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ab93f924bc5db56933abaf77342b25d"></a>

### [`009dd2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd2a0.md) → [`009e0314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e0/009e0314.md) FUN_009e0314

採用 · 移動量 `+0x3074` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · 呼出先 2件 [`0046c0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0c4.md) [`00470424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470424.md)
- 新版 呼出元 1件 [`0070a408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0070a/0070a408.md) · 呼出先 2件 [`0046e2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046e2f4.md) [`00472654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009dd2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd2a0.md#insn-009dd2f0)
- 新版 [`009e0364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e0/009e0314.md#insn-009e0364)

~~~diff
- 009dd2f0 ["INT_ADD", "register:40f0:8", ["const:9dd2f0:8", "const:4:8"]]
- 009dd2f0 ["CALL", null, ["callee:00472654:8"]]
+ 009e0364 ["INT_ADD", "register:40f0:8", ["const:9e0364:8", "const:4:8"]]
+ 009e0364 ["CALL", null, ["callee:00472654:8"]]
- 009dd2f0 bytes 4d4cea97
+ 009e0364 bytes bc48ea97
~~~


<a id="compare-d7085c5e1eab55e322761a43852f414c"></a>

### [`009dd318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd318.md) → [`009e038c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e0/009e038c.md) FUN_009e038c

採用 · 移動量 `+0x3074` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · 呼出先 2件 [`0046c0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0c4.md) [`00470424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470424.md)
- 新版 呼出元 1件 [`0070a408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0070a/0070a408.md) · 呼出先 2件 [`0046e2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046e2f4.md) [`00472654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009dd368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd318.md#insn-009dd368)
- 新版 [`009e03dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e0/009e038c.md#insn-009e03dc)

~~~diff
- 009dd368 ["INT_ADD", "register:40f0:8", ["const:9dd368:8", "const:4:8"]]
- 009dd368 ["CALL", null, ["callee:00472654:8"]]
+ 009e03dc ["INT_ADD", "register:40f0:8", ["const:9e03dc:8", "const:4:8"]]
+ 009e03dc ["CALL", null, ["callee:00472654:8"]]
- 009dd368 bytes 2f4cea97
+ 009e03dc bytes 9e48ea97
~~~


<a id="compare-f624a5a080f781d6bf0dcfe8be22f939"></a>

### [`009df450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009df450.md) → [`009e254c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e2/009e254c.md) FUN_009e254c

採用 · 移動量 `+0x30fc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) [`009df9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009df9d8.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)
- 新版 呼出元 3件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`007e2848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e2/007e2848.md) [`009e2ad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e2/009e2ad4.md) · 呼出先 3件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5d0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009df4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009df450.md#insn-009df4e4) · [`009df520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009df450.md#insn-009df520) · [`009df564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009df450.md#insn-009df564)
- 新版 [`009e25e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e2/009e254c.md#insn-009e25e0) · [`009e261c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e2/009e254c.md#insn-009e261c) · [`009e2660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e2/009e254c.md#insn-009e2660)

~~~diff
- 009df4e4 ["INT_ADD", "register:40f0:8", ["const:9df4e4:8", "const:4:8"]]
- 009df4e4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 009e25e0 ["INT_ADD", "register:40f0:8", ["const:9e25e0:8", "const:4:8"]]
+ 009e25e0 ["CALL", null, ["callee:00c5cae0:8"]]
- 009df4e4 bytes 37e70994
+ 009e25e0 bytes 40e90994
- 009df520 ["INT_ADD", "register:40f0:8", ["const:9df520:8", "const:4:8"]]
- 009df520 ["CALL", null, ["callee:0043e144:8"]]
+ 009e261c ["INT_ADD", "register:40f0:8", ["const:9e261c:8", "const:4:8"]]
+ 009e261c ["CALL", null, ["callee:0043e144:8"]]
- 009df520 bytes 7d72e997
+ 009e261c bytes ca6ee997
- 009df564 ["INT_ADD", "register:40f0:8", ["const:9df564:8", "const:4:8"]]
- 009df564 ["CALL", null, ["callee:00c5d0a0:8"]]
+ 009e2660 ["INT_ADD", "register:40f0:8", ["const:9e2660:8", "const:4:8"]]
+ 009e2660 ["CALL", null, ["callee:00c5d0a0:8"]]
- 009df564 bytes 87e80994
+ 009e2660 bytes 90ea0994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29b07cb5284fd0a4f82508d55964d780"></a>

### [`009dfb6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfb6c.md) → [`009e2c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e2/009e2c68.md) FUN_009e2c68

採用 · 移動量 `+0x30fc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2f414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2f414.md) · 呼出先 2件 [`00480548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md) [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md)
- 新版 呼出元 1件 [`00a325c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a32/00a325c0.md) · 呼出先 2件 [`00482778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482778.md) [`00482898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482898.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009dfb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfb6c.md#insn-009dfb84) · [`009dfb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfb6c.md#insn-009dfb90) · [`009dfb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfb6c.md#insn-009dfb9c)
- 新版 [`009e2c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e2/009e2c68.md#insn-009e2c80) · [`009e2c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e2/009e2c68.md#insn-009e2c8c) · [`009e2c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e2/009e2c68.md#insn-009e2c98)

~~~diff
- 009dfb84 ["INT_ADD", "register:40f0:8", ["const:9dfb84:8", "const:4:8"]]
- 009dfb84 ["CALL", null, ["callee:00482778:8"]]
+ 009e2c80 ["INT_ADD", "register:40f0:8", ["const:9e2c80:8", "const:4:8"]]
+ 009e2c80 ["CALL", null, ["callee:00482778:8"]]
- 009dfb84 bytes 7182ea97
+ 009e2c80 bytes be7eea97
- 009dfb90 ["INT_ADD", "register:40f0:8", ["const:9dfb90:8", "const:4:8"]]
- 009dfb90 ["CALL", null, ["callee:00482778:8"]]
+ 009e2c8c ["INT_ADD", "register:40f0:8", ["const:9e2c8c:8", "const:4:8"]]
+ 009e2c8c ["CALL", null, ["callee:00482778:8"]]
- 009dfb90 bytes 6e82ea97
+ 009e2c8c bytes bb7eea97
- 009dfb9c ["INT_ADD", "register:40f0:8", ["const:9dfb9c:8", "const:4:8"]]
- 009dfb9c ["CALL", null, ["callee:00482898:8"]]
+ 009e2c98 ["INT_ADD", "register:40f0:8", ["const:9e2c98:8", "const:4:8"]]
+ 009e2c98 ["CALL", null, ["callee:00482898:8"]]
- 009dfb9c bytes b382ea97
+ 009e2c98 bytes 007fea97
~~~


<a id="compare-e675588f2c188aa5bfb3a88fac3e42a9"></a>

### [`009dfbb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfbb4.md) → [`009e2cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e2/009e2cb0.md) FUN_009e2cb0

採用 · 移動量 `+0x30fc` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2f918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2f918.md) · 呼出先 2件 [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md) [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md)
- 新版 呼出元 1件 [`00a32ac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a32/00a32ac4.md) · 呼出先 2件 [`00483188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483188.md) [`004832e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004832e8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009dfbd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfbb4.md#insn-009dfbd4) · [`009dfbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfbb4.md#insn-009dfbe0)
- 新版 [`009e2cd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e2/009e2cb0.md#insn-009e2cd0) · [`009e2cdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e2/009e2cb0.md#insn-009e2cdc)

~~~diff
- 009dfbd4 ["INT_ADD", "register:40f0:8", ["const:9dfbd4:8", "const:4:8"]]
- 009dfbd4 ["CALL", null, ["callee:00483188:8"]]
+ 009e2cd0 ["INT_ADD", "register:40f0:8", ["const:9e2cd0:8", "const:4:8"]]
+ 009e2cd0 ["CALL", null, ["callee:00483188:8"]]
- 009dfbd4 bytes e184ea97
+ 009e2cd0 bytes 2e81ea97
- 009dfbe0 ["INT_ADD", "register:40f0:8", ["const:9dfbe0:8", "const:4:8"]]
- 009dfbe0 ["CALL", null, ["callee:00483188:8"]]
+ 009e2cdc ["INT_ADD", "register:40f0:8", ["const:9e2cdc:8", "const:4:8"]]
+ 009e2cdc ["CALL", null, ["callee:00483188:8"]]
- 009dfbe0 bytes de84ea97
+ 009e2cdc bytes 2b81ea97
~~~


<a id="compare-dc64eccc975c86c49930c837eb4ea106"></a>

### [`009dff88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dff88.md) → [`009e3084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e3084.md) FUN_009e3084

採用 · 移動量 `+0x30fc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009e1174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1174.md) · 呼出先 11件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00480488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md) [`007faf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faf80.md)
- 新版 呼出元 1件 [`009e4270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e4/009e4270.md) · 呼出先 11件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`004826b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004826b8.md) [`00482718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482718.md) [`007fd600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd600.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009dffcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dff88.md#insn-009dffcc) · [`009e0028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dff88.md#insn-009e0028) · [`009e0038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dff88.md#insn-009e0038)
- 新版 [`009e30c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e3084.md#insn-009e30c8) · [`009e3124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e3084.md#insn-009e3124) · [`009e3134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e3084.md#insn-009e3134)

~~~diff
- 009dffcc ["INT_ADD", "register:40f0:8", ["const:9dffcc:8", "const:4:8"]]
- 009dffcc ["CALL", null, ["callee:004826b8:8"]]
+ 009e30c8 ["INT_ADD", "register:40f0:8", ["const:9e30c8:8", "const:4:8"]]
+ 009e30c8 ["CALL", null, ["callee:004826b8:8"]]
- 009dffcc bytes 2f81ea97
+ 009e30c8 bytes 7c7dea97
- 009e0028 ["INT_ADD", "register:40f0:8", ["const:9e0028:8", "const:4:8"]]
- 009e0028 ["CALL", null, ["callee:00482718:8"]]
+ 009e3124 ["INT_ADD", "register:40f0:8", ["const:9e3124:8", "const:4:8"]]
+ 009e3124 ["CALL", null, ["callee:00482718:8"]]
- 009e0028 bytes 3081ea97
+ 009e3124 bytes 7d7dea97
- 009e0038 ["INT_ADD", "register:40f0:8", ["const:9e0038:8", "const:4:8"]]
- 009e0038 ["CALL", null, ["callee:004826b8:8"]]
+ 009e3134 ["INT_ADD", "register:40f0:8", ["const:9e3134:8", "const:4:8"]]
+ 009e3134 ["CALL", null, ["callee:004826b8:8"]]
- 009e0038 bytes 1481ea97
+ 009e3134 bytes 617dea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6f4321052f0989451067196faea27f45"></a>

### [`009e06d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e06d8.md) → [`009e37d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e37d4.md) FUN_009e37d4

採用 · 移動量 `+0x30fc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009e1438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1438.md) · 呼出先 2件 [`00480ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md) [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md)
- 新版 呼出元 1件 [`009e4534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e4/009e4534.md) · 呼出先 2件 [`004830d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004830d8.md) [`00483130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483130.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e0718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e06d8.md#insn-009e0718) · [`009e0730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e06d8.md#insn-009e0730) · [`009e073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e06d8.md#insn-009e073c)
- 新版 [`009e3814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e37d4.md#insn-009e3814) · [`009e382c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e37d4.md#insn-009e382c) · [`009e3838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e37d4.md#insn-009e3838)

~~~diff
- 009e0718 ["INT_ADD", "register:40f0:8", ["const:9e0718:8", "const:4:8"]]
- 009e0718 ["CALL", null, ["callee:004830d8:8"]]
+ 009e3814 ["INT_ADD", "register:40f0:8", ["const:9e3814:8", "const:4:8"]]
+ 009e3814 ["CALL", null, ["callee:004830d8:8"]]
- 009e0718 bytes e481ea97
+ 009e3814 bytes 317eea97
- 009e0730 ["INT_ADD", "register:40f0:8", ["const:9e0730:8", "const:4:8"]]
- 009e0730 ["CALL", null, ["callee:00483130:8"]]
+ 009e382c ["INT_ADD", "register:40f0:8", ["const:9e382c:8", "const:4:8"]]
+ 009e382c ["CALL", null, ["callee:00483130:8"]]
- 009e0730 bytes f481ea97
+ 009e382c bytes 417eea97
- 009e073c ["INT_ADD", "register:40f0:8", ["const:9e073c:8", "const:4:8"]]
- 009e073c ["CALL", null, ["callee:004830d8:8"]]
+ 009e3838 ["INT_ADD", "register:40f0:8", ["const:9e3838:8", "const:4:8"]]
+ 009e3838 ["CALL", null, ["callee:004830d8:8"]]
- 009e073c bytes db81ea97
+ 009e3838 bytes 287eea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c2b194e4df9d907f8787a726f1b2bcf"></a>

### [`009e0c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0c2c.md) → [`009e3d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e3d28.md) FUN_009e3d28

採用 · 移動量 `+0x30fc` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 19件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0061492c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/0061492c.md) [`006cbe88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cb/006cbe88.md) [`006ccf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cc/006ccf8c.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 19件 [`00608f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00608/00608f30.md) [`00616978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00616/00616978.md) [`006cdf6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006cd/006cdf6c.md) [`006cf070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006cf/006cf070.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e0c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0c2c.md#insn-009e0c48)
- 新版 [`009e3d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e3d28.md#insn-009e3d44)

~~~diff
- 009e0c48 ["INT_ADD", "register:40f0:8", ["const:9e0c48:8", "const:4:8"]]
- 009e0c48 ["CALL", null, ["callee:00c58920:8"]]
+ 009e3d44 ["INT_ADD", "register:40f0:8", ["const:9e3d44:8", "const:4:8"]]
+ 009e3d44 ["CALL", null, ["callee:00c58920:8"]]
- 009e0c48 bytes ead00994
+ 009e3d44 bytes f7d20994
~~~


<a id="compare-a854b9e6c8072509858a3fa0fbff4c22"></a>

### [`009e1114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1114.md) → [`009e4210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e4/009e4210.md) FUN_009e4210

採用 · 移動量 `+0x30fc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00ad1c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad1/00ad1c40.md) · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`009e0e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0e80.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00ad4fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad4fa0.md) · 呼出先 3件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`009e3f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e3f7c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e1134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1114.md#insn-009e1134) · [`009e1148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1114.md#insn-009e1148) · [`009e1170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1114.md#insn-009e1170)
- 新版 [`009e4230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e4/009e4210.md#insn-009e4230) · [`009e4244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e4/009e4210.md#insn-009e4244) · [`009e426c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e4/009e4210.md#insn-009e426c)

~~~diff
- 009e1134 ["INT_ADD", "register:40f0:8", ["const:9e1134:8", "const:4:8"]]
- 009e1134 ["CALL", null, ["callee:009e3f7c:8"]]
+ 009e4230 ["INT_ADD", "register:40f0:8", ["const:9e4230:8", "const:4:8"]]
+ 009e4230 ["CALL", null, ["callee:009e3f7c:8"]]
- 009e1134 bytes 53ffff97
+ 009e4230 bytes 53ffff97
- 009e1148 ["INT_ADD", "register:40f0:8", ["const:9e1148:8", "const:4:8"]]
- 009e1148 ["CALL", null, ["callee:005c3dc8:8"]]
+ 009e4244 ["INT_ADD", "register:40f0:8", ["const:9e4244:8", "const:4:8"]]
+ 009e4244 ["CALL", null, ["callee:005c3dc8:8"]]
- 009e1148 bytes 9582ef97
+ 009e4244 bytes e17eef97
- 009e1170 ["INT_ADD", "register:40f0:8", ["const:9e1170:8", "const:4:8"]]
- 009e1170 ["CALL", null, ["callee:00c5cb30:8"]]
+ 009e426c ["INT_ADD", "register:40f0:8", ["const:9e426c:8", "const:4:8"]]
+ 009e426c ["CALL", null, ["callee:00c5cb30:8"]]
- 009e1170 bytes 28e00994
+ 009e426c bytes 31e20994
~~~


<a id="compare-a0947a9605708c2d30aac2b0dd368cf7"></a>

### [`009e1438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1438.md) → [`009e4534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e4/009e4534.md) FUN_009e4534

採用 · 移動量 `+0x30fc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009e2260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e2260.md) · 呼出先 4件 [`00480ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md) [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md) [`009e06d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e06d8.md)
- 新版 呼出元 1件 [`009e535c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e5/009e535c.md) · 呼出先 4件 [`004830d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004830d8.md) [`00483130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483130.md) [`00483188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483188.md) [`009e37d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e37d4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e145c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1438.md#insn-009e145c) · [`009e148c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1438.md#insn-009e148c) · [`009e14a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1438.md#insn-009e14a4)
- 新版 [`009e4558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e4/009e4534.md#insn-009e4558) · [`009e4588`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e4/009e4534.md#insn-009e4588) · [`009e45a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e4/009e4534.md#insn-009e45a0)

~~~diff
- 009e145c ["INT_ADD", "register:40f0:8", ["const:9e145c:8", "const:4:8"]]
- 009e145c ["CALL", null, ["callee:00483130:8"]]
+ 009e4558 ["INT_ADD", "register:40f0:8", ["const:9e4558:8", "const:4:8"]]
+ 009e4558 ["CALL", null, ["callee:00483130:8"]]
- 009e145c bytes a97eea97
+ 009e4558 bytes f67aea97
- 009e148c ["INT_ADD", "register:40f0:8", ["const:9e148c:8", "const:4:8"]]
- 009e148c ["CALL", null, ["callee:00483130:8"]]
+ 009e4588 ["INT_ADD", "register:40f0:8", ["const:9e4588:8", "const:4:8"]]
+ 009e4588 ["CALL", null, ["callee:00483130:8"]]
- 009e148c bytes 9d7eea97
+ 009e4588 bytes ea7aea97
- 009e14a4 ["INT_ADD", "register:40f0:8", ["const:9e14a4:8", "const:4:8"]]
- 009e14a4 ["CALL", null, ["callee:004830d8:8"]]
+ 009e45a0 ["INT_ADD", "register:40f0:8", ["const:9e45a0:8", "const:4:8"]]
+ 009e45a0 ["CALL", null, ["callee:004830d8:8"]]
- 009e14a4 bytes 817eea97
+ 009e45a0 bytes ce7aea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ab74cd7faa69e40db0e67ce14f78d38"></a>

### [`009e16b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e16b8.md) → [`009e47b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e4/009e47b4.md) FUN_009e47b4

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 1件 [`009e16e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e16e4.md)
- 新版 呼出元 1件 [`00b2dba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2dba4.md) · 呼出先 1件 [`009e47e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e4/009e47e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e16c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e16b8.md#insn-009e16c8)
- 新版 [`009e47c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e4/009e47b4.md#insn-009e47c4)

~~~diff
- 009e16c8 ["INT_ADD", "register:40f0:8", ["const:9e16c8:8", "const:4:8"]]
- 009e16c8 ["CALL", null, ["callee:009e47e0:8"]]
+ 009e47c4 ["INT_ADD", "register:40f0:8", ["const:9e47c4:8", "const:4:8"]]
+ 009e47c4 ["CALL", null, ["callee:009e47e0:8"]]
- 009e16c8 bytes 07000094
+ 009e47c4 bytes 07000094
~~~


<a id="compare-17905f084010ad5e4f7ff9ca441a5642"></a>

### [`009e3e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e3e90.md) → [`009e6f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e6/009e6f8c.md) FUN_009e6f8c

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0074468c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00744/0074468c.md) · 呼出先 2件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00b0aa14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0a/00b0aa14.md)
- 新版 呼出元 1件 [`007467a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00746/007467a0.md) · 呼出先 2件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00b0e330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0e/00b0e330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e3e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e3e90.md#insn-009e3e98)
- 新版 [`009e6f94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e6/009e6f8c.md#insn-009e6f94)

~~~diff
- 009e3e98 ["INT_ADD", "register:40f0:8", ["const:9e3e98:8", "const:4:8"]]
- 009e3e98 ["CALL", null, ["callee:00854db4:8"]]
+ 009e6f94 ["INT_ADD", "register:40f0:8", ["const:9e6f94:8", "const:4:8"]]
+ 009e6f94 ["CALL", null, ["callee:00854db4:8"]]
- 009e3e98 bytes efb9f997
+ 009e6f94 bytes 88b7f997
~~~


<a id="compare-f9ea336b17b012ba8074164ac2d463c4"></a>

### [`009e46d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e46d4.md) → [`009e77d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e7/009e77d0.md) FUN_009e77d0

採用 · 移動量 `+0x30fc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e46f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e46d4.md#insn-009e46f0)
- 新版 [`009e77ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e7/009e77d0.md#insn-009e77ec)

~~~diff
- 009e46f0 ["INT_ADD", "register:40f0:8", ["const:9e46f0:8", "const:4:8"]]
- 009e46f0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 009e77ec ["INT_ADD", "register:40f0:8", ["const:9e77ec:8", "const:4:8"]]
+ 009e77ec ["CALL", null, ["callee:00c5cb00:8"]]
- 009e46f0 bytes bcd20994
+ 009e77ec bytes c5d40994
~~~


<a id="compare-32922d7e2160a9d9a4e628d96f9826f5"></a>

### [`009e4d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4d60.md) → [`009e7e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e7/009e7e5c.md) FUN_009e7e5c

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007fa6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa6dc.md) · 呼出先 1件 [`009e42fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e42fc.md)
- 新版 呼出元 2件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`007fcd5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcd5c.md) · 呼出先 1件 [`009e73f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e7/009e73f8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e4d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4d60.md#insn-009e4d68)
- 新版 [`009e7e64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e7/009e7e5c.md#insn-009e7e64)

~~~diff
- 009e4d68 ["INT_ADD", "register:40f0:8", ["const:9e4d68:8", "const:4:8"]]
- 009e4d68 ["CALL", null, ["callee:009e73f8:8"]]
+ 009e7e64 ["INT_ADD", "register:40f0:8", ["const:9e7e64:8", "const:4:8"]]
+ 009e7e64 ["CALL", null, ["callee:009e73f8:8"]]
- 009e4d68 bytes 65fdff97
+ 009e7e64 bytes 65fdff97
~~~


<a id="compare-f42fee0db1c2a1c5c26fadab5c485b59"></a>

### [`009e4fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4fec.md) → [`009e80e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e8/009e80e8.md) FUN_009e80e8

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) · 呼出先 1件 [`009e42fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e42fc.md)
- 新版 呼出元 1件 [`006076a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00607/006076a0.md) · 呼出先 1件 [`009e73f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e7/009e73f8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e5004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4fec.md#insn-009e5004)
- 新版 [`009e8100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e8/009e80e8.md#insn-009e8100)

~~~diff
- 009e5004 ["INT_ADD", "register:40f0:8", ["const:9e5004:8", "const:4:8"]]
- 009e5004 ["CALL", null, ["callee:009e73f8:8"]]
+ 009e8100 ["INT_ADD", "register:40f0:8", ["const:9e8100:8", "const:4:8"]]
+ 009e8100 ["CALL", null, ["callee:009e73f8:8"]]
- 009e5004 bytes befcff97
+ 009e8100 bytes befcff97
~~~


<a id="compare-ffa8204336ff4013156c82e091f18b00"></a>

### [`009e7a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7a50.md) → [`009eab4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ea/009eab4c.md) FUN_009eab4c

採用 · 移動量 `+0x30fc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e7a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7a50.md#insn-009e7a8c) · [`009e7a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7a50.md#insn-009e7a9c) · [`009e7aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7a50.md#insn-009e7aac)
- 新版 [`009eab88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ea/009eab4c.md#insn-009eab88) · [`009eab98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ea/009eab4c.md#insn-009eab98) · [`009eaba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ea/009eab4c.md#insn-009eaba8)

~~~diff
- 009e7a8c ["INT_ADD", "register:40f0:8", ["const:9e7a8c:8", "const:4:8"]]
- 009e7a8c ["CALL", null, ["callee:00c5cb00:8"]]
+ 009eab88 ["INT_ADD", "register:40f0:8", ["const:9eab88:8", "const:4:8"]]
+ 009eab88 ["CALL", null, ["callee:00c5cb00:8"]]
- 009e7a8c bytes d5c50994
+ 009eab88 bytes dec70994
- 009e7a9c ["INT_ADD", "register:40f0:8", ["const:9e7a9c:8", "const:4:8"]]
- 009e7a9c ["CALL", null, ["callee:00c5cb00:8"]]
+ 009eab98 ["INT_ADD", "register:40f0:8", ["const:9eab98:8", "const:4:8"]]
+ 009eab98 ["CALL", null, ["callee:00c5cb00:8"]]
- 009e7a9c bytes d1c50994
+ 009eab98 bytes dac70994
- 009e7aac ["INT_ADD", "register:40f0:8", ["const:9e7aac:8", "const:4:8"]]
- 009e7aac ["CALL", null, ["callee:00c5cb00:8"]]
+ 009eaba8 ["INT_ADD", "register:40f0:8", ["const:9eaba8:8", "const:4:8"]]
+ 009eaba8 ["CALL", null, ["callee:00c5cb00:8"]]
- 009e7aac bytes cdc50994
+ 009eaba8 bytes d6c70994
~~~


<a id="compare-8bdd98554b72ec19436088bdbee610f6"></a>

### [`009e7e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7e8c.md) → [`009eaf88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ea/009eaf88.md) FUN_009eaf88

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009e7bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7bc8.md) [`009e97c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e97c0.md) · 呼出先 3件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`009eacc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ea/009eacc4.md) [`009ec8bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ec/009ec8bc.md) · 呼出先 3件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e7eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7e8c.md#insn-009e7eb0) · [`009e7ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7e8c.md#insn-009e7ec4) · [`009e7f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7e8c.md#insn-009e7f24)
- 新版 [`009eafac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ea/009eaf88.md#insn-009eafac) · [`009eafc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ea/009eaf88.md#insn-009eafc0) · [`009eb020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ea/009eaf88.md#insn-009eb020)

~~~diff
- 009e7eb0 ["INT_ADD", "register:40f0:8", ["const:9e7eb0:8", "const:4:8"]]
- 009e7eb0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 009eafac ["INT_ADD", "register:40f0:8", ["const:9eafac:8", "const:4:8"]]
+ 009eafac ["CALL", null, ["callee:00c5cae0:8"]]
- 009e7eb0 bytes c4c40994
+ 009eafac bytes cdc60994
- 009e7ec4 ["INT_ADD", "register:40f0:8", ["const:9e7ec4:8", "const:4:8"]]
- 009e7ec4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 009eafc0 ["INT_ADD", "register:40f0:8", ["const:9eafc0:8", "const:4:8"]]
+ 009eafc0 ["CALL", null, ["callee:00c5cb00:8"]]
- 009e7ec4 bytes c7c40994
+ 009eafc0 bytes d0c60994
- 009e7f24 ["INT_ADD", "register:40f0:8", ["const:9e7f24:8", "const:4:8"]]
- 009e7f24 ["CALL", null, ["callee:00c5cb00:8"]]
+ 009eb020 ["INT_ADD", "register:40f0:8", ["const:9eb020:8", "const:4:8"]]
+ 009eb020 ["CALL", null, ["callee:00c5cb00:8"]]
- 009e7f24 bytes afc40994
+ 009eb020 bytes b8c60994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d9f087797c439b36a6d3837c252a09bf"></a>

### [`009e9d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d20.md) → [`009ece1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ec/009ece1c.md) FUN_009ece1c

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009e37cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e37cc.md) [`009e9d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d20.md) · 呼出先 2件 [`009e9d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d20.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`009e68c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e6/009e68c8.md) [`009ece1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ec/009ece1c.md) · 呼出先 2件 [`009ece1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ec/009ece1c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e9d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d20.md#insn-009e9d40) · [`009e9d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d20.md#insn-009e9d4c)
- 新版 [`009ece3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ec/009ece1c.md#insn-009ece3c) · [`009ece48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ec/009ece1c.md#insn-009ece48)

~~~diff
- 009e9d40 ["INT_ADD", "register:40f0:8", ["const:9e9d40:8", "const:4:8"]]
- 009e9d40 ["CALL", null, ["local:b0:8"]]
+ 009ece3c ["INT_ADD", "register:40f0:8", ["const:9ece3c:8", "const:4:8"]]
+ 009ece3c ["CALL", null, ["local:b0:8"]]
- 009e9d40 bytes f8ffff97
+ 009ece3c bytes f8ffff97
- 009e9d4c ["INT_ADD", "register:40f0:8", ["const:9e9d4c:8", "const:4:8"]]
- 009e9d4c ["CALL", null, ["local:b0:8"]]
+ 009ece48 ["INT_ADD", "register:40f0:8", ["const:9ece48:8", "const:4:8"]]
+ 009ece48 ["CALL", null, ["local:b0:8"]]
- 009e9d4c bytes f5ffff97
+ 009ece48 bytes f5ffff97
~~~


<a id="compare-0db212159e9d94e2010b8911d6ede00a"></a>

### [`009e9d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d64.md) → [`009ece60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ec/009ece60.md) FUN_009ece60

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009e37cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e37cc.md) [`009e9d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d64.md) · 呼出先 2件 [`009e9d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d64.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`009e68c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e6/009e68c8.md) [`009ece60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ec/009ece60.md) · 呼出先 2件 [`009ece60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ec/009ece60.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e9d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d64.md#insn-009e9d84) · [`009e9d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d64.md#insn-009e9d90)
- 新版 [`009ece80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ec/009ece60.md#insn-009ece80) · [`009ece8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ec/009ece60.md#insn-009ece8c)

~~~diff
- 009e9d84 ["INT_ADD", "register:40f0:8", ["const:9e9d84:8", "const:4:8"]]
- 009e9d84 ["CALL", null, ["local:b0:8"]]
+ 009ece80 ["INT_ADD", "register:40f0:8", ["const:9ece80:8", "const:4:8"]]
+ 009ece80 ["CALL", null, ["local:b0:8"]]
- 009e9d84 bytes f8ffff97
+ 009ece80 bytes f8ffff97
- 009e9d90 ["INT_ADD", "register:40f0:8", ["const:9e9d90:8", "const:4:8"]]
- 009e9d90 ["CALL", null, ["local:b0:8"]]
+ 009ece8c ["INT_ADD", "register:40f0:8", ["const:9ece8c:8", "const:4:8"]]
+ 009ece8c ["CALL", null, ["local:b0:8"]]
- 009e9d90 bytes f5ffff97
+ 009ece8c bytes f5ffff97
~~~


<a id="compare-cccd6bd4e0fe8a2080ddfef6c084add2"></a>

### [`009ea740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ea/009ea740.md) → [`009ed83c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ed/009ed83c.md) FUN_009ed83c

採用 · 移動量 `+0x30fc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009ec2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ec/009ec2ec.md) · 呼出先 2件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 1件 [`009ef3e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ef/009ef3e8.md) · 呼出先 2件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ea764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ea/009ea740.md#insn-009ea764) · [`009ea7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ea/009ea740.md#insn-009ea7a8) · [`009ea7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ea/009ea740.md#insn-009ea7c4)
- 新版 [`009ed860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ed/009ed83c.md#insn-009ed860) · [`009ed8a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ed/009ed83c.md#insn-009ed8a4) · [`009ed8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ed/009ed83c.md#insn-009ed8c0)

~~~diff
- 009ea764 ["INT_ADD", "register:40f0:8", ["const:9ea764:8", "const:4:8"]]
- 009ea764 ["CALL", null, ["callee:0044362c:8"]]
+ 009ed860 ["INT_ADD", "register:40f0:8", ["const:9ed860:8", "const:4:8"]]
+ 009ed860 ["CALL", null, ["callee:0044362c:8"]]
- 009ea764 bytes 265be997
+ 009ed860 bytes 7357e997
- 009ea7a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 009ea7a8 ["INT_ADD", "register:40f0:8", ["const:9ea7a8:8", "const:4:8"]]
- 009ea7a8 ["CALLIND", null, ["register:0:8"]]
+ 009ed8a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009ed8a4 ["INT_ADD", "register:40f0:8", ["const:9ed8a4:8", "const:4:8"]]
+ 009ed8a4 ["CALLIND", null, ["register:0:8"]]
- 009ea7a8 bytes 00013fd6
+ 009ed8a4 bytes 00013fd6
- 009ea7c4 ["INT_ADD", "register:40f0:8", ["const:9ea7c4:8", "const:4:8"]]
- 009ea7c4 ["CALL", null, ["callee:0045c314:8"]]
+ 009ed8c0 ["INT_ADD", "register:40f0:8", ["const:9ed8c0:8", "const:4:8"]]
+ 009ed8c0 ["CALL", null, ["callee:0045c314:8"]]
- 009ea7c4 bytes 48bee997
+ 009ed8c0 bytes 95bae997
~~~


<a id="compare-dab5372694b44879407f80503a309531"></a>

### [`009ed568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed568.md) → [`009f0664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f0/009f0664.md) FUN_009f0664

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009ec2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ec/009ec2ec.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`009ef3e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ef/009ef3e8.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ed584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed568.md#insn-009ed584) · [`009ed5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed568.md#insn-009ed5a4)
- 新版 [`009f0680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f0/009f0664.md#insn-009f0680) · [`009f06a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f0/009f0664.md#insn-009f06a0)

~~~diff
- 009ed584 ["INT_ADD", "register:40f0:8", ["const:9ed584:8", "const:4:8"]]
- 009ed584 ["CALL", null, ["callee:00c58950:8"]]
+ 009f0680 ["INT_ADD", "register:40f0:8", ["const:9f0680:8", "const:4:8"]]
+ 009f0680 ["CALL", null, ["callee:00c58950:8"]]
- 009ed584 bytes a79e0994
+ 009f0680 bytes b4a00994
- 009ed5a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 009ed5a4 ["INT_ADD", "register:40f0:8", ["const:9ed5a4:8", "const:4:8"]]
- 009ed5a4 ["CALLIND", null, ["register:0:8"]]
+ 009f06a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009f06a0 ["INT_ADD", "register:40f0:8", ["const:9f06a0:8", "const:4:8"]]
+ 009f06a0 ["CALLIND", null, ["register:0:8"]]
- 009ed5a4 bytes 00013fd6
+ 009f06a0 bytes 00013fd6
~~~


<a id="compare-ff47532b9bd6e7d69e2687ef5cc0fe5d"></a>

### [`009ee430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ee/009ee430.md) → [`009f152c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f1/009f152c.md) FUN_009f152c

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ee44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ee/009ee430.md#insn-009ee44c) · [`009ee46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ee/009ee430.md#insn-009ee46c)
- 新版 [`009f1548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f1/009f152c.md#insn-009f1548) · [`009f1568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f1/009f152c.md#insn-009f1568)

~~~diff
- 009ee44c ["INT_ADD", "register:40f0:8", ["const:9ee44c:8", "const:4:8"]]
- 009ee44c ["CALL", null, ["callee:00c58950:8"]]
+ 009f1548 ["INT_ADD", "register:40f0:8", ["const:9f1548:8", "const:4:8"]]
+ 009f1548 ["CALL", null, ["callee:00c58950:8"]]
- 009ee44c bytes f59a0994
+ 009f1548 bytes 029d0994
- 009ee46c ["COPY", "register:0:8", ["register:4040:8"]]
- 009ee46c ["INT_ADD", "register:40f0:8", ["const:9ee46c:8", "const:4:8"]]
- 009ee46c ["CALLIND", null, ["register:0:8"]]
+ 009f1568 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009f1568 ["INT_ADD", "register:40f0:8", ["const:9f1568:8", "const:4:8"]]
+ 009f1568 ["CALLIND", null, ["register:0:8"]]
- 009ee46c bytes 00013fd6
+ 009f1568 bytes 00013fd6
~~~


<a id="compare-a5558712e691c436f1578c01513cd782"></a>

### [`009f23b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f23b0.md) → [`009f54ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f5/009f54ac.md) FUN_009f54ac

採用 · 移動量 `+0x30fc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009f209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f209c.md) · 呼出先 4件 [`009f3e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3e84.md) [`009f4acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4acc.md) [`009f5648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5648.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`009f5198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f5/009f5198.md) · 呼出先 4件 [`009f6f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6f80.md) [`009f7bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f7/009f7bc8.md) [`009f8744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8744.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f242c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f23b0.md#insn-009f242c) · [`009f249c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f23b0.md#insn-009f249c) · [`009f2504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f23b0.md#insn-009f2504)
- 新版 [`009f5528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f5/009f54ac.md#insn-009f5528) · [`009f5598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f5/009f54ac.md#insn-009f5598) · [`009f5600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f5/009f54ac.md#insn-009f5600)

~~~diff
- 009f242c ["INT_ADD", "register:40f0:8", ["const:9f242c:8", "const:4:8"]]
- 009f242c ["CALL", null, ["callee:009f8744:8"]]
+ 009f5528 ["INT_ADD", "register:40f0:8", ["const:9f5528:8", "const:4:8"]]
+ 009f5528 ["CALL", null, ["callee:009f8744:8"]]
- 009f242c bytes 870c0094
+ 009f5528 bytes 870c0094
- 009f249c ["INT_ADD", "register:40f0:8", ["const:9f249c:8", "const:4:8"]]
- 009f249c ["CALL", null, ["callee:009f6f80:8"]]
+ 009f5598 ["INT_ADD", "register:40f0:8", ["const:9f5598:8", "const:4:8"]]
+ 009f5598 ["CALL", null, ["callee:009f6f80:8"]]
- 009f249c bytes 7a060094
+ 009f5598 bytes 7a060094
- 009f2504 ["INT_ADD", "register:40f0:8", ["const:9f2504:8", "const:4:8"]]
- 009f2504 ["CALL", null, ["callee:009f6f80:8"]]
+ 009f5600 ["INT_ADD", "register:40f0:8", ["const:9f5600:8", "const:4:8"]]
+ 009f5600 ["CALL", null, ["callee:009f6f80:8"]]
- 009f2504 bytes 60060094
+ 009f5600 bytes 60060094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-12efb38b31be61a133be4dcff87d362f"></a>

### [`009f2a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2a68.md) → [`009f5b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f5/009f5b64.md) FUN_009f5b64

採用 · 移動量 `+0x30fc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009f5e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e58.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`009f8f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8f54.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f2b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2a68.md#insn-009f2b0c) · [`009f2b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2a68.md#insn-009f2b34) · [`009f2b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2a68.md#insn-009f2b48)
- 新版 [`009f5c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f5/009f5b64.md#insn-009f5c08) · [`009f5c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f5/009f5b64.md#insn-009f5c30) · [`009f5c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f5/009f5b64.md#insn-009f5c44)

~~~diff
- 009f2b0c ["INT_ADD", "register:40f0:8", ["const:9f2b0c:8", "const:4:8"]]
- 009f2b0c ["CALL", null, ["callee:00c5cae0:8"]]
+ 009f5c08 ["INT_ADD", "register:40f0:8", ["const:9f5c08:8", "const:4:8"]]
+ 009f5c08 ["CALL", null, ["callee:00c5cae0:8"]]
- 009f2b0c bytes ad990994
+ 009f5c08 bytes b69b0994
- 009f2b34 ["INT_ADD", "register:40f0:8", ["const:9f2b34:8", "const:4:8"]]
- 009f2b34 ["CALL", null, ["callee:00c5cc50:8"]]
+ 009f5c30 ["INT_ADD", "register:40f0:8", ["const:9f5c30:8", "const:4:8"]]
+ 009f5c30 ["CALL", null, ["callee:00c5cc50:8"]]
- 009f2b34 bytes ff990994
+ 009f5c30 bytes 089c0994
- 009f2b48 ["INT_ADD", "register:40f0:8", ["const:9f2b48:8", "const:4:8"]]
- 009f2b48 ["CALL", null, ["callee:00c5cb00:8"]]
+ 009f5c44 ["INT_ADD", "register:40f0:8", ["const:9f5c44:8", "const:4:8"]]
+ 009f5c44 ["CALL", null, ["callee:00c5cb00:8"]]
- 009f2b48 bytes a6990994
+ 009f5c44 bytes af9b0994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9997daa8d67bfeeeaf665525adc9617d"></a>

### [`009f3b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3b5c.md) → [`009f6c58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6c58.md) FUN_009f6c58

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009ef4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ef/009ef4a0.md) [`009f3b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3b5c.md) [`009f3bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bac.md) · 呼出先 2件 [`009f3b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3b5c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`009f259c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f2/009f259c.md) [`009f6c58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6c58.md) [`009f6ca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6ca8.md) · 呼出先 2件 [`009f6c58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6c58.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f3b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3b5c.md#insn-009f3b78) · [`009f3b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3b5c.md#insn-009f3b84) · [`009f3b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3b5c.md#insn-009f3b94)
- 新版 [`009f6c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6c58.md#insn-009f6c74) · [`009f6c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6c58.md#insn-009f6c80) · [`009f6c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6c58.md#insn-009f6c90)

~~~diff
- 009f3b78 ["INT_ADD", "register:40f0:8", ["const:9f3b78:8", "const:4:8"]]
- 009f3b78 ["CALL", null, ["local:b0:8"]]
+ 009f6c74 ["INT_ADD", "register:40f0:8", ["const:9f6c74:8", "const:4:8"]]
+ 009f6c74 ["CALL", null, ["local:b0:8"]]
- 009f3b78 bytes f9ffff97
+ 009f6c74 bytes f9ffff97
- 009f3b84 ["INT_ADD", "register:40f0:8", ["const:9f3b84:8", "const:4:8"]]
- 009f3b84 ["CALL", null, ["local:b0:8"]]
+ 009f6c80 ["INT_ADD", "register:40f0:8", ["const:9f6c80:8", "const:4:8"]]
+ 009f6c80 ["CALL", null, ["local:b0:8"]]
- 009f3b84 bytes f6ffff97
+ 009f6c80 bytes f6ffff97
- 009f3b94 ["INT_ADD", "register:40f0:8", ["const:9f3b94:8", "const:4:8"]]
- 009f3b94 ["CALL", null, ["callee:00c5cb00:8"]]
+ 009f6c90 ["INT_ADD", "register:40f0:8", ["const:9f6c90:8", "const:4:8"]]
+ 009f6c90 ["CALL", null, ["callee:00c5cb00:8"]]
- 009f3b94 bytes 93950994
+ 009f6c90 bytes 9c970994
~~~


<a id="compare-fafca504c7684e261fe9eac851d4aa36"></a>

### [`009f3bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bac.md) → [`009f6ca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6ca8.md) FUN_009f6ca8

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009ef69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ef/009ef69c.md) [`009f3bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bac.md) [`009f3bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bfc.md) · 呼出先 3件 [`009f3b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3b5c.md) [`009f3bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bac.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`009f2798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f2/009f2798.md) [`009f6ca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6ca8.md) [`009f6cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6cf8.md) · 呼出先 3件 [`009f6c58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6c58.md) [`009f6ca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6ca8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f3bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bac.md#insn-009f3bcc) · [`009f3bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bac.md#insn-009f3bd8) · [`009f3be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bac.md#insn-009f3be4)
- 新版 [`009f6cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6ca8.md#insn-009f6cc8) · [`009f6cd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6ca8.md#insn-009f6cd4) · [`009f6ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6ca8.md#insn-009f6ce0)

~~~diff
- 009f3bcc ["INT_ADD", "register:40f0:8", ["const:9f3bcc:8", "const:4:8"]]
- 009f3bcc ["CALL", null, ["local:b0:8"]]
+ 009f6cc8 ["INT_ADD", "register:40f0:8", ["const:9f6cc8:8", "const:4:8"]]
+ 009f6cc8 ["CALL", null, ["local:b0:8"]]
- 009f3bcc bytes f8ffff97
+ 009f6cc8 bytes f8ffff97
- 009f3bd8 ["INT_ADD", "register:40f0:8", ["const:9f3bd8:8", "const:4:8"]]
- 009f3bd8 ["CALL", null, ["local:b0:8"]]
+ 009f6cd4 ["INT_ADD", "register:40f0:8", ["const:9f6cd4:8", "const:4:8"]]
+ 009f6cd4 ["CALL", null, ["local:b0:8"]]
- 009f3bd8 bytes f5ffff97
+ 009f6cd4 bytes f5ffff97
- 009f3be4 ["INT_ADD", "register:40f0:8", ["const:9f3be4:8", "const:4:8"]]
- 009f3be4 ["CALL", null, ["callee:009f6c58:8"]]
+ 009f6ce0 ["INT_ADD", "register:40f0:8", ["const:9f6ce0:8", "const:4:8"]]
+ 009f6ce0 ["CALL", null, ["callee:009f6c58:8"]]
- 009f3be4 bytes deffff97
+ 009f6ce0 bytes deffff97
~~~


<a id="compare-60b315b6d2134e8b5822de8b3cf73cd0"></a>

### [`009f3bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bfc.md) → [`009f6cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6cf8.md) FUN_009f6cf8

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009f3bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bfc.md) [`009f5eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eb8.md) · 呼出先 3件 [`009f3bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bac.md) [`009f3bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bfc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`009f6cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6cf8.md) [`009f8fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8fb4.md) · 呼出先 3件 [`009f6ca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6ca8.md) [`009f6cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6cf8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f3c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bfc.md#insn-009f3c1c) · [`009f3c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bfc.md#insn-009f3c28) · [`009f3c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bfc.md#insn-009f3c34)
- 新版 [`009f6d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6cf8.md#insn-009f6d18) · [`009f6d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6cf8.md#insn-009f6d24) · [`009f6d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6cf8.md#insn-009f6d30)

~~~diff
- 009f3c1c ["INT_ADD", "register:40f0:8", ["const:9f3c1c:8", "const:4:8"]]
- 009f3c1c ["CALL", null, ["local:b0:8"]]
+ 009f6d18 ["INT_ADD", "register:40f0:8", ["const:9f6d18:8", "const:4:8"]]
+ 009f6d18 ["CALL", null, ["local:b0:8"]]
- 009f3c1c bytes f8ffff97
+ 009f6d18 bytes f8ffff97
- 009f3c28 ["INT_ADD", "register:40f0:8", ["const:9f3c28:8", "const:4:8"]]
- 009f3c28 ["CALL", null, ["local:b0:8"]]
+ 009f6d24 ["INT_ADD", "register:40f0:8", ["const:9f6d24:8", "const:4:8"]]
+ 009f6d24 ["CALL", null, ["local:b0:8"]]
- 009f3c28 bytes f5ffff97
+ 009f6d24 bytes f5ffff97
- 009f3c34 ["INT_ADD", "register:40f0:8", ["const:9f3c34:8", "const:4:8"]]
- 009f3c34 ["CALL", null, ["callee:009f6ca8:8"]]
+ 009f6d30 ["INT_ADD", "register:40f0:8", ["const:9f6d30:8", "const:4:8"]]
+ 009f6d30 ["CALL", null, ["callee:009f6ca8:8"]]
- 009f3c34 bytes deffff97
+ 009f6d30 bytes deffff97
~~~


<a id="compare-55ad332457e794c8c0a1897db98e1dae"></a>

### [`009f3c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c4c.md) → [`009f6d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6d48.md) FUN_009f6d48

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009f3c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c4c.md) [`009f5eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eb8.md) · 呼出先 2件 [`009f3c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c4c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`009f6d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6d48.md) [`009f8fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8fb4.md) · 呼出先 2件 [`009f6d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6d48.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f3c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c4c.md#insn-009f3c68) · [`009f3c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c4c.md#insn-009f3c74) · [`009f3c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c4c.md#insn-009f3c84)
- 新版 [`009f6d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6d48.md#insn-009f6d64) · [`009f6d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6d48.md#insn-009f6d70) · [`009f6d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6d48.md#insn-009f6d80)

~~~diff
- 009f3c68 ["INT_ADD", "register:40f0:8", ["const:9f3c68:8", "const:4:8"]]
- 009f3c68 ["CALL", null, ["local:b0:8"]]
+ 009f6d64 ["INT_ADD", "register:40f0:8", ["const:9f6d64:8", "const:4:8"]]
+ 009f6d64 ["CALL", null, ["local:b0:8"]]
- 009f3c68 bytes f9ffff97
+ 009f6d64 bytes f9ffff97
- 009f3c74 ["INT_ADD", "register:40f0:8", ["const:9f3c74:8", "const:4:8"]]
- 009f3c74 ["CALL", null, ["local:b0:8"]]
+ 009f6d70 ["INT_ADD", "register:40f0:8", ["const:9f6d70:8", "const:4:8"]]
+ 009f6d70 ["CALL", null, ["local:b0:8"]]
- 009f3c74 bytes f6ffff97
+ 009f6d70 bytes f6ffff97
- 009f3c84 ["INT_ADD", "register:40f0:8", ["const:9f3c84:8", "const:4:8"]]
- 009f3c84 ["CALL", null, ["callee:00c5cb00:8"]]
+ 009f6d80 ["INT_ADD", "register:40f0:8", ["const:9f6d80:8", "const:4:8"]]
+ 009f6d80 ["CALL", null, ["callee:00c5cb00:8"]]
- 009f3c84 bytes 57950994
+ 009f6d80 bytes 60970994
~~~


<a id="compare-fdc0fec1d76a66d893c67472481b9f78"></a>

### [`009f3c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c9c.md) → [`009f6d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6d98.md) FUN_009f6d98

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009f3c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c9c.md) [`009f5eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eb8.md) · 呼出先 2件 [`009f3c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`009f6d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6d98.md) [`009f8fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8fb4.md) · 呼出先 2件 [`009f6d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6d98.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f3cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c9c.md#insn-009f3cbc) · [`009f3cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c9c.md#insn-009f3cc8)
- 新版 [`009f6db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6d98.md#insn-009f6db8) · [`009f6dc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6d98.md#insn-009f6dc4)

~~~diff
- 009f3cbc ["INT_ADD", "register:40f0:8", ["const:9f3cbc:8", "const:4:8"]]
- 009f3cbc ["CALL", null, ["local:b0:8"]]
+ 009f6db8 ["INT_ADD", "register:40f0:8", ["const:9f6db8:8", "const:4:8"]]
+ 009f6db8 ["CALL", null, ["local:b0:8"]]
- 009f3cbc bytes f8ffff97
+ 009f6db8 bytes f8ffff97
- 009f3cc8 ["INT_ADD", "register:40f0:8", ["const:9f3cc8:8", "const:4:8"]]
- 009f3cc8 ["CALL", null, ["local:b0:8"]]
+ 009f6dc4 ["INT_ADD", "register:40f0:8", ["const:9f6dc4:8", "const:4:8"]]
+ 009f6dc4 ["CALL", null, ["local:b0:8"]]
- 009f3cc8 bytes f5ffff97
+ 009f6dc4 bytes f5ffff97
~~~


<a id="compare-b16aa5ec935b5e54d0a2eb9040c412a0"></a>

### [`009f3ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3ce0.md) → [`009f6ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6ddc.md) FUN_009f6ddc

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009f3ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3ce0.md) [`009f5eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eb8.md) · 呼出先 2件 [`009f3ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3ce0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`009f6ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6ddc.md) [`009f8fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8fb4.md) · 呼出先 2件 [`009f6ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6ddc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f3cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3ce0.md#insn-009f3cfc) · [`009f3d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3ce0.md#insn-009f3d08) · [`009f3d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3ce0.md#insn-009f3d18)
- 新版 [`009f6df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6ddc.md#insn-009f6df8) · [`009f6e04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6ddc.md#insn-009f6e04) · [`009f6e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6ddc.md#insn-009f6e14)

~~~diff
- 009f3cfc ["INT_ADD", "register:40f0:8", ["const:9f3cfc:8", "const:4:8"]]
- 009f3cfc ["CALL", null, ["local:b0:8"]]
+ 009f6df8 ["INT_ADD", "register:40f0:8", ["const:9f6df8:8", "const:4:8"]]
+ 009f6df8 ["CALL", null, ["local:b0:8"]]
- 009f3cfc bytes f9ffff97
+ 009f6df8 bytes f9ffff97
- 009f3d08 ["INT_ADD", "register:40f0:8", ["const:9f3d08:8", "const:4:8"]]
- 009f3d08 ["CALL", null, ["local:b0:8"]]
+ 009f6e04 ["INT_ADD", "register:40f0:8", ["const:9f6e04:8", "const:4:8"]]
+ 009f6e04 ["CALL", null, ["local:b0:8"]]
- 009f3d08 bytes f6ffff97
+ 009f6e04 bytes f6ffff97
- 009f3d18 ["INT_ADD", "register:40f0:8", ["const:9f3d18:8", "const:4:8"]]
- 009f3d18 ["CALL", null, ["callee:00c5cb00:8"]]
+ 009f6e14 ["INT_ADD", "register:40f0:8", ["const:9f6e14:8", "const:4:8"]]
+ 009f6e14 ["CALL", null, ["callee:00c5cb00:8"]]
- 009f3d18 bytes 32950994
+ 009f6e14 bytes 3b970994
~~~



# v16.0.4 → v16.1.0 · 要調査の変更候補 (11)

[一覧の目次](README.md)

<a id="compare-cd1a20ff1fa2e827e60f3b43eb2a87cf"></a>

### [`00545a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545a54.md) → [`00547c84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547c84.md) FUN_00547c84

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004e79ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e79ac.md) [`00545a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545a54.md) · 呼出先 2件 [`00545a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545a54.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`004e9bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9bdc.md) [`00547c84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547c84.md) · 呼出先 2件 [`00547c84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547c84.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00545a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545a54.md#insn-00545a74) · [`00545a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545a54.md#insn-00545a80) · [`00545abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545a54.md#insn-00545abc)
- 新版 [`00547ca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547c84.md#insn-00547ca4) · [`00547cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547c84.md#insn-00547cb0) · [`00547cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547c84.md#insn-00547cec)

~~~diff
- 00545a74 ["INT_ADD", "register:40f0:8", ["const:545a74:8", "const:4:8"]]
- 00545a74 ["CALL", null, ["local:b0:8"]]
+ 00547ca4 ["INT_ADD", "register:40f0:8", ["const:547ca4:8", "const:4:8"]]
+ 00547ca4 ["CALL", null, ["local:b0:8"]]
- 00545a74 bytes f8ffff97
+ 00547ca4 bytes f8ffff97
- 00545a80 ["INT_ADD", "register:40f0:8", ["const:545a80:8", "const:4:8"]]
- 00545a80 ["CALL", null, ["local:b0:8"]]
+ 00547cb0 ["INT_ADD", "register:40f0:8", ["const:547cb0:8", "const:4:8"]]
+ 00547cb0 ["CALL", null, ["local:b0:8"]]
- 00545a80 bytes f5ffff97
+ 00547cb0 bytes f5ffff97
- 00545abc ["INT_ADD", "register:40f0:8", ["const:545abc:8", "const:4:8"]]
- 00545abc ["CALL", null, ["callee:00c5cb00:8"]]
+ 00547cec ["INT_ADD", "register:40f0:8", ["const:547cec:8", "const:4:8"]]
+ 00547cec ["CALL", null, ["callee:00c5cb00:8"]]
- 00545abc bytes c94d1c94
+ 00547cec bytes 85531c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-112709070a0aa2679d2779783400b94b"></a>

### [`00545c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545c1c.md) → [`00547e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547e4c.md) FUN_00547e4c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004ee004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee004.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`004f0234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0234.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00545c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545c1c.md#insn-00545c3c)
- 新版 [`00547e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547e4c.md#insn-00547e6c)

~~~diff
- 00545c3c ["INT_ADD", "register:40f0:8", ["const:545c3c:8", "const:4:8"]]
- 00545c3c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00547e6c ["INT_ADD", "register:40f0:8", ["const:547e6c:8", "const:4:8"]]
+ 00547e6c ["CALL", null, ["callee:00c5cb00:8"]]
- 00545c3c bytes 694d1c94
+ 00547e6c bytes 25531c94
~~~


<a id="compare-a870c9c758ded9994d56a1046a9c5f76"></a>

### [`00545f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545f24.md) → [`00548154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548154.md) FUN_00548154

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004ee8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee8a4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`004f0ad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0ad4.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00545f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545f24.md#insn-00545f44)
- 新版 [`00548174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548154.md#insn-00548174)

~~~diff
- 00545f44 ["INT_ADD", "register:40f0:8", ["const:545f44:8", "const:4:8"]]
- 00545f44 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00548174 ["INT_ADD", "register:40f0:8", ["const:548174:8", "const:4:8"]]
+ 00548174 ["CALL", null, ["callee:00c5cb00:8"]]
- 00545f44 bytes a74c1c94
+ 00548174 bytes 63521c94
~~~


<a id="compare-f375b2aa5cb5dce389275b6686a2b4d5"></a>

### [`00545fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545fac.md) → [`005481dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005481dc.md) FUN_005481dc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004fc26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc26c.md) [`00545fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545fac.md) · 呼出先 13件 [`00545fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545fac.md) [`005464b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/005464b8.md) [`00546674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546674.md) [`00546804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546804.md) [`00546a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546a84.md)
- 新版 呼出元 2件 [`004fe49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe49c.md) [`005481dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005481dc.md) · 呼出先 13件 [`005481dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005481dc.md) [`005486e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005486e8.md) [`005488a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005488a4.md) [`00548a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548a34.md) [`00548cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548cb4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00546088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545fac.md#insn-00546088) · [`005460b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545fac.md#insn-005460b0) · [`005460c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545fac.md#insn-005460c4)
- 新版 [`005482b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005481dc.md#insn-005482b8) · [`005482e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005481dc.md#insn-005482e0) · [`005482f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005481dc.md#insn-005482f4)

~~~diff
- 00546088 ["INT_ADD", "register:40f0:8", ["const:546088:8", "const:4:8"]]
- 00546088 ["CALL", null, ["callee:00548a34:8"]]
+ 005482b8 ["INT_ADD", "register:40f0:8", ["const:5482b8:8", "const:4:8"]]
+ 005482b8 ["CALL", null, ["callee:00548a34:8"]]
- 00546088 bytes df010094
+ 005482b8 bytes df010094
- 005460b0 ["INT_ADD", "register:40f0:8", ["const:5460b0:8", "const:4:8"]]
- 005460b0 ["CALL", null, ["callee:00548a34:8"]]
+ 005482e0 ["INT_ADD", "register:40f0:8", ["const:5482e0:8", "const:4:8"]]
+ 005482e0 ["CALL", null, ["callee:00548a34:8"]]
- 005460b0 bytes d5010094
+ 005482e0 bytes d5010094
- 005460c4 ["INT_ADD", "register:40f0:8", ["const:5460c4:8", "const:4:8"]]
- 005460c4 ["CALL", null, ["callee:00548a34:8"]]
+ 005482f4 ["INT_ADD", "register:40f0:8", ["const:5482f4:8", "const:4:8"]]
+ 005482f4 ["CALL", null, ["callee:00548a34:8"]]
- 005460c4 bytes d0010094
+ 005482f4 bytes d0010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-154c648285488bc5298ee2fd1e8ab6c0"></a>

### [`005464b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/005464b8.md) → [`005486e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005486e8.md) FUN_005486e8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00545fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545fac.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`005481dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005481dc.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054657c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/005464b8.md#insn-0054657c) · [`00546614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/005464b8.md#insn-00546614) · [`00546670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/005464b8.md#insn-00546670)
- 新版 [`005487ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005486e8.md#insn-005487ac) · [`00548844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005486e8.md#insn-00548844) · [`005488a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005486e8.md#insn-005488a0)

~~~diff
- 0054657c ["INT_ADD", "register:40f0:8", ["const:54657c:8", "const:4:8"]]
- 0054657c ["CALL", null, ["callee:00c5cca0:8"]]
+ 005487ac ["INT_ADD", "register:40f0:8", ["const:5487ac:8", "const:4:8"]]
+ 005487ac ["CALL", null, ["callee:00c5cca0:8"]]
- 0054657c bytes 814b1c94
+ 005487ac bytes 3d511c94
- 00546614 ["INT_ADD", "register:40f0:8", ["const:546614:8", "const:4:8"]]
- 00546614 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00548844 ["INT_ADD", "register:40f0:8", ["const:548844:8", "const:4:8"]]
+ 00548844 ["CALL", null, ["callee:00c5cca0:8"]]
- 00546614 bytes 5b4b1c94
+ 00548844 bytes 17511c94
- 00546670 ["INT_ADD", "register:40f0:8", ["const:546670:8", "const:4:8"]]
- 00546670 ["CALL", null, ["callee:00c5cb30:8"]]
+ 005488a0 ["INT_ADD", "register:40f0:8", ["const:5488a0:8", "const:4:8"]]
+ 005488a0 ["CALL", null, ["callee:00c5cb30:8"]]
- 00546670 bytes e84a1c94
+ 005488a0 bytes a4501c94
~~~


<a id="compare-14a2082b2ebfd0ec10e11372d5a68036"></a>

### [`00546674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546674.md) → [`005488a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005488a4.md) FUN_005488a4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00545fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545fac.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`005481dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005481dc.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00546714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546674.md#insn-00546714) · [`005467a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546674.md#insn-005467a4) · [`00546800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546674.md#insn-00546800)
- 新版 [`00548944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005488a4.md#insn-00548944) · [`005489d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005488a4.md#insn-005489d4) · [`00548a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005488a4.md#insn-00548a30)

~~~diff
- 00546714 ["INT_ADD", "register:40f0:8", ["const:546714:8", "const:4:8"]]
- 00546714 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00548944 ["INT_ADD", "register:40f0:8", ["const:548944:8", "const:4:8"]]
+ 00548944 ["CALL", null, ["callee:00c5cca0:8"]]
- 00546714 bytes 1b4b1c94
+ 00548944 bytes d7501c94
- 005467a4 ["INT_ADD", "register:40f0:8", ["const:5467a4:8", "const:4:8"]]
- 005467a4 ["CALL", null, ["callee:00c5cca0:8"]]
+ 005489d4 ["INT_ADD", "register:40f0:8", ["const:5489d4:8", "const:4:8"]]
+ 005489d4 ["CALL", null, ["callee:00c5cca0:8"]]
- 005467a4 bytes f74a1c94
+ 005489d4 bytes b3501c94
- 00546800 ["INT_ADD", "register:40f0:8", ["const:546800:8", "const:4:8"]]
- 00546800 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00548a30 ["INT_ADD", "register:40f0:8", ["const:548a30:8", "const:4:8"]]
+ 00548a30 ["CALL", null, ["callee:00c5cb30:8"]]
- 00546800 bytes 844a1c94
+ 00548a30 bytes 40501c94
~~~


<a id="compare-636dcefd0706181101e3c9f1fceb5a91"></a>

### [`00546804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546804.md) → [`00548a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548a34.md) FUN_00548a34

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00545fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545fac.md) [`0054703c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/0054703c.md) [`00547334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547334.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 3件 [`005481dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005481dc.md) [`0054926c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/0054926c.md) [`00549564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549564.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054687c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546804.md#insn-0054687c) · [`005468b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546804.md#insn-005468b8) · [`00546958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546804.md#insn-00546958)
- 新版 [`00548aac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548a34.md#insn-00548aac) · [`00548ae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548a34.md#insn-00548ae8) · [`00548b88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548a34.md#insn-00548b88)

~~~diff
- 0054687c ["INT_ADD", "register:40f0:8", ["const:54687c:8", "const:4:8"]]
- 0054687c ["CALL", null, ["callee:00c5cca0:8"]]
+ 00548aac ["INT_ADD", "register:40f0:8", ["const:548aac:8", "const:4:8"]]
+ 00548aac ["CALL", null, ["callee:00c5cca0:8"]]
- 0054687c bytes c14a1c94
+ 00548aac bytes 7d501c94
- 005468b8 ["INT_ADD", "register:40f0:8", ["const:5468b8:8", "const:4:8"]]
- 005468b8 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00548ae8 ["INT_ADD", "register:40f0:8", ["const:548ae8:8", "const:4:8"]]
+ 00548ae8 ["CALL", null, ["callee:00c5cca0:8"]]
- 005468b8 bytes b24a1c94
+ 00548ae8 bytes 6e501c94
- 00546958 ["INT_ADD", "register:40f0:8", ["const:546958:8", "const:4:8"]]
- 00546958 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00548b88 ["INT_ADD", "register:40f0:8", ["const:548b88:8", "const:4:8"]]
+ 00548b88 ["CALL", null, ["callee:00c5cca0:8"]]
- 00546958 bytes 8a4a1c94
+ 00548b88 bytes 46501c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-93be50e7b2300907bc20d67f63e91388"></a>

### [`00546a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546a84.md) → [`00548cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548cb4.md) FUN_00548cb4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00545fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545fac.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`005481dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005481dc.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00546b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546a84.md#insn-00546b10) · [`00546b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546a84.md#insn-00546b54) · [`00546ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546a84.md#insn-00546ba8)
- 新版 [`00548d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548cb4.md#insn-00548d40) · [`00548d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548cb4.md#insn-00548d84) · [`00548dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548cb4.md#insn-00548dd8)

~~~diff
- 00546b10 ["INT_ADD", "register:40f0:8", ["const:546b10:8", "const:4:8"]]
- 00546b10 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00548d40 ["INT_ADD", "register:40f0:8", ["const:548d40:8", "const:4:8"]]
+ 00548d40 ["CALL", null, ["callee:00c5cca0:8"]]
- 00546b10 bytes 1c4a1c94
+ 00548d40 bytes d84f1c94
- 00546b54 ["INT_ADD", "register:40f0:8", ["const:546b54:8", "const:4:8"]]
- 00546b54 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00548d84 ["INT_ADD", "register:40f0:8", ["const:548d84:8", "const:4:8"]]
+ 00548d84 ["CALL", null, ["callee:00c5cca0:8"]]
- 00546b54 bytes 0b4a1c94
+ 00548d84 bytes c74f1c94
- 00546ba8 ["INT_ADD", "register:40f0:8", ["const:546ba8:8", "const:4:8"]]
- 00546ba8 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00548dd8 ["INT_ADD", "register:40f0:8", ["const:548dd8:8", "const:4:8"]]
+ 00548dd8 ["CALL", null, ["callee:00c5cca0:8"]]
- 00546ba8 bytes f6491c94
+ 00548dd8 bytes b24f1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d857986711c34969959983d6f455a56a"></a>

### [`00546d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546d78.md) → [`00548fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548fa8.md) FUN_00548fa8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00545fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545fac.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`005481dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005481dc.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00546e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546d78.md#insn-00546e14) · [`00546e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546d78.md#insn-00546e64) · [`00546eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546d78.md#insn-00546eac)
- 新版 [`00549044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548fa8.md#insn-00549044) · [`00549094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548fa8.md#insn-00549094) · [`005490dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548fa8.md#insn-005490dc)

~~~diff
- 00546e14 ["INT_ADD", "register:40f0:8", ["const:546e14:8", "const:4:8"]]
- 00546e14 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00549044 ["INT_ADD", "register:40f0:8", ["const:549044:8", "const:4:8"]]
+ 00549044 ["CALL", null, ["callee:00c5cca0:8"]]
- 00546e14 bytes 5b491c94
+ 00549044 bytes 174f1c94
- 00546e64 ["INT_ADD", "register:40f0:8", ["const:546e64:8", "const:4:8"]]
- 00546e64 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00549094 ["INT_ADD", "register:40f0:8", ["const:549094:8", "const:4:8"]]
+ 00549094 ["CALL", null, ["callee:00c5cca0:8"]]
- 00546e64 bytes 47491c94
+ 00549094 bytes 034f1c94
- 00546eac ["INT_ADD", "register:40f0:8", ["const:546eac:8", "const:4:8"]]
- 00546eac ["CALL", null, ["callee:00c5cca0:8"]]
+ 005490dc ["INT_ADD", "register:40f0:8", ["const:5490dc:8", "const:4:8"]]
+ 005490dc ["CALL", null, ["callee:00c5cca0:8"]]
- 00546eac bytes 35491c94
+ 005490dc bytes f14e1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-747a29421b66b8664b0f7cf9fba4d962"></a>

### [`0054703c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/0054703c.md) → [`0054926c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/0054926c.md) FUN_0054926c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00545fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545fac.md) · 呼出先 5件 [`00546804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546804.md) [`00547334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547334.md) [`00547514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547514.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`005481dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005481dc.md) · 呼出先 5件 [`00548a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548a34.md) [`00549564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549564.md) [`00549744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549744.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005470d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/0054703c.md#insn-005470d4) · [`00547148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/0054703c.md#insn-00547148) · [`00547160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/0054703c.md#insn-00547160)
- 新版 [`00549304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/0054926c.md#insn-00549304) · [`00549378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/0054926c.md#insn-00549378) · [`00549390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/0054926c.md#insn-00549390)

~~~diff
- 005470d4 ["INT_ADD", "register:40f0:8", ["const:5470d4:8", "const:4:8"]]
- 005470d4 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00549304 ["INT_ADD", "register:40f0:8", ["const:549304:8", "const:4:8"]]
+ 00549304 ["CALL", null, ["callee:00c5cca0:8"]]
- 005470d4 bytes ab481c94
+ 00549304 bytes 674e1c94
- 00547148 ["INT_ADD", "register:40f0:8", ["const:547148:8", "const:4:8"]]
- 00547148 ["CALL", null, ["callee:00549744:8"]]
+ 00549378 ["INT_ADD", "register:40f0:8", ["const:549378:8", "const:4:8"]]
+ 00549378 ["CALL", null, ["callee:00549744:8"]]
- 00547148 bytes f3000094
+ 00549378 bytes f3000094
- 00547160 ["INT_ADD", "register:40f0:8", ["const:547160:8", "const:4:8"]]
- 00547160 ["CALL", null, ["callee:00548a34:8"]]
+ 00549390 ["INT_ADD", "register:40f0:8", ["const:549390:8", "const:4:8"]]
+ 00549390 ["CALL", null, ["callee:00548a34:8"]]
- 00547160 bytes a9fdff97
+ 00549390 bytes a9fdff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e38122e98f084b970f25c8bd6e64648"></a>

### [`00547334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547334.md) → [`00549564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549564.md) FUN_00549564

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00545fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545fac.md) [`0054703c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/0054703c.md) [`00547514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547514.md) · 呼出先 3件 [`00546804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/00546804.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 3件 [`005481dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005481dc.md) [`0054926c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/0054926c.md) [`00549744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549744.md) · 呼出先 3件 [`00548a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548a34.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00547370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547334.md#insn-00547370) · [`005473ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547334.md#insn-005473ac) · [`00547428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547334.md#insn-00547428)
- 新版 [`005495a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549564.md#insn-005495a0) · [`005495dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549564.md#insn-005495dc) · [`00549658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549564.md#insn-00549658)

~~~diff
- 00547370 ["INT_ADD", "register:40f0:8", ["const:547370:8", "const:4:8"]]
- 00547370 ["CALL", null, ["callee:00548a34:8"]]
+ 005495a0 ["INT_ADD", "register:40f0:8", ["const:5495a0:8", "const:4:8"]]
+ 005495a0 ["CALL", null, ["callee:00548a34:8"]]
- 00547370 bytes 25fdff97
+ 005495a0 bytes 25fdff97
- 005473ac ["INT_ADD", "register:40f0:8", ["const:5473ac:8", "const:4:8"]]
- 005473ac ["CALL", null, ["callee:00c5cca0:8"]]
+ 005495dc ["INT_ADD", "register:40f0:8", ["const:5495dc:8", "const:4:8"]]
+ 005495dc ["CALL", null, ["callee:00c5cca0:8"]]
- 005473ac bytes f5471c94
+ 005495dc bytes b14d1c94
- 00547428 ["INT_ADD", "register:40f0:8", ["const:547428:8", "const:4:8"]]
- 00547428 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00549658 ["INT_ADD", "register:40f0:8", ["const:549658:8", "const:4:8"]]
+ 00549658 ["CALL", null, ["callee:00c5cca0:8"]]
- 00547428 bytes d6471c94
+ 00549658 bytes 924d1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17ec3afb9c203e469899a0fa3999b29b"></a>

### [`00547514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547514.md) → [`00549744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549744.md) FUN_00549744

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00545fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545fac.md) [`0054703c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/0054703c.md) · 呼出先 3件 [`00547334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547334.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 2件 [`005481dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005481dc.md) [`0054926c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/0054926c.md) · 呼出先 3件 [`00549564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549564.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00547554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547514.md#insn-00547554) · [`00547590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547514.md#insn-00547590) · [`0054760c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547514.md#insn-0054760c)
- 新版 [`00549784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549744.md#insn-00549784) · [`005497c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549744.md#insn-005497c0) · [`0054983c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549744.md#insn-0054983c)

~~~diff
- 00547554 ["INT_ADD", "register:40f0:8", ["const:547554:8", "const:4:8"]]
- 00547554 ["CALL", null, ["callee:00549564:8"]]
+ 00549784 ["INT_ADD", "register:40f0:8", ["const:549784:8", "const:4:8"]]
+ 00549784 ["CALL", null, ["callee:00549564:8"]]
- 00547554 bytes 78ffff97
+ 00549784 bytes 78ffff97
- 00547590 ["INT_ADD", "register:40f0:8", ["const:547590:8", "const:4:8"]]
- 00547590 ["CALL", null, ["callee:00c5cca0:8"]]
+ 005497c0 ["INT_ADD", "register:40f0:8", ["const:5497c0:8", "const:4:8"]]
+ 005497c0 ["CALL", null, ["callee:00c5cca0:8"]]
- 00547590 bytes 7c471c94
+ 005497c0 bytes 384d1c94
- 0054760c ["INT_ADD", "register:40f0:8", ["const:54760c:8", "const:4:8"]]
- 0054760c ["CALL", null, ["callee:00c5cca0:8"]]
+ 0054983c ["INT_ADD", "register:40f0:8", ["const:54983c:8", "const:4:8"]]
+ 0054983c ["CALL", null, ["callee:00c5cca0:8"]]
- 0054760c bytes 5d471c94
+ 0054983c bytes 194d1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-07790f28a7005bb5e11183a12edad3d7"></a>

### [`00547774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547774.md) → [`005499a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/005499a4.md) FUN_005499a4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00545fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545fac.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`005481dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005481dc.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054783c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547774.md#insn-0054783c) · [`005478a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547774.md#insn-005478a8) · [`00547938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547774.md#insn-00547938)
- 新版 [`00549a6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/005499a4.md#insn-00549a6c) · [`00549ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/005499a4.md#insn-00549ad8) · [`00549b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/005499a4.md#insn-00549b68)

~~~diff
- 0054783c ["INT_ADD", "register:40f0:8", ["const:54783c:8", "const:4:8"]]
- 0054783c ["CALL", null, ["callee:00c5cca0:8"]]
+ 00549a6c ["INT_ADD", "register:40f0:8", ["const:549a6c:8", "const:4:8"]]
+ 00549a6c ["CALL", null, ["callee:00c5cca0:8"]]
- 0054783c bytes d1461c94
+ 00549a6c bytes 8d4c1c94
- 005478a8 ["INT_ADD", "register:40f0:8", ["const:5478a8:8", "const:4:8"]]
- 005478a8 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00549ad8 ["INT_ADD", "register:40f0:8", ["const:549ad8:8", "const:4:8"]]
+ 00549ad8 ["CALL", null, ["callee:00c5cca0:8"]]
- 005478a8 bytes b6461c94
+ 00549ad8 bytes 724c1c94
- 00547938 ["INT_ADD", "register:40f0:8", ["const:547938:8", "const:4:8"]]
- 00547938 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00549b68 ["INT_ADD", "register:40f0:8", ["const:549b68:8", "const:4:8"]]
+ 00549b68 ["CALL", null, ["callee:00c5cca0:8"]]
- 00547938 bytes 92461c94
+ 00549b68 bytes 4e4c1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ef5fd06bbab2a3b2cd8d371bfa7f1612"></a>

### [`00547a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547a58.md) → [`00549c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549c88.md) FUN_00549c88

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00545fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545fac.md) · 呼出先 4件 [`00547bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547bd8.md) [`00547cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547cfc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005481dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/005481dc.md) · 呼出先 4件 [`00549e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549e08.md) [`00549f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549f2c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00547af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547a58.md#insn-00547af0) · [`00547b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547a58.md#insn-00547b30) · [`00547b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547a58.md#insn-00547b4c)
- 新版 [`00549d20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549c88.md#insn-00549d20) · [`00549d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549c88.md#insn-00549d60) · [`00549d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549c88.md#insn-00549d7c)

~~~diff
- 00547af0 ["INT_ADD", "register:40f0:8", ["const:547af0:8", "const:4:8"]]
- 00547af0 ["CALL", null, ["callee:00549f2c:8"]]
+ 00549d20 ["INT_ADD", "register:40f0:8", ["const:549d20:8", "const:4:8"]]
+ 00549d20 ["CALL", null, ["callee:00549f2c:8"]]
- 00547af0 bytes 83000094
+ 00549d20 bytes 83000094
- 00547b30 ["INT_ADD", "register:40f0:8", ["const:547b30:8", "const:4:8"]]
- 00547b30 ["CALL", null, ["callee:00549e08:8"]]
+ 00549d60 ["INT_ADD", "register:40f0:8", ["const:549d60:8", "const:4:8"]]
+ 00549d60 ["CALL", null, ["callee:00549e08:8"]]
- 00547b30 bytes 2a000094
+ 00549d60 bytes 2a000094
- 00547b4c ["INT_ADD", "register:40f0:8", ["const:547b4c:8", "const:4:8"]]
- 00547b4c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00549d7c ["INT_ADD", "register:40f0:8", ["const:549d7c:8", "const:4:8"]]
+ 00549d7c ["CALL", null, ["callee:00c5cb00:8"]]
- 00547b4c bytes a5451c94
+ 00549d7c bytes 614b1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1981b3c287ca91b65d68052c9e2de44d"></a>

### [`00547bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547bd8.md) → [`00549e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549e08.md) FUN_00549e08

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00547a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547a58.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00549c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549c88.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00547c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547bd8.md#insn-00547c94) · [`00547cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547bd8.md#insn-00547cd4)
- 新版 [`00549ec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549e08.md#insn-00549ec4) · [`00549f04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549e08.md#insn-00549f04)

~~~diff
- 00547c94 ["INT_ADD", "register:40f0:8", ["const:547c94:8", "const:4:8"]]
- 00547c94 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00549ec4 ["INT_ADD", "register:40f0:8", ["const:549ec4:8", "const:4:8"]]
+ 00549ec4 ["CALL", null, ["callee:00c5cca0:8"]]
- 00547c94 bytes bb451c94
+ 00549ec4 bytes 774b1c94
- 00547cd4 ["INT_ADD", "register:40f0:8", ["const:547cd4:8", "const:4:8"]]
- 00547cd4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00549f04 ["INT_ADD", "register:40f0:8", ["const:549f04:8", "const:4:8"]]
+ 00549f04 ["CALL", null, ["callee:00c5cb00:8"]]
- 00547cd4 bytes 43451c94
+ 00549f04 bytes ff4a1c94
~~~


<a id="compare-df56fca89b31becf8a312beaf159601d"></a>

### [`00547cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547cfc.md) → [`00549f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549f2c.md) FUN_00549f2c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00547a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547a58.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00549c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549c88.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00547d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547cfc.md#insn-00547d7c) · [`00547e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547cfc.md#insn-00547e20) · [`00547e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547cfc.md#insn-00547e80)
- 新版 [`00549fac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549f2c.md#insn-00549fac) · [`0054a050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549f2c.md#insn-0054a050) · [`0054a0b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00549/00549f2c.md#insn-0054a0b0)

~~~diff
- 00547d7c ["INT_ADD", "register:40f0:8", ["const:547d7c:8", "const:4:8"]]
- 00547d7c ["CALL", null, ["callee:00c5cca0:8"]]
+ 00549fac ["INT_ADD", "register:40f0:8", ["const:549fac:8", "const:4:8"]]
+ 00549fac ["CALL", null, ["callee:00c5cca0:8"]]
- 00547d7c bytes 81451c94
+ 00549fac bytes 3d4b1c94
- 00547e20 ["INT_ADD", "register:40f0:8", ["const:547e20:8", "const:4:8"]]
- 00547e20 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0054a050 ["INT_ADD", "register:40f0:8", ["const:54a050:8", "const:4:8"]]
+ 0054a050 ["CALL", null, ["callee:00c5cca0:8"]]
- 00547e20 bytes 58451c94
+ 0054a050 bytes 144b1c94
- 00547e80 ["INT_ADD", "register:40f0:8", ["const:547e80:8", "const:4:8"]]
- 00547e80 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0054a0b0 ["INT_ADD", "register:40f0:8", ["const:54a0b0:8", "const:4:8"]]
+ 0054a0b0 ["CALL", null, ["callee:00c5cb30:8"]]
- 00547e80 bytes e4441c94
+ 0054a0b0 bytes a04a1c94
~~~


<a id="compare-3451fc6bbff37bd7faff0a63368b8f08"></a>

### [`00547f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547f20.md) → [`0054a150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a150.md) FUN_0054a150

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`004ff3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff3b0.md) [`00563f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563f84.md) [`00585270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585270.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 3件 [`005015e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/005015e0.md) [`005661b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/005661b4.md) [`005874a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005874a0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00547f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547f20.md#insn-00547f9c) · [`00547fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547f20.md#insn-00547fc4) · [`00548050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547f20.md#insn-00548050)
- 新版 [`0054a1cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a150.md#insn-0054a1cc) · [`0054a1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a150.md#insn-0054a1f4) · [`0054a280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a150.md#insn-0054a280)

~~~diff
- 00547f9c ["INT_ADD", "register:40f0:8", ["const:547f9c:8", "const:4:8"]]
- 00547f9c ["CALL", null, ["callee:00c5cca0:8"]]
+ 0054a1cc ["INT_ADD", "register:40f0:8", ["const:54a1cc:8", "const:4:8"]]
+ 0054a1cc ["CALL", null, ["callee:00c5cca0:8"]]
- 00547f9c bytes f9441c94
+ 0054a1cc bytes b54a1c94
- 00547fc4 ["INT_ADD", "register:40f0:8", ["const:547fc4:8", "const:4:8"]]
- 00547fc4 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0054a1f4 ["INT_ADD", "register:40f0:8", ["const:54a1f4:8", "const:4:8"]]
+ 0054a1f4 ["CALL", null, ["callee:00c5cca0:8"]]
- 00547fc4 bytes ef441c94
+ 0054a1f4 bytes ab4a1c94
- 00548050 ["INT_ADD", "register:40f0:8", ["const:548050:8", "const:4:8"]]
- 00548050 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0054a280 ["INT_ADD", "register:40f0:8", ["const:54a280:8", "const:4:8"]]
+ 0054a280 ["CALL", null, ["callee:00c5cca0:8"]]
- 00548050 bytes cc441c94
+ 0054a280 bytes 884a1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d3b027029efa69ecf7838e4280aeaac"></a>

### [`005480e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005480e0.md) → [`0054a310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a310.md) FUN_0054a310

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005480fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005480e0.md#insn-005480fc) · [`0054810c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005480e0.md#insn-0054810c)
- 新版 [`0054a32c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a310.md#insn-0054a32c) · [`0054a33c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a310.md#insn-0054a33c)

~~~diff
- 005480fc ["INT_ADD", "register:40f0:8", ["const:5480fc:8", "const:4:8"]]
- 005480fc ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054a32c ["INT_ADD", "register:40f0:8", ["const:54a32c:8", "const:4:8"]]
+ 0054a32c ["CALL", null, ["callee:00c5cb00:8"]]
- 005480fc bytes 39441c94
+ 0054a32c bytes f5491c94
- 0054810c ["INT_ADD", "register:40f0:8", ["const:54810c:8", "const:4:8"]]
- 0054810c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054a33c ["INT_ADD", "register:40f0:8", ["const:54a33c:8", "const:4:8"]]
+ 0054a33c ["CALL", null, ["callee:00c5cb00:8"]]
- 0054810c bytes 35441c94
+ 0054a33c bytes f1491c94
~~~


<a id="compare-7618f230d2008986a6516c0c9ae2832f"></a>

### [`00548408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548408.md) → [`0054a638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a638.md) FUN_0054a638

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`004ff918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff918.md) [`004ffa94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffa94.md) [`004ffe1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffe1c.md) [`00504530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504530.md) [`0052343c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/0052343c.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 7件 [`00501b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501b48.md) [`00501cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501cc4.md) [`0050204c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00502/0050204c.md) [`00506760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506760.md) [`0052566c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/0052566c.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00548484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548408.md#insn-00548484) · [`005484ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548408.md#insn-005484ac) · [`00548538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548408.md#insn-00548538)
- 新版 [`0054a6b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a638.md#insn-0054a6b4) · [`0054a6dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a638.md#insn-0054a6dc) · [`0054a768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a638.md#insn-0054a768)

~~~diff
- 00548484 ["INT_ADD", "register:40f0:8", ["const:548484:8", "const:4:8"]]
- 00548484 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0054a6b4 ["INT_ADD", "register:40f0:8", ["const:54a6b4:8", "const:4:8"]]
+ 0054a6b4 ["CALL", null, ["callee:00c5cca0:8"]]
- 00548484 bytes bf431c94
+ 0054a6b4 bytes 7b491c94
- 005484ac ["INT_ADD", "register:40f0:8", ["const:5484ac:8", "const:4:8"]]
- 005484ac ["CALL", null, ["callee:00c5cca0:8"]]
+ 0054a6dc ["INT_ADD", "register:40f0:8", ["const:54a6dc:8", "const:4:8"]]
+ 0054a6dc ["CALL", null, ["callee:00c5cca0:8"]]
- 005484ac bytes b5431c94
+ 0054a6dc bytes 71491c94
- 00548538 ["INT_ADD", "register:40f0:8", ["const:548538:8", "const:4:8"]]
- 00548538 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0054a768 ["INT_ADD", "register:40f0:8", ["const:54a768:8", "const:4:8"]]
+ 0054a768 ["CALL", null, ["callee:00c5cca0:8"]]
- 00548538 bytes 92431c94
+ 0054a768 bytes 4e491c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d44a01dc3cbca141a5bbc44f2554c660"></a>

### [`005485c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005485c8.md) → [`0054a7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a7f8.md) FUN_0054a7f8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0050892c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/0050892c.md) [`0051b19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b19c.md) [`005603b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005603b0.md) [`00c06494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06494.md) · 呼出先 1件 [`00c5b2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b2f0.md)
- 新版 呼出元 4件 [`0050ab5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050ab5c.md) [`0051d3cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d3cc.md) [`005625e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/005625e0.md) [`00c09dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09dd0.md) · 呼出先 1件 [`00c5ec10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00548638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005485c8.md#insn-00548638)
- 新版 [`0054a868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a7f8.md#insn-0054a868)

~~~diff
- 00548638 ["INT_ADD", "register:40f0:8", ["const:548638:8", "const:4:8"]]
- 00548638 ["CALL", null, ["callee:00c5ec10:8"]]
+ 0054a868 ["INT_ADD", "register:40f0:8", ["const:54a868:8", "const:4:8"]]
+ 0054a868 ["CALL", null, ["callee:00c5ec10:8"]]
- 00548638 bytes 2e4b1c94
+ 0054a868 bytes ea501c94
~~~


<a id="compare-2bce1b931968de0b793ca4da3888b03d"></a>

### [`00548728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548728.md) → [`0054a958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a958.md) FUN_0054a958

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`005016f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005016f8.md) [`00502fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502fac.md) [`0052baa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052baa8.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005488f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005488f4.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 3件 [`00503928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503928.md) [`005051dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/005051dc.md) [`0052dcd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052dcd8.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0054ab24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ab24.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00548794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548728.md#insn-00548794) · [`00548804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548728.md#insn-00548804) · [`00548818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548728.md#insn-00548818)
- 新版 [`0054a9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a958.md#insn-0054a9c4) · [`0054aa34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a958.md#insn-0054aa34) · [`0054aa48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a958.md#insn-0054aa48)

~~~diff
- 00548794 ["INT_ADD", "register:40f0:8", ["const:548794:8", "const:4:8"]]
- 00548794 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054a9c4 ["INT_ADD", "register:40f0:8", ["const:54a9c4:8", "const:4:8"]]
+ 0054a9c4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00548794 bytes 8b421c94
+ 0054a9c4 bytes 47481c94
- 00548804 ["INT_ADD", "register:40f0:8", ["const:548804:8", "const:4:8"]]
- 00548804 ["CALL", null, ["callee:00c58950:8"]]
+ 0054aa34 ["INT_ADD", "register:40f0:8", ["const:54aa34:8", "const:4:8"]]
+ 0054aa34 ["CALL", null, ["callee:00c58950:8"]]
- 00548804 bytes 07321c94
+ 0054aa34 bytes c7371c94
- 00548818 ["COPY", "register:0:8", ["register:4040:8"]]
- 00548818 ["INT_ADD", "register:40f0:8", ["const:548818:8", "const:4:8"]]
- 00548818 ["CALLIND", null, ["register:0:8"]]
+ 0054aa48 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0054aa48 ["INT_ADD", "register:40f0:8", ["const:54aa48:8", "const:4:8"]]
+ 0054aa48 ["CALLIND", null, ["register:0:8"]]
- 00548818 bytes 00013fd6
+ 0054aa48 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-483d722d567b3a43f257b5236844c1c7"></a>

### [`00548868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548868.md) → [`0054aa98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054aa98.md) FUN_0054aa98

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005488a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548868.md#insn-005488a8) · [`005488bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548868.md#insn-005488bc) · [`005488c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548868.md#insn-005488c4)
- 新版 [`0054aad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054aa98.md#insn-0054aad8) · [`0054aaec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054aa98.md#insn-0054aaec) · [`0054aaf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054aa98.md#insn-0054aaf4)

~~~diff
- 005488a8 ["INT_ADD", "register:40f0:8", ["const:5488a8:8", "const:4:8"]]
- 005488a8 ["CALL", null, ["callee:00c58950:8"]]
+ 0054aad8 ["INT_ADD", "register:40f0:8", ["const:54aad8:8", "const:4:8"]]
+ 0054aad8 ["CALL", null, ["callee:00c58950:8"]]
- 005488a8 bytes de311c94
+ 0054aad8 bytes 9e371c94
- 005488bc ["COPY", "register:0:8", ["register:4040:8"]]
- 005488bc ["INT_ADD", "register:40f0:8", ["const:5488bc:8", "const:4:8"]]
- 005488bc ["CALLIND", null, ["register:0:8"]]
+ 0054aaec ["COPY", "register:0:8", ["register:4040:8"]]
+ 0054aaec ["INT_ADD", "register:40f0:8", ["const:54aaec:8", "const:4:8"]]
+ 0054aaec ["CALLIND", null, ["register:0:8"]]
- 005488bc bytes 00013fd6
+ 0054aaec bytes 00013fd6
- 005488c4 ["INT_ADD", "register:40f0:8", ["const:5488c4:8", "const:4:8"]]
- 005488c4 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0054aaf4 ["INT_ADD", "register:40f0:8", ["const:54aaf4:8", "const:4:8"]]
+ 0054aaf4 ["CALL", null, ["callee:00c5cad0:8"]]
- 005488c4 bytes 3b421c94
+ 0054aaf4 bytes f7471c94
~~~


<a id="compare-6d0a4f8e96cc56a8cf5a93125689ceba"></a>

### [`00548908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548908.md) → [`0054ab38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ab38.md) FUN_0054ab38

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`005019b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005019b0.md) [`00501f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501f5c.md) [`005296a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00529/005296a4.md) [`0052a128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a128.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005488f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005488f4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 4件 [`00503be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503be0.md) [`0050418c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/0050418c.md) [`0052b8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052b/0052b8d4.md) [`0052c358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052c/0052c358.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0054ab24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ab24.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00548974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548908.md#insn-00548974) · [`005489a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548908.md#insn-005489a0) · [`00548a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548908.md#insn-00548a00)
- 新版 [`0054aba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ab38.md#insn-0054aba4) · [`0054abd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ab38.md#insn-0054abd0) · [`0054ac30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ab38.md#insn-0054ac30)

~~~diff
- 00548974 ["INT_ADD", "register:40f0:8", ["const:548974:8", "const:4:8"]]
- 00548974 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054aba4 ["INT_ADD", "register:40f0:8", ["const:54aba4:8", "const:4:8"]]
+ 0054aba4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00548974 bytes 13421c94
+ 0054aba4 bytes cf471c94
- 005489a0 ["INT_ADD", "register:40f0:8", ["const:5489a0:8", "const:4:8"]]
- 005489a0 ["CALL", null, ["callee:00c58920:8"]]
+ 0054abd0 ["INT_ADD", "register:40f0:8", ["const:54abd0:8", "const:4:8"]]
+ 0054abd0 ["CALL", null, ["callee:00c58920:8"]]
- 005489a0 bytes 94311c94
+ 0054abd0 bytes 54371c94
- 00548a00 ["INT_ADD", "register:40f0:8", ["const:548a00:8", "const:4:8"]]
- 00548a00 ["CALL", null, ["callee:00c58950:8"]]
+ 0054ac30 ["INT_ADD", "register:40f0:8", ["const:54ac30:8", "const:4:8"]]
+ 0054ac30 ["CALL", null, ["callee:00c58950:8"]]
- 00548a00 bytes 88311c94
+ 0054ac30 bytes 48371c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67bbe283ea6948cf50c89fd02af294a1"></a>

### [`00548a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548a64.md) → [`0054ac94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ac94.md) FUN_0054ac94

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00501ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501ab0.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00502b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b68.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00548c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548c2c.md) [`00548ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548ddc.md)
- 新版 呼出元 1件 [`00503ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503ce0.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00504d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504d98.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`0054ae5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ae5c.md) [`0054b00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b00c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00548b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548a64.md#insn-00548b1c) · [`00548b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548a64.md#insn-00548b44) · [`00548b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548a64.md#insn-00548b5c)
- 新版 [`0054ad4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ac94.md#insn-0054ad4c) · [`0054ad74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ac94.md#insn-0054ad74) · [`0054ad8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ac94.md#insn-0054ad8c)

~~~diff
- 00548b1c ["INT_ADD", "register:40f0:8", ["const:548b1c:8", "const:4:8"]]
- 00548b1c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054ad4c ["INT_ADD", "register:40f0:8", ["const:54ad4c:8", "const:4:8"]]
+ 0054ad4c ["CALL", null, ["callee:00c5cae0:8"]]
- 00548b1c bytes a9411c94
+ 0054ad4c bytes 65471c94
- 00548b44 ["INT_ADD", "register:40f0:8", ["const:548b44:8", "const:4:8"]]
- 00548b44 ["CALL", null, ["callee:00504d98:8"]]
+ 0054ad74 ["INT_ADD", "register:40f0:8", ["const:54ad74:8", "const:4:8"]]
+ 0054ad74 ["CALL", null, ["callee:00504d98:8"]]
- 00548b44 bytes 09e8fe97
+ 0054ad74 bytes 09e8fe97
- 00548b5c ["INT_ADD", "register:40f0:8", ["const:548b5c:8", "const:4:8"]]
- 00548b5c ["CALL", null, ["callee:0054ae5c:8"]]
+ 0054ad8c ["INT_ADD", "register:40f0:8", ["const:54ad8c:8", "const:4:8"]]
+ 0054ad8c ["CALL", null, ["callee:0054ae5c:8"]]
- 00548b5c bytes 34000094
+ 0054ad8c bytes 34000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bde5bf64f47cd03003549bda0680d198"></a>

### [`00548d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548d64.md) → [`0054af94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054af94.md) FUN_0054af94

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00548d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548d64.md#insn-00548d88) · [`00548dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548d64.md#insn-00548dac)
- 新版 [`0054afb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054af94.md#insn-0054afb8) · [`0054afdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054af94.md#insn-0054afdc)

~~~diff
- 00548d88 ["INT_ADD", "register:40f0:8", ["const:548d88:8", "const:4:8"]]
- 00548d88 ["CALL", null, ["callee:0053d530:8"]]
+ 0054afb8 ["INT_ADD", "register:40f0:8", ["const:54afb8:8", "const:4:8"]]
+ 0054afb8 ["CALL", null, ["callee:0053d530:8"]]
- 00548d88 bytes 5ec9ff97
+ 0054afb8 bytes 5ec9ff97
- 00548dac ["INT_ADD", "register:40f0:8", ["const:548dac:8", "const:4:8"]]
- 00548dac ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054afdc ["INT_ADD", "register:40f0:8", ["const:54afdc:8", "const:4:8"]]
+ 0054afdc ["CALL", null, ["callee:00c5cb00:8"]]
- 00548dac bytes 0d411c94
+ 0054afdc bytes c9461c94
~~~


<a id="compare-c34397e97026cb27639ab4a29af9e58a"></a>

### [`00548e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548e38.md) → [`0054b068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b068.md) FUN_0054b068

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005027f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005027f8.md) · 呼出先 2件 [`00548e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548e8c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00504a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504a28.md) · 呼出先 2件 [`0054b0bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b0bc.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00548e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548e38.md#insn-00548e60) · [`00548e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548e38.md#insn-00548e84)
- 新版 [`0054b090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b068.md#insn-0054b090) · [`0054b0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b068.md#insn-0054b0b4)

~~~diff
- 00548e60 ["INT_ADD", "register:40f0:8", ["const:548e60:8", "const:4:8"]]
- 00548e60 ["CALL", null, ["callee:0054b0bc:8"]]
+ 0054b090 ["INT_ADD", "register:40f0:8", ["const:54b090:8", "const:4:8"]]
+ 0054b090 ["CALL", null, ["callee:0054b0bc:8"]]
- 00548e60 bytes 0b000094
+ 0054b090 bytes 0b000094
- 00548e84 ["INT_ADD", "register:40f0:8", ["const:548e84:8", "const:4:8"]]
- 00548e84 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0054b0b4 ["INT_ADD", "register:40f0:8", ["const:54b0b4:8", "const:4:8"]]
+ 0054b0b4 ["CALL", null, ["callee:00c5cb30:8"]]
- 00548e84 bytes e3401c94
+ 0054b0b4 bytes 9f461c94
~~~


<a id="compare-4370a52ff60653169f8b2e495cf8007f"></a>

### [`00548f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548f30.md) → [`0054b160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b160.md) FUN_0054b160

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0050296c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/0050296c.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0054908c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/0054908c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`00504b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504b9c.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0054b2bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b2bc.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00548f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548f30.md#insn-00548f9c) · [`00548fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548f30.md#insn-00548fc8) · [`00549028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548f30.md#insn-00549028)
- 新版 [`0054b1cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b160.md#insn-0054b1cc) · [`0054b1f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b160.md#insn-0054b1f8) · [`0054b258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b160.md#insn-0054b258)

~~~diff
- 00548f9c ["INT_ADD", "register:40f0:8", ["const:548f9c:8", "const:4:8"]]
- 00548f9c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054b1cc ["INT_ADD", "register:40f0:8", ["const:54b1cc:8", "const:4:8"]]
+ 0054b1cc ["CALL", null, ["callee:00c5cae0:8"]]
- 00548f9c bytes 89401c94
+ 0054b1cc bytes 45461c94
- 00548fc8 ["INT_ADD", "register:40f0:8", ["const:548fc8:8", "const:4:8"]]
- 00548fc8 ["CALL", null, ["callee:00c58920:8"]]
+ 0054b1f8 ["INT_ADD", "register:40f0:8", ["const:54b1f8:8", "const:4:8"]]
+ 0054b1f8 ["CALL", null, ["callee:00c58920:8"]]
- 00548fc8 bytes 0a301c94
+ 0054b1f8 bytes ca351c94
- 00549028 ["INT_ADD", "register:40f0:8", ["const:549028:8", "const:4:8"]]
- 00549028 ["CALL", null, ["callee:00c58950:8"]]
+ 0054b258 ["INT_ADD", "register:40f0:8", ["const:54b258:8", "const:4:8"]]
+ 0054b258 ["CALL", null, ["callee:00c58950:8"]]
- 00549028 bytes fe2f1c94
+ 0054b258 bytes be351c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f57e2193d4b68b20f229479b4220a60"></a>

### [`005490f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005490f8.md) → [`0054b328`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b328.md) FUN_0054b328

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00549108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005490f8.md#insn-00549108)
- 新版 [`0054b338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b328.md#insn-0054b338)

~~~diff
- 00549108 ["INT_ADD", "register:40f0:8", ["const:549108:8", "const:4:8"]]
- 00549108 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0054b338 ["INT_ADD", "register:40f0:8", ["const:54b338:8", "const:4:8"]]
+ 0054b338 ["CALL", null, ["callee:00c5caf0:8"]]
- 00549108 bytes 32401c94
+ 0054b338 bytes ee451c94
~~~


<a id="compare-e08e8553f18f4330ec3b84e374fce894"></a>

### [`00549144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549144.md) → [`0054b374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b374.md) FUN_0054b374

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00503adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503adc.md) [`0054911c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/0054911c.md) · 呼出先 2件 [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00505d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505d0c.md) [`0054b34c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b34c.md) · 呼出先 2件 [`0053d9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d9c4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00549164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549144.md#insn-00549164) · [`0054919c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549144.md#insn-0054919c) · [`005491b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549144.md#insn-005491b0)
- 新版 [`0054b394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b374.md#insn-0054b394) · [`0054b3cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b374.md#insn-0054b3cc) · [`0054b3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b374.md#insn-0054b3e0)

~~~diff
- 00549164 ["INT_ADD", "register:40f0:8", ["const:549164:8", "const:4:8"]]
- 00549164 ["CALL", null, ["callee:0053d9c4:8"]]
+ 0054b394 ["INT_ADD", "register:40f0:8", ["const:54b394:8", "const:4:8"]]
+ 0054b394 ["CALL", null, ["callee:0053d9c4:8"]]
- 00549164 bytes 8cc9ff97
+ 0054b394 bytes 8cc9ff97
- 0054919c ["INT_ADD", "register:40f0:8", ["const:54919c:8", "const:4:8"]]
- 0054919c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054b3cc ["INT_ADD", "register:40f0:8", ["const:54b3cc:8", "const:4:8"]]
+ 0054b3cc ["CALL", null, ["callee:00c5cb00:8"]]
- 0054919c bytes 11401c94
+ 0054b3cc bytes cd451c94
- 005491b0 ["INT_ADD", "register:40f0:8", ["const:5491b0:8", "const:4:8"]]
- 005491b0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054b3e0 ["INT_ADD", "register:40f0:8", ["const:54b3e0:8", "const:4:8"]]
+ 0054b3e0 ["CALL", null, ["callee:00c5cb00:8"]]
- 005491b0 bytes 0c401c94
+ 0054b3e0 bytes c8451c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6f2c9fe6822e643fdaa08ad21470fd9c"></a>

### [`005491d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005491d8.md) → [`0054b408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b408.md) FUN_0054b408

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 10件 [`004e47ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e47ec.md) [`00503280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503280.md) [`00507300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507300.md) [`0050ae54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050a/0050ae54.md) [`00513078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/00513078.md) · 呼出先 5件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 10件 [`004e6a1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e6/004e6a1c.md) [`005054b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/005054b0.md) [`00509530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00509/00509530.md) [`0050d084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d084.md) [`005152a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/005152a8.md) · 呼出先 5件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054921c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005491d8.md#insn-0054921c) · [`00549254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005491d8.md#insn-00549254) · [`0054927c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005491d8.md#insn-0054927c)
- 新版 [`0054b44c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b408.md#insn-0054b44c) · [`0054b484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b408.md#insn-0054b484) · [`0054b4ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b408.md#insn-0054b4ac)

~~~diff
- 0054921c ["INT_ADD", "register:40f0:8", ["const:54921c:8", "const:4:8"]]
- 0054921c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054b44c ["INT_ADD", "register:40f0:8", ["const:54b44c:8", "const:4:8"]]
+ 0054b44c ["CALL", null, ["callee:00c5cb00:8"]]
- 0054921c bytes f13f1c94
+ 0054b44c bytes ad451c94
- 00549254 ["INT_ADD", "register:40f0:8", ["const:549254:8", "const:4:8"]]
- 00549254 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054b484 ["INT_ADD", "register:40f0:8", ["const:54b484:8", "const:4:8"]]
+ 0054b484 ["CALL", null, ["callee:00c5cae0:8"]]
- 00549254 bytes db3f1c94
+ 0054b484 bytes 97451c94
- 0054927c ["INT_ADD", "register:40f0:8", ["const:54927c:8", "const:4:8"]]
- 0054927c ["CALL", null, ["callee:00c5cc50:8"]]
+ 0054b4ac ["INT_ADD", "register:40f0:8", ["const:54b4ac:8", "const:4:8"]]
+ 0054b4ac ["CALL", null, ["callee:00c5cc50:8"]]
- 0054927c bytes 2d401c94
+ 0054b4ac bytes e9451c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52e18d7416c398258ad73da10779a469"></a>

### [`005492f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005492f8.md) → [`0054b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b528.md) FUN_0054b528

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00504108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504108.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00506338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506338.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054938c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005492f8.md#insn-0054938c) · [`00549408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005492f8.md#insn-00549408)
- 新版 [`0054b5bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b528.md#insn-0054b5bc) · [`0054b638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b528.md#insn-0054b638)

~~~diff
- 0054938c ["INT_ADD", "register:40f0:8", ["const:54938c:8", "const:4:8"]]
- 0054938c ["CALL", null, ["callee:00c5cca0:8"]]
+ 0054b5bc ["INT_ADD", "register:40f0:8", ["const:54b5bc:8", "const:4:8"]]
+ 0054b5bc ["CALL", null, ["callee:00c5cca0:8"]]
- 0054938c bytes fd3f1c94
+ 0054b5bc bytes b9451c94
- 00549408 ["INT_ADD", "register:40f0:8", ["const:549408:8", "const:4:8"]]
- 00549408 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0054b638 ["INT_ADD", "register:40f0:8", ["const:54b638:8", "const:4:8"]]
+ 0054b638 ["CALL", null, ["callee:00c5cca0:8"]]
- 00549408 bytes de3f1c94
+ 0054b638 bytes 9a451c94
~~~


<a id="compare-0ac0f1cbb59970b74ee071926905f1d7"></a>

### [`00549444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549444.md) → [`0054b674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b674.md) FUN_0054b674

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`005042a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/005042a4.md) [`00563e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563e74.md) [`00583a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583a7c.md) [`00585270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585270.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 5件 [`00501740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md) [`005064d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/005064d4.md) [`005660a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/005660a4.md) [`00585cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585cac.md) [`005874a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005874a0.md) · 呼出先 3件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00549464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549444.md#insn-00549464) · [`005494f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549444.md#insn-005494f8) · [`0054955c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549444.md#insn-0054955c)
- 新版 [`0054b694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b674.md#insn-0054b694) · [`0054b728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b674.md#insn-0054b728) · [`0054b78c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b674.md#insn-0054b78c)

~~~diff
- 00549464 ["INT_ADD", "register:40f0:8", ["const:549464:8", "const:4:8"]]
- 00549464 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054b694 ["INT_ADD", "register:40f0:8", ["const:54b694:8", "const:4:8"]]
+ 0054b694 ["CALL", null, ["callee:00c5cae0:8"]]
- 00549464 bytes 573f1c94
+ 0054b694 bytes 13451c94
- 005494f8 ["INT_ADD", "register:40f0:8", ["const:5494f8:8", "const:4:8"]]
- 005494f8 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0054b728 ["INT_ADD", "register:40f0:8", ["const:54b728:8", "const:4:8"]]
+ 0054b728 ["CALL", null, ["callee:00c5cca0:8"]]
- 005494f8 bytes a23f1c94
+ 0054b728 bytes 5e451c94
- 0054955c ["INT_ADD", "register:40f0:8", ["const:54955c:8", "const:4:8"]]
- 0054955c ["CALL", null, ["callee:0043e144:8"]]
+ 0054b78c ["INT_ADD", "register:40f0:8", ["const:54b78c:8", "const:4:8"]]
+ 0054b78c ["CALL", null, ["callee:0043e144:8"]]
- 0054955c bytes 6ecafb97
+ 0054b78c bytes 6ecafb97
~~~


<a id="compare-29a37ab202584ea530104e01766aac0d"></a>

### [`005495c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005495c4.md) → [`0054b7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b7f4.md) FUN_0054b7f4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00549610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005495c4.md#insn-00549610)
- 新版 [`0054b840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b7f4.md#insn-0054b840)

~~~diff
- 00549610 ["INT_ADD", "register:40f0:8", ["const:549610:8", "const:4:8"]]
- 00549610 ["CALL", null, ["callee:00c5cc20:8"]]
+ 0054b840 ["INT_ADD", "register:40f0:8", ["const:54b840:8", "const:4:8"]]
+ 0054b840 ["CALL", null, ["callee:00c5cc20:8"]]
- 00549610 bytes 3c3f1c94
+ 0054b840 bytes f8441c94
~~~


<a id="compare-64e8954dc774dfbb6508edbadb87c770"></a>

### [`00549870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549870.md) → [`0054baa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054baa0.md) FUN_0054baa0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005076dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/005076dc.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0050990c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00509/0050990c.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005498dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549870.md#insn-005498dc) · [`005498ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549870.md#insn-005498ec) · [`0054990c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549870.md#insn-0054990c)
- 新版 [`0054bb0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054baa0.md#insn-0054bb0c) · [`0054bb1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054baa0.md#insn-0054bb1c) · [`0054bb3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054baa0.md#insn-0054bb3c)

~~~diff
- 005498dc ["COPY", "register:0:8", ["register:4040:8"]]
- 005498dc ["INT_ADD", "register:40f0:8", ["const:5498dc:8", "const:4:8"]]
- 005498dc ["CALLIND", null, ["register:0:8"]]
+ 0054bb0c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0054bb0c ["INT_ADD", "register:40f0:8", ["const:54bb0c:8", "const:4:8"]]
+ 0054bb0c ["CALLIND", null, ["register:0:8"]]
- 005498dc bytes 00013fd6
+ 0054bb0c bytes 00013fd6
- 005498ec ["COPY", "register:0:8", ["register:4040:8"]]
- 005498ec ["INT_ADD", "register:40f0:8", ["const:5498ec:8", "const:4:8"]]
- 005498ec ["CALLIND", null, ["register:0:8"]]
+ 0054bb1c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0054bb1c ["INT_ADD", "register:40f0:8", ["const:54bb1c:8", "const:4:8"]]
+ 0054bb1c ["CALLIND", null, ["register:0:8"]]
- 005498ec bytes 00013fd6
+ 0054bb1c bytes 00013fd6
- 0054990c ["COPY", "register:0:8", ["register:4040:8"]]
- 0054990c ["INT_ADD", "register:40f0:8", ["const:54990c:8", "const:4:8"]]
- 0054990c ["CALLIND", null, ["register:0:8"]]
+ 0054bb3c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0054bb3c ["INT_ADD", "register:40f0:8", ["const:54bb3c:8", "const:4:8"]]
+ 0054bb3c ["CALLIND", null, ["register:0:8"]]
- 0054990c bytes 00013fd6
+ 0054bb3c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d933bfb5f96eb4926e10b31f92a75dc"></a>

### [`005499d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005499d8.md) → [`0054bc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054bc08.md) FUN_0054bc08

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`00501da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501da4.md) [`00508318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508318.md) [`00514e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514e78.md) [`00515114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515114.md) [`00526d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526d40.md) · 呼出先 2件 [`005499d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005499d8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 6件 [`00503fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503fd4.md) [`0050a548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a548.md) [`005170a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/005170a8.md) [`00517344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517344.md) [`00528f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528f70.md) · 呼出先 2件 [`0054bc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054bc08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005499f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005499d8.md#insn-005499f4) · [`00549a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005499d8.md#insn-00549a00) · [`00549a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005499d8.md#insn-00549a10)
- 新版 [`0054bc24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054bc08.md#insn-0054bc24) · [`0054bc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054bc08.md#insn-0054bc30) · [`0054bc40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054bc08.md#insn-0054bc40)

~~~diff
- 005499f4 ["INT_ADD", "register:40f0:8", ["const:5499f4:8", "const:4:8"]]
- 005499f4 ["CALL", null, ["local:b0:8"]]
+ 0054bc24 ["INT_ADD", "register:40f0:8", ["const:54bc24:8", "const:4:8"]]
+ 0054bc24 ["CALL", null, ["local:b0:8"]]
- 005499f4 bytes f9ffff97
+ 0054bc24 bytes f9ffff97
- 00549a00 ["INT_ADD", "register:40f0:8", ["const:549a00:8", "const:4:8"]]
- 00549a00 ["CALL", null, ["local:b0:8"]]
+ 0054bc30 ["INT_ADD", "register:40f0:8", ["const:54bc30:8", "const:4:8"]]
+ 0054bc30 ["CALL", null, ["local:b0:8"]]
- 00549a00 bytes f6ffff97
+ 0054bc30 bytes f6ffff97
- 00549a10 ["INT_ADD", "register:40f0:8", ["const:549a10:8", "const:4:8"]]
- 00549a10 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054bc40 ["INT_ADD", "register:40f0:8", ["const:54bc40:8", "const:4:8"]]
+ 0054bc40 ["CALL", null, ["callee:00c5cb00:8"]]
- 00549a10 bytes f43d1c94
+ 0054bc40 bytes b0431c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b908bd3a6e24bab03b22195c776aa48"></a>

### [`0054a0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a0d4.md) → [`0054c304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c304.md) FUN_0054c304

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005409ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/005409ac.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00542bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542bdc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054a0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a0d4.md#insn-0054a0fc)
- 新版 [`0054c32c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c304.md#insn-0054c32c)

~~~diff
- 0054a0fc ["INT_ADD", "register:40f0:8", ["const:54a0fc:8", "const:4:8"]]
- 0054a0fc ["CALL", null, ["callee:00542bdc:8"]]
+ 0054c32c ["INT_ADD", "register:40f0:8", ["const:54c32c:8", "const:4:8"]]
+ 0054c32c ["CALL", null, ["callee:00542bdc:8"]]
- 0054a0fc bytes 2cdaff97
+ 0054c32c bytes 2cdaff97
~~~


<a id="compare-00164af703a63529f533330d10480f6e"></a>

### [`0054a140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a140.md) → [`0054c370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c370.md) FUN_0054c370

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005409ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/005409ac.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00542bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542bdc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054a180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a140.md#insn-0054a180)
- 新版 [`0054c3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c370.md#insn-0054c3b0)

~~~diff
- 0054a180 ["INT_ADD", "register:40f0:8", ["const:54a180:8", "const:4:8"]]
- 0054a180 ["CALL", null, ["callee:00542bdc:8"]]
+ 0054c3b0 ["INT_ADD", "register:40f0:8", ["const:54c3b0:8", "const:4:8"]]
+ 0054c3b0 ["CALL", null, ["callee:00542bdc:8"]]
- 0054a180 bytes 0bdaff97
+ 0054c3b0 bytes 0bdaff97
~~~


<a id="compare-a3fafeb8f9172f89ae5967735e7d09a6"></a>

### [`0054a19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a19c.md) → [`0054c3cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c3cc.md) FUN_0054c3cc

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0050b4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b4f4.md) · 呼出先 5件 [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md) [`0054a424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a424.md) [`0054a568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a568.md) [`0054a634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a634.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0050d724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d724.md) · 呼出先 5件 [`0053d9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d9c4.md) [`0054c654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c654.md) [`0054c798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c798.md) [`0054c864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c864.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054a288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a19c.md#insn-0054a288) · [`0054a294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a19c.md#insn-0054a294) · [`0054a358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a19c.md#insn-0054a358)
- 新版 [`0054c4b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c3cc.md#insn-0054c4b8) · [`0054c4c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c3cc.md#insn-0054c4c4) · [`0054c588`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c3cc.md#insn-0054c588)

~~~diff
- 0054a288 ["INT_ADD", "register:40f0:8", ["const:54a288:8", "const:4:8"]]
- 0054a288 ["CALL", null, ["callee:0054c798:8"]]
+ 0054c4b8 ["INT_ADD", "register:40f0:8", ["const:54c4b8:8", "const:4:8"]]
+ 0054c4b8 ["CALL", null, ["callee:0054c798:8"]]
- 0054a288 bytes b8000094
+ 0054c4b8 bytes b8000094
- 0054a294 ["INT_ADD", "register:40f0:8", ["const:54a294:8", "const:4:8"]]
- 0054a294 ["CALL", null, ["callee:0054c654:8"]]
+ 0054c4c4 ["INT_ADD", "register:40f0:8", ["const:54c4c4:8", "const:4:8"]]
+ 0054c4c4 ["CALL", null, ["callee:0054c654:8"]]
- 0054a294 bytes 64000094
+ 0054c4c4 bytes 64000094
- 0054a358 ["INT_ADD", "register:40f0:8", ["const:54a358:8", "const:4:8"]]
- 0054a358 ["CALL", null, ["callee:0053d9c4:8"]]
+ 0054c588 ["INT_ADD", "register:40f0:8", ["const:54c588:8", "const:4:8"]]
+ 0054c588 ["CALL", null, ["callee:0053d9c4:8"]]
- 0054a358 bytes 0fc5ff97
+ 0054c588 bytes 0fc5ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1b24b9812a936822aa97641e6b319aba"></a>

### [`0054a424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a424.md) → [`0054c654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c654.md) FUN_0054c654

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0054a19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a19c.md) · 呼出先 1件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md)
- 新版 呼出元 1件 [`0054c3cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c3cc.md) · 呼出先 1件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054a4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a424.md#insn-0054a4f0)
- 新版 [`0054c720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c654.md#insn-0054c720)

~~~diff
- 0054a4f0 ["INT_ADD", "register:40f0:8", ["const:54a4f0:8", "const:4:8"]]
- 0054a4f0 ["CALL", null, ["callee:0043e144:8"]]
+ 0054c720 ["INT_ADD", "register:40f0:8", ["const:54c720:8", "const:4:8"]]
+ 0054c720 ["CALL", null, ["callee:0043e144:8"]]
- 0054a4f0 bytes 89c6fb97
+ 0054c720 bytes 89c6fb97
~~~


<a id="compare-0eb9f1a1e2c12d640a39b885e325c6d9"></a>

### [`0054a510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a510.md) → [`0054c740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c740.md) FUN_0054c740

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0053d9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d9c4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054a528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a510.md#insn-0054a528)
- 新版 [`0054c758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c740.md#insn-0054c758)

~~~diff
- 0054a528 ["INT_ADD", "register:40f0:8", ["const:54a528:8", "const:4:8"]]
- 0054a528 ["CALL", null, ["callee:0053d9c4:8"]]
+ 0054c758 ["INT_ADD", "register:40f0:8", ["const:54c758:8", "const:4:8"]]
+ 0054c758 ["CALL", null, ["callee:0053d9c4:8"]]
- 0054a528 bytes 9bc4ff97
+ 0054c758 bytes 9bc4ff97
~~~


<a id="compare-9b6ebfc985ef2fb3b28e2e6ffeaf8ff3"></a>

### [`0054a568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a568.md) → [`0054c798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c798.md) FUN_0054c798

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0054a19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a19c.md) · 呼出先 5件 [`0053c4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c4e8.md) [`005491d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005491d8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0054c3cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c3cc.md) · 呼出先 5件 [`0053e718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e718.md) [`0054b408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b408.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054a5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a568.md#insn-0054a5a4) · [`0054a5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a568.md#insn-0054a5c0) · [`0054a5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a568.md#insn-0054a5d8)
- 新版 [`0054c7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c798.md#insn-0054c7d4) · [`0054c7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c798.md#insn-0054c7f0) · [`0054c808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c798.md#insn-0054c808)

~~~diff
- 0054a5a4 ["INT_ADD", "register:40f0:8", ["const:54a5a4:8", "const:4:8"]]
- 0054a5a4 ["CALL", null, ["callee:0053e718:8"]]
+ 0054c7d4 ["INT_ADD", "register:40f0:8", ["const:54c7d4:8", "const:4:8"]]
+ 0054c7d4 ["CALL", null, ["callee:0053e718:8"]]
- 0054a5a4 bytes d1c7ff97
+ 0054c7d4 bytes d1c7ff97
- 0054a5c0 ["INT_ADD", "register:40f0:8", ["const:54a5c0:8", "const:4:8"]]
- 0054a5c0 ["CALL", null, ["callee:00c58920:8"]]
+ 0054c7f0 ["INT_ADD", "register:40f0:8", ["const:54c7f0:8", "const:4:8"]]
+ 0054c7f0 ["CALL", null, ["callee:00c58920:8"]]
- 0054a5c0 bytes 8c2a1c94
+ 0054c7f0 bytes 4c301c94
- 0054a5d8 ["INT_ADD", "register:40f0:8", ["const:54a5d8:8", "const:4:8"]]
- 0054a5d8 ["CALL", null, ["callee:00c58950:8"]]
+ 0054c808 ["INT_ADD", "register:40f0:8", ["const:54c808:8", "const:4:8"]]
+ 0054c808 ["CALL", null, ["callee:00c58950:8"]]
- 0054a5d8 bytes 922a1c94
+ 0054c808 bytes 52301c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-254952b186181b424a02536e39733ed6"></a>

### [`0054a634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a634.md) → [`0054c864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c864.md) FUN_0054c864

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0054a19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a19c.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`005177f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/005177f8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0054c3cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c3cc.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00519a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519a28.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054a668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a634.md#insn-0054a668) · [`0054a680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a634.md#insn-0054a680) · [`0054a734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a634.md#insn-0054a734)
- 新版 [`0054c898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c864.md#insn-0054c898) · [`0054c8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c864.md#insn-0054c8b0) · [`0054c964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c864.md#insn-0054c964)

~~~diff
- 0054a668 ["INT_ADD", "register:40f0:8", ["const:54a668:8", "const:4:8"]]
- 0054a668 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054c898 ["INT_ADD", "register:40f0:8", ["const:54c898:8", "const:4:8"]]
+ 0054c898 ["CALL", null, ["callee:00c5cae0:8"]]
- 0054a668 bytes d63a1c94
+ 0054c898 bytes 92401c94
- 0054a680 ["INT_ADD", "register:40f0:8", ["const:54a680:8", "const:4:8"]]
- 0054a680 ["CALL", null, ["callee:00519a28:8"]]
+ 0054c8b0 ["INT_ADD", "register:40f0:8", ["const:54c8b0:8", "const:4:8"]]
+ 0054c8b0 ["CALL", null, ["callee:00519a28:8"]]
- 0054a680 bytes 5e34ff97
+ 0054c8b0 bytes 5e34ff97
- 0054a734 ["INT_ADD", "register:40f0:8", ["const:54a734:8", "const:4:8"]]
- 0054a734 ["CALL", null, ["callee:0043e144:8"]]
+ 0054c964 ["INT_ADD", "register:40f0:8", ["const:54c964:8", "const:4:8"]]
+ 0054c964 ["CALL", null, ["callee:0043e144:8"]]
- 0054a734 bytes f8c5fb97
+ 0054c964 bytes f8c5fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-12a1badea44db2f8cfb9be7cdd756fe1"></a>

### [`0054a79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a79c.md) → [`0054c9cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c9cc.md) FUN_0054c9cc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0050e3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e3b4.md) [`0050f3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f3dc.md) [`0054aafc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054aafc.md) · 呼出先 4件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`005105e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/005105e4.md) [`0051160c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/0051160c.md) [`0054cd2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cd2c.md) · 呼出先 4件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`0053d9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d9c4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054a7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a79c.md#insn-0054a7b8) · [`0054a7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a79c.md#insn-0054a7f0) · [`0054a800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a79c.md#insn-0054a800)
- 新版 [`0054c9e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c9cc.md#insn-0054c9e8) · [`0054ca20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c9cc.md#insn-0054ca20) · [`0054ca30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c9cc.md#insn-0054ca30)

~~~diff
- 0054a7b8 ["INT_ADD", "register:40f0:8", ["const:54a7b8:8", "const:4:8"]]
- 0054a7b8 ["CALL", null, ["callee:0053d9c4:8"]]
+ 0054c9e8 ["INT_ADD", "register:40f0:8", ["const:54c9e8:8", "const:4:8"]]
+ 0054c9e8 ["CALL", null, ["callee:0053d9c4:8"]]
- 0054a7b8 bytes f7c3ff97
+ 0054c9e8 bytes f7c3ff97
- 0054a7f0 ["INT_ADD", "register:40f0:8", ["const:54a7f0:8", "const:4:8"]]
- 0054a7f0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054ca20 ["INT_ADD", "register:40f0:8", ["const:54ca20:8", "const:4:8"]]
+ 0054ca20 ["CALL", null, ["callee:00c5cb00:8"]]
- 0054a7f0 bytes 7c3a1c94
+ 0054ca20 bytes 38401c94
- 0054a800 ["INT_ADD", "register:40f0:8", ["const:54a800:8", "const:4:8"]]
- 0054a800 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054ca30 ["INT_ADD", "register:40f0:8", ["const:54ca30:8", "const:4:8"]]
+ 0054ca30 ["CALL", null, ["callee:00c5cb00:8"]]
- 0054a800 bytes 783a1c94
+ 0054ca30 bytes 34401c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d79c552662eeffb532689da7859a75b6"></a>

### [`0054a864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a864.md) → [`0054ca94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054ca94.md) FUN_0054ca94

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0050e3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e3b4.md) [`005296a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00529/005296a4.md) [`0052a128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a128.md) [`00bc9a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9a00.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0054a984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a984.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 4件 [`005105e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/005105e4.md) [`0052b8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052b/0052b8d4.md) [`0052c358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052c/0052c358.md) [`00bcd33c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd33c.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0054cbb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cbb4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054a898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a864.md#insn-0054a898) · [`0054a8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a864.md#insn-0054a8b8) · [`0054a8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a864.md#insn-0054a8ec)
- 新版 [`0054cac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054ca94.md#insn-0054cac8) · [`0054cae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054ca94.md#insn-0054cae8) · [`0054cb1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054ca94.md#insn-0054cb1c)

~~~diff
- 0054a898 ["INT_ADD", "register:40f0:8", ["const:54a898:8", "const:4:8"]]
- 0054a898 ["CALL", null, ["callee:0054cbb4:8"]]
+ 0054cac8 ["INT_ADD", "register:40f0:8", ["const:54cac8:8", "const:4:8"]]
+ 0054cac8 ["CALL", null, ["callee:0054cbb4:8"]]
- 0054a898 bytes 3b000094
+ 0054cac8 bytes 3b000094
- 0054a8b8 ["INT_ADD", "register:40f0:8", ["const:54a8b8:8", "const:4:8"]]
- 0054a8b8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054cae8 ["INT_ADD", "register:40f0:8", ["const:54cae8:8", "const:4:8"]]
+ 0054cae8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0054a8b8 bytes 423a1c94
+ 0054cae8 bytes fe3f1c94
- 0054a8ec ["INT_ADD", "register:40f0:8", ["const:54a8ec:8", "const:4:8"]]
- 0054a8ec ["CALL", null, ["callee:0043e0c0:8"]]
+ 0054cb1c ["INT_ADD", "register:40f0:8", ["const:54cb1c:8", "const:4:8"]]
+ 0054cb1c ["CALL", null, ["callee:0043e0c0:8"]]
- 0054a8ec bytes 69c5fb97
+ 0054cb1c bytes 69c5fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b610acf14a41684006feac7e361916ce"></a>

### [`0054a984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a984.md) → [`0054cbb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cbb4.md) FUN_0054cbb4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`0052cd08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cd08.md) [`0052d5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d5f4.md) [`0054a864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a864.md) [`00b705f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b705f8.md) [`00b83fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83fcc.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 9件 [`0052ef38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ef38.md) [`0052f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f824.md) [`0054ca94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054ca94.md) [`00b73f34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b73/00b73f34.md) [`00b87908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b87/00b87908.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054aa08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a984.md#insn-0054aa08) · [`0054aa34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a984.md#insn-0054aa34)
- 新版 [`0054cc38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cbb4.md#insn-0054cc38) · [`0054cc64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cbb4.md#insn-0054cc64)

~~~diff
- 0054aa08 ["INT_ADD", "register:40f0:8", ["const:54aa08:8", "const:4:8"]]
- 0054aa08 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0054cc38 ["INT_ADD", "register:40f0:8", ["const:54cc38:8", "const:4:8"]]
+ 0054cc38 ["CALL", null, ["callee:00c5cca0:8"]]
- 0054aa08 bytes 5e3a1c94
+ 0054cc38 bytes 1a401c94
- 0054aa34 ["INT_ADD", "register:40f0:8", ["const:54aa34:8", "const:4:8"]]
- 0054aa34 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0054cc64 ["INT_ADD", "register:40f0:8", ["const:54cc64:8", "const:4:8"]]
+ 0054cc64 ["CALL", null, ["callee:00c5cca0:8"]]
- 0054aa34 bytes 533a1c94
+ 0054cc64 bytes 0f401c94
~~~


<a id="compare-f6b148a38bb06fca88d711441e1bb0ed"></a>

### [`0054aa88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054aa88.md) → [`0054ccb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054ccb8.md) FUN_0054ccb8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054aac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054aa88.md#insn-0054aac0)
- 新版 [`0054ccf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054ccb8.md#insn-0054ccf0)

~~~diff
- 0054aac0 ["INT_ADD", "register:40f0:8", ["const:54aac0:8", "const:4:8"]]
- 0054aac0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054ccf0 ["INT_ADD", "register:40f0:8", ["const:54ccf0:8", "const:4:8"]]
+ 0054ccf0 ["CALL", null, ["callee:00c5cb00:8"]]
- 0054aac0 bytes c8391c94
+ 0054ccf0 bytes 843f1c94
~~~


<a id="compare-ef2f4a335a31b5a5573bc8e4c3f1b4ef"></a>

### [`0054aad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054aad8.md) → [`0054cd08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cd08.md) FUN_0054cd08

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054aae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054aad8.md#insn-0054aae8)
- 新版 [`0054cd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cd08.md#insn-0054cd18)

~~~diff
- 0054aae8 ["INT_ADD", "register:40f0:8", ["const:54aae8:8", "const:4:8"]]
- 0054aae8 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0054cd18 ["INT_ADD", "register:40f0:8", ["const:54cd18:8", "const:4:8"]]
+ 0054cd18 ["CALL", null, ["callee:00c5caf0:8"]]
- 0054aae8 bytes ba391c94
+ 0054cd18 bytes 763f1c94
~~~


<a id="compare-afb744d67822942ba06ceadb63d32eda"></a>

### [`0054aafc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054aafc.md) → [`0054cd2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cd2c.md) FUN_0054cd2c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0054a79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a79c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0054c9cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c9cc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054ab14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054aafc.md#insn-0054ab14)
- 新版 [`0054cd44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cd2c.md#insn-0054cd44)

~~~diff
- 0054ab14 ["INT_ADD", "register:40f0:8", ["const:54ab14:8", "const:4:8"]]
- 0054ab14 ["CALL", null, ["callee:0054c9cc:8"]]
+ 0054cd44 ["INT_ADD", "register:40f0:8", ["const:54cd44:8", "const:4:8"]]
+ 0054cd44 ["CALL", null, ["callee:0054c9cc:8"]]
- 0054ab14 bytes 22ffff97
+ 0054cd44 bytes 22ffff97
~~~


<a id="compare-e80009cf8fd53478d8945cc4bee2b596"></a>

### [`0054ab54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054ab54.md) → [`0054cd84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cd84.md) FUN_0054cd84

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0050fdb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050fdb8.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00511fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511fe8.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0046fb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fb48.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054ab88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054ab54.md#insn-0054ab88) · [`0054aba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054ab54.md#insn-0054aba8) · [`0054abdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054ab54.md#insn-0054abdc)
- 新版 [`0054cdb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cd84.md#insn-0054cdb8) · [`0054cdd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cd84.md#insn-0054cdd8) · [`0054ce0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cd84.md#insn-0054ce0c)

~~~diff
- 0054ab88 ["INT_ADD", "register:40f0:8", ["const:54ab88:8", "const:4:8"]]
- 0054ab88 ["CALL", null, ["callee:0046fb48:8"]]
+ 0054cdb8 ["INT_ADD", "register:40f0:8", ["const:54cdb8:8", "const:4:8"]]
+ 0054cdb8 ["CALL", null, ["callee:0046fb48:8"]]
- 0054ab88 bytes 648bfc97
+ 0054cdb8 bytes 648bfc97
- 0054aba8 ["INT_ADD", "register:40f0:8", ["const:54aba8:8", "const:4:8"]]
- 0054aba8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054cdd8 ["INT_ADD", "register:40f0:8", ["const:54cdd8:8", "const:4:8"]]
+ 0054cdd8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0054aba8 bytes 86391c94
+ 0054cdd8 bytes 423f1c94
- 0054abdc ["INT_ADD", "register:40f0:8", ["const:54abdc:8", "const:4:8"]]
- 0054abdc ["CALL", null, ["callee:0043e0c0:8"]]
+ 0054ce0c ["INT_ADD", "register:40f0:8", ["const:54ce0c:8", "const:4:8"]]
+ 0054ce0c ["CALL", null, ["callee:0043e0c0:8"]]
- 0054abdc bytes adc4fb97
+ 0054ce0c bytes adc4fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38717d183acac4d191bb8df97c0d65fe"></a>

### [`0054ac8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054ac8c.md) → [`0054cebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cebc.md) FUN_0054cebc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005121cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/005121cc.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005143fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/005143fc.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054acfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054ac8c.md#insn-0054acfc) · [`0054ad10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054ac8c.md#insn-0054ad10) · [`0054ad18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054ac8c.md#insn-0054ad18)
- 新版 [`0054cf2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cebc.md#insn-0054cf2c) · [`0054cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cebc.md#insn-0054cf40) · [`0054cf48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cebc.md#insn-0054cf48)

~~~diff
- 0054acfc ["INT_ADD", "register:40f0:8", ["const:54acfc:8", "const:4:8"]]
- 0054acfc ["CALL", null, ["callee:00c58950:8"]]
+ 0054cf2c ["INT_ADD", "register:40f0:8", ["const:54cf2c:8", "const:4:8"]]
+ 0054cf2c ["CALL", null, ["callee:00c58950:8"]]
- 0054acfc bytes c9281c94
+ 0054cf2c bytes 892e1c94
- 0054ad10 ["COPY", "register:0:8", ["register:4040:8"]]
- 0054ad10 ["INT_ADD", "register:40f0:8", ["const:54ad10:8", "const:4:8"]]
- 0054ad10 ["CALLIND", null, ["register:0:8"]]
+ 0054cf40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0054cf40 ["INT_ADD", "register:40f0:8", ["const:54cf40:8", "const:4:8"]]
+ 0054cf40 ["CALLIND", null, ["register:0:8"]]
- 0054ad10 bytes 00013fd6
+ 0054cf40 bytes 00013fd6
- 0054ad18 ["INT_ADD", "register:40f0:8", ["const:54ad18:8", "const:4:8"]]
- 0054ad18 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0054cf48 ["INT_ADD", "register:40f0:8", ["const:54cf48:8", "const:4:8"]]
+ 0054cf48 ["CALL", null, ["callee:00c5cad0:8"]]
- 0054ad18 bytes 26391c94
+ 0054cf48 bytes e23e1c94
~~~


<a id="compare-63e0a23bd9997c84d7055333744400bc"></a>

### [`0054ad40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054ad40.md) → [`0054cf70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cf70.md) FUN_0054cf70

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054ad50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054ad40.md#insn-0054ad50)
- 新版 [`0054cf80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cf70.md#insn-0054cf80)

~~~diff
- 0054ad50 ["INT_ADD", "register:40f0:8", ["const:54ad50:8", "const:4:8"]]
- 0054ad50 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0054cf80 ["INT_ADD", "register:40f0:8", ["const:54cf80:8", "const:4:8"]]
+ 0054cf80 ["CALL", null, ["callee:00c5caf0:8"]]
- 0054ad50 bytes 20391c94
+ 0054cf80 bytes dc3e1c94
~~~


<a id="compare-8ad9d49e79b018b133ac6ee4a3ef872a"></a>

### [`0054ad64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054ad64.md) → [`0054cf94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cf94.md) FUN_0054cf94

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0054adbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054adbc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0054cfec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cfec.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054ad7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054ad64.md#insn-0054ad7c)
- 新版 [`0054cfac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cf94.md#insn-0054cfac)

~~~diff
- 0054ad7c ["INT_ADD", "register:40f0:8", ["const:54ad7c:8", "const:4:8"]]
- 0054ad7c ["CALL", null, ["callee:0054cfec:8"]]
+ 0054cfac ["INT_ADD", "register:40f0:8", ["const:54cfac:8", "const:4:8"]]
+ 0054cfac ["CALL", null, ["callee:0054cfec:8"]]
- 0054ad7c bytes 10000094
+ 0054cfac bytes 10000094
~~~


<a id="compare-a2c13ab4ef9319840fd534074c73c488"></a>

### [`0054adbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054adbc.md) → [`0054cfec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cfec.md) FUN_0054cfec

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00513620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/00513620.md) [`00514184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514184.md) [`0054ad64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054ad64.md) · 呼出先 5件 [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`00515850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/00515850.md) [`005163b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/005163b4.md) [`0054cf94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cf94.md) · 呼出先 5件 [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`0053d9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d9c4.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054addc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054adbc.md#insn-0054addc) · [`0054adec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054adbc.md#insn-0054adec) · [`0054adf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054adbc.md#insn-0054adf8)
- 新版 [`0054d00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cfec.md#insn-0054d00c) · [`0054d01c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cfec.md#insn-0054d01c) · [`0054d028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cfec.md#insn-0054d028)

~~~diff
- 0054addc ["INT_ADD", "register:40f0:8", ["const:54addc:8", "const:4:8"]]
- 0054addc ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054d00c ["INT_ADD", "register:40f0:8", ["const:54d00c:8", "const:4:8"]]
+ 0054d00c ["CALL", null, ["callee:00c5cb00:8"]]
- 0054addc bytes 01391c94
+ 0054d00c bytes bd3e1c94
- 0054adec ["INT_ADD", "register:40f0:8", ["const:54adec:8", "const:4:8"]]
- 0054adec ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054d01c ["INT_ADD", "register:40f0:8", ["const:54d01c:8", "const:4:8"]]
+ 0054d01c ["CALL", null, ["callee:00c5cb00:8"]]
- 0054adec bytes fd381c94
+ 0054d01c bytes b93e1c94
- 0054adf8 ["INT_ADD", "register:40f0:8", ["const:54adf8:8", "const:4:8"]]
- 0054adf8 ["CALL", null, ["callee:0053d9c4:8"]]
+ 0054d028 ["INT_ADD", "register:40f0:8", ["const:54d028:8", "const:4:8"]]
+ 0054d028 ["CALL", null, ["callee:0053d9c4:8"]]
- 0054adf8 bytes 67c2ff97
+ 0054d028 bytes 67c2ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91347d68542dd18164583c29f70a56cd"></a>

### [`0054bc18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bc18.md) → [`0054de48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054de48.md) FUN_0054de48

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0054bb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bb40.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0054dd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054dd70.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054bc44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bc18.md#insn-0054bc44)
- 新版 [`0054de74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054de48.md#insn-0054de74)

~~~diff
- 0054bc44 ["INT_ADD", "register:40f0:8", ["const:54bc44:8", "const:4:8"]]
- 0054bc44 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054de74 ["INT_ADD", "register:40f0:8", ["const:54de74:8", "const:4:8"]]
+ 0054de74 ["CALL", null, ["callee:00c5cb00:8"]]
- 0054bc44 bytes 67351c94
+ 0054de74 bytes 233b1c94
~~~


<a id="compare-6bee6ce1eb2973d6381e5eb3d27e2db0"></a>

### [`0054bc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bc64.md) → [`0054de94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054de94.md) FUN_0054de94

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00515940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515940.md) [`0054bc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bc64.md) · 呼出先 2件 [`0054bc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bc64.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00517b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517b70.md) [`0054de94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054de94.md) · 呼出先 2件 [`0054de94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054de94.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054bc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bc64.md#insn-0054bc80) · [`0054bc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bc64.md#insn-0054bc8c) · [`0054bc9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bc64.md#insn-0054bc9c)
- 新版 [`0054deb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054de94.md#insn-0054deb0) · [`0054debc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054de94.md#insn-0054debc) · [`0054decc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054de94.md#insn-0054decc)

~~~diff
- 0054bc80 ["INT_ADD", "register:40f0:8", ["const:54bc80:8", "const:4:8"]]
- 0054bc80 ["CALL", null, ["local:b0:8"]]
+ 0054deb0 ["INT_ADD", "register:40f0:8", ["const:54deb0:8", "const:4:8"]]
+ 0054deb0 ["CALL", null, ["local:b0:8"]]
- 0054bc80 bytes f9ffff97
+ 0054deb0 bytes f9ffff97
- 0054bc8c ["INT_ADD", "register:40f0:8", ["const:54bc8c:8", "const:4:8"]]
- 0054bc8c ["CALL", null, ["local:b0:8"]]
+ 0054debc ["INT_ADD", "register:40f0:8", ["const:54debc:8", "const:4:8"]]
+ 0054debc ["CALL", null, ["local:b0:8"]]
- 0054bc8c bytes f6ffff97
+ 0054debc bytes f6ffff97
- 0054bc9c ["INT_ADD", "register:40f0:8", ["const:54bc9c:8", "const:4:8"]]
- 0054bc9c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054decc ["INT_ADD", "register:40f0:8", ["const:54decc:8", "const:4:8"]]
+ 0054decc ["CALL", null, ["callee:00c5cb00:8"]]
- 0054bc9c bytes 51351c94
+ 0054decc bytes 0d3b1c94
~~~


<a id="compare-997d33604381c079aa97a3b879c6c5b1"></a>

### [`0054befc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054befc.md) → [`0054e12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e12c.md) FUN_0054e12c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0054bcb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bcb4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0054dee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054dee4.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054bf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054befc.md#insn-0054bf20)
- 新版 [`0054e150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e12c.md#insn-0054e150)

~~~diff
- 0054bf20 ["INT_ADD", "register:40f0:8", ["const:54bf20:8", "const:4:8"]]
- 0054bf20 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054e150 ["INT_ADD", "register:40f0:8", ["const:54e150:8", "const:4:8"]]
+ 0054e150 ["CALL", null, ["callee:00c5cb00:8"]]
- 0054bf20 bytes b0341c94
+ 0054e150 bytes 6c3a1c94
~~~


<a id="compare-eefe6d46ca35697fe2c3027962776bed"></a>

### [`0054bf6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bf6c.md) → [`0054e19c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e19c.md) FUN_0054e19c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00503434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503434.md) [`0051173c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/0051173c.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0054c138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c138.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00505664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505664.md) [`0051396c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/0051396c.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0054e368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e368.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054c07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bf6c.md#insn-0054c07c) · [`0054c098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bf6c.md#insn-0054c098) · [`0054c0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bf6c.md#insn-0054c0c4)
- 新版 [`0054e2ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e19c.md#insn-0054e2ac) · [`0054e2c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e19c.md#insn-0054e2c8) · [`0054e2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e19c.md#insn-0054e2f4)

~~~diff
- 0054c07c ["INT_ADD", "register:40f0:8", ["const:54c07c:8", "const:4:8"]]
- 0054c07c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054e2ac ["INT_ADD", "register:40f0:8", ["const:54e2ac:8", "const:4:8"]]
+ 0054e2ac ["CALL", null, ["callee:00c5cae0:8"]]
- 0054c07c bytes 51341c94
+ 0054e2ac bytes 0d3a1c94
- 0054c098 ["INT_ADD", "register:40f0:8", ["const:54c098:8", "const:4:8"]]
- 0054c098 ["CALL", null, ["callee:0054e368:8"]]
+ 0054e2c8 ["INT_ADD", "register:40f0:8", ["const:54e2c8:8", "const:4:8"]]
+ 0054e2c8 ["CALL", null, ["callee:0054e368:8"]]
- 0054c098 bytes 28000094
+ 0054e2c8 bytes 28000094
- 0054c0c4 ["INT_ADD", "register:40f0:8", ["const:54c0c4:8", "const:4:8"]]
- 0054c0c4 ["CALL", null, ["callee:0043e144:8"]]
+ 0054e2f4 ["INT_ADD", "register:40f0:8", ["const:54e2f4:8", "const:4:8"]]
+ 0054e2f4 ["CALL", null, ["callee:0043e144:8"]]
- 0054c0c4 bytes 94bffb97
+ 0054e2f4 bytes 94bffb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1af7c61728a47ef94bbc568b945be3da"></a>

### [`0054c284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c284.md) → [`0054e4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e4b4.md) FUN_0054e4b4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0051173c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/0051173c.md) · 呼出先 1件 [`0054c384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c384.md)
- 新版 呼出元 1件 [`0051396c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/0051396c.md) · 呼出先 1件 [`0054e5b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e5b4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054c374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c284.md#insn-0054c374)
- 新版 [`0054e5a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e4b4.md#insn-0054e5a4)

~~~diff
- 0054c374 ["INT_ADD", "register:40f0:8", ["const:54c374:8", "const:4:8"]]
- 0054c374 ["CALL", null, ["callee:0054e5b4:8"]]
+ 0054e5a4 ["INT_ADD", "register:40f0:8", ["const:54e5a4:8", "const:4:8"]]
+ 0054e5a4 ["CALL", null, ["callee:0054e5b4:8"]]
- 0054c374 bytes 04000094
+ 0054e5a4 bytes 04000094
~~~


<a id="compare-c6f7d24c5be0862d6e8da1c74da2eaa7"></a>

### [`0054c384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c384.md) → [`0054e5b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e5b4.md) FUN_0054e5b4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0054c284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c284.md) · 呼出先 4件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0054e4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e4b4.md) · 呼出先 4件 [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054c3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c384.md#insn-0054c3ec) · [`0054c3fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c384.md#insn-0054c3fc) · [`0054c410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c384.md#insn-0054c410)
- 新版 [`0054e61c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e5b4.md#insn-0054e61c) · [`0054e62c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e5b4.md#insn-0054e62c) · [`0054e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e5b4.md#insn-0054e640)

~~~diff
- 0054c3ec ["INT_ADD", "register:40f0:8", ["const:54c3ec:8", "const:4:8"]]
- 0054c3ec ["CALL", null, ["callee:00496bb0:8"]]
+ 0054e61c ["INT_ADD", "register:40f0:8", ["const:54e61c:8", "const:4:8"]]
+ 0054e61c ["CALL", null, ["callee:00496bb0:8"]]
- 0054c3ec bytes 6521fd97
+ 0054e61c bytes 6521fd97
- 0054c3fc ["INT_ADD", "register:40f0:8", ["const:54c3fc:8", "const:4:8"]]
- 0054c3fc ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054e62c ["INT_ADD", "register:40f0:8", ["const:54e62c:8", "const:4:8"]]
+ 0054e62c ["CALL", null, ["callee:00c5cb00:8"]]
- 0054c3fc bytes 79331c94
+ 0054e62c bytes 35391c94
- 0054c410 ["INT_ADD", "register:40f0:8", ["const:54c410:8", "const:4:8"]]
- 0054c410 ["CALL", null, ["callee:00c58950:8"]]
+ 0054e640 ["INT_ADD", "register:40f0:8", ["const:54e640:8", "const:4:8"]]
+ 0054e640 ["CALL", null, ["callee:00c58950:8"]]
- 0054c410 bytes 04231c94
+ 0054e640 bytes c4281c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-acca29d948837677af239684cbc7a0b4"></a>

### [`0054c45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c45c.md) → [`0054e68c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e68c.md) FUN_0054e68c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00517278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517278.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0054c594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c594.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005194a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/005194a8.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0054e7c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e7c4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054c4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c45c.md#insn-0054c4c4) · [`0054c550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c45c.md#insn-0054c550) · [`0054c56c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c45c.md#insn-0054c56c)
- 新版 [`0054e6f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e68c.md#insn-0054e6f4) · [`0054e780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e68c.md#insn-0054e780) · [`0054e79c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e68c.md#insn-0054e79c)

~~~diff
- 0054c4c4 ["INT_ADD", "register:40f0:8", ["const:54c4c4:8", "const:4:8"]]
- 0054c4c4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054e6f4 ["INT_ADD", "register:40f0:8", ["const:54e6f4:8", "const:4:8"]]
+ 0054e6f4 ["CALL", null, ["callee:00c5cae0:8"]]
- 0054c4c4 bytes 3f331c94
+ 0054e6f4 bytes fb381c94
- 0054c550 ["COPY", "register:0:8", ["register:4040:8"]]
- 0054c550 ["INT_ADD", "register:40f0:8", ["const:54c550:8", "const:4:8"]]
- 0054c550 ["CALLIND", null, ["register:0:8"]]
+ 0054e780 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0054e780 ["INT_ADD", "register:40f0:8", ["const:54e780:8", "const:4:8"]]
+ 0054e780 ["CALLIND", null, ["register:0:8"]]
- 0054c550 bytes 00013fd6
+ 0054e780 bytes 00013fd6
- 0054c56c ["INT_ADD", "register:40f0:8", ["const:54c56c:8", "const:4:8"]]
- 0054c56c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054e79c ["INT_ADD", "register:40f0:8", ["const:54e79c:8", "const:4:8"]]
+ 0054e79c ["CALL", null, ["callee:00c5cb00:8"]]
- 0054c56c bytes 1d331c94
+ 0054e79c bytes d9381c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d3839beebf3ea0a6e6f24ef5812614fb"></a>

### [`0054c5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c5a8.md) → [`0054e7d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e7d8.md) FUN_0054e7d8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0054c5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c5a8.md) · 呼出先 2件 [`0054c5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c5a8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0054e7d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e7d8.md) · 呼出先 2件 [`0054e7d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e7d8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054c5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c5a8.md#insn-0054c5c4) · [`0054c5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c5a8.md#insn-0054c5d0) · [`0054c5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c5a8.md#insn-0054c5e0)
- 新版 [`0054e7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e7d8.md#insn-0054e7f4) · [`0054e800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e7d8.md#insn-0054e800) · [`0054e810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e7d8.md#insn-0054e810)

~~~diff
- 0054c5c4 ["INT_ADD", "register:40f0:8", ["const:54c5c4:8", "const:4:8"]]
- 0054c5c4 ["CALL", null, ["local:b0:8"]]
+ 0054e7f4 ["INT_ADD", "register:40f0:8", ["const:54e7f4:8", "const:4:8"]]
+ 0054e7f4 ["CALL", null, ["local:b0:8"]]
- 0054c5c4 bytes f9ffff97
+ 0054e7f4 bytes f9ffff97
- 0054c5d0 ["INT_ADD", "register:40f0:8", ["const:54c5d0:8", "const:4:8"]]
- 0054c5d0 ["CALL", null, ["local:b0:8"]]
+ 0054e800 ["INT_ADD", "register:40f0:8", ["const:54e800:8", "const:4:8"]]
+ 0054e800 ["CALL", null, ["local:b0:8"]]
- 0054c5d0 bytes f6ffff97
+ 0054e800 bytes f6ffff97
- 0054c5e0 ["INT_ADD", "register:40f0:8", ["const:54c5e0:8", "const:4:8"]]
- 0054c5e0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054e810 ["INT_ADD", "register:40f0:8", ["const:54e810:8", "const:4:8"]]
+ 0054e810 ["CALL", null, ["callee:00c5cb00:8"]]
- 0054c5e0 bytes 00331c94
+ 0054e810 bytes bc381c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-687abd060b9d2bc9d45f5deed5a74293"></a>

### [`0054c608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c608.md) → [`0054e838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e838.md) FUN_0054e838

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00517480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517480.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0054c784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c784.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005196b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/005196b0.md) · 呼出先 3件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0054e9b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e9b4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054c70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c608.md#insn-0054c70c) · [`0054c738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c608.md#insn-0054c738) · [`0054c780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c608.md#insn-0054c780)
- 新版 [`0054e93c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e838.md#insn-0054e93c) · [`0054e968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e838.md#insn-0054e968) · [`0054e9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e838.md#insn-0054e9b0)

~~~diff
- 0054c70c ["INT_ADD", "register:40f0:8", ["const:54c70c:8", "const:4:8"]]
- 0054c70c ["CALL", null, ["callee:0054e9b4:8"]]
+ 0054e93c ["INT_ADD", "register:40f0:8", ["const:54e93c:8", "const:4:8"]]
+ 0054e93c ["CALL", null, ["callee:0054e9b4:8"]]
- 0054c70c bytes 1e000094
+ 0054e93c bytes 1e000094
- 0054c738 ["INT_ADD", "register:40f0:8", ["const:54c738:8", "const:4:8"]]
- 0054c738 ["CALL", null, ["callee:0043e144:8"]]
+ 0054e968 ["INT_ADD", "register:40f0:8", ["const:54e968:8", "const:4:8"]]
+ 0054e968 ["CALL", null, ["callee:0043e144:8"]]
- 0054c738 bytes f7bdfb97
+ 0054e968 bytes f7bdfb97
- 0054c780 ["INT_ADD", "register:40f0:8", ["const:54c780:8", "const:4:8"]]
- 0054c780 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0054e9b0 ["INT_ADD", "register:40f0:8", ["const:54e9b0:8", "const:4:8"]]
+ 0054e9b0 ["CALL", null, ["callee:00c5cb30:8"]]
- 0054c780 bytes a4321c94
+ 0054e9b0 bytes 60381c94
~~~


<a id="compare-ef900193a889dcef69c791ecd05ee278"></a>

### [`0054c878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c878.md) → [`0054eaa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054eaa8.md) FUN_0054eaa8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0054c784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c784.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0054e9b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e9b4.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054c8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c878.md#insn-0054c8a4) · [`0054c8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c878.md#insn-0054c8b4)
- 新版 [`0054ead4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054eaa8.md#insn-0054ead4) · [`0054eae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054eaa8.md#insn-0054eae4)

~~~diff
- 0054c8a4 ["INT_ADD", "register:40f0:8", ["const:54c8a4:8", "const:4:8"]]
- 0054c8a4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054ead4 ["INT_ADD", "register:40f0:8", ["const:54ead4:8", "const:4:8"]]
+ 0054ead4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0054c8a4 bytes 4f321c94
+ 0054ead4 bytes 0b381c94
- 0054c8b4 ["INT_ADD", "register:40f0:8", ["const:54c8b4:8", "const:4:8"]]
- 0054c8b4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054eae4 ["INT_ADD", "register:40f0:8", ["const:54eae4:8", "const:4:8"]]
+ 0054eae4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0054c8b4 bytes 4b321c94
+ 0054eae4 bytes 07381c94
~~~


<a id="compare-ce29a7ae6bcd273cf52dc5a88fd8b22e"></a>

### [`0054c8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c8d4.md) → [`0054eb04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054eb04.md) FUN_0054eb04

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005179c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/005179c0.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0054caa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054caa0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00519bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519bf0.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0054ecd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054ecd0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054c9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c8d4.md#insn-0054c9e4) · [`0054ca00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c8d4.md#insn-0054ca00) · [`0054ca2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c8d4.md#insn-0054ca2c)
- 新版 [`0054ec14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054eb04.md#insn-0054ec14) · [`0054ec30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054eb04.md#insn-0054ec30) · [`0054ec5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054eb04.md#insn-0054ec5c)

~~~diff
- 0054c9e4 ["INT_ADD", "register:40f0:8", ["const:54c9e4:8", "const:4:8"]]
- 0054c9e4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054ec14 ["INT_ADD", "register:40f0:8", ["const:54ec14:8", "const:4:8"]]
+ 0054ec14 ["CALL", null, ["callee:00c5cae0:8"]]
- 0054c9e4 bytes f7311c94
+ 0054ec14 bytes b3371c94
- 0054ca00 ["INT_ADD", "register:40f0:8", ["const:54ca00:8", "const:4:8"]]
- 0054ca00 ["CALL", null, ["callee:0054ecd0:8"]]
+ 0054ec30 ["INT_ADD", "register:40f0:8", ["const:54ec30:8", "const:4:8"]]
+ 0054ec30 ["CALL", null, ["callee:0054ecd0:8"]]
- 0054ca00 bytes 28000094
+ 0054ec30 bytes 28000094
- 0054ca2c ["INT_ADD", "register:40f0:8", ["const:54ca2c:8", "const:4:8"]]
- 0054ca2c ["CALL", null, ["callee:0043e144:8"]]
+ 0054ec5c ["INT_ADD", "register:40f0:8", ["const:54ec5c:8", "const:4:8"]]
+ 0054ec5c ["CALL", null, ["callee:0043e144:8"]]
- 0054ca2c bytes 3abdfb97
+ 0054ec5c bytes 3abdfb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e3644c928e2a89fcaf72febee7c2cc2"></a>

### [`0054ce90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054ce90.md) → [`0054f0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f0c0.md) FUN_0054f0c0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054cecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054ce90.md#insn-0054cecc) · [`0054cedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054ce90.md#insn-0054cedc)
- 新版 [`0054f0fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f0c0.md#insn-0054f0fc) · [`0054f10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f0c0.md#insn-0054f10c)

~~~diff
- 0054cecc ["INT_ADD", "register:40f0:8", ["const:54cecc:8", "const:4:8"]]
- 0054cecc ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054f0fc ["INT_ADD", "register:40f0:8", ["const:54f0fc:8", "const:4:8"]]
+ 0054f0fc ["CALL", null, ["callee:00c5cb00:8"]]
- 0054cecc bytes c5301c94
+ 0054f0fc bytes 81361c94
- 0054cedc ["INT_ADD", "register:40f0:8", ["const:54cedc:8", "const:4:8"]]
- 0054cedc ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054f10c ["INT_ADD", "register:40f0:8", ["const:54f10c:8", "const:4:8"]]
+ 0054f10c ["CALL", null, ["callee:00c5cb00:8"]]
- 0054cedc bytes c1301c94
+ 0054f10c bytes 7d361c94
~~~


<a id="compare-2722b0b1702f3996c1b6547e0a0507ba"></a>

### [`0054cf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cf20.md) → [`0054f150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f150.md) FUN_0054f150

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054cf44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cf20.md#insn-0054cf44)
- 新版 [`0054f174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f150.md#insn-0054f174)

~~~diff
- 0054cf44 ["INT_ADD", "register:40f0:8", ["const:54cf44:8", "const:4:8"]]
- 0054cf44 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054f174 ["INT_ADD", "register:40f0:8", ["const:54f174:8", "const:4:8"]]
+ 0054f174 ["CALL", null, ["callee:00c5cb00:8"]]
- 0054cf44 bytes a7301c94
+ 0054f174 bytes 63361c94
~~~


<a id="compare-f9c65cd68399fab5d67454330b33a005"></a>

### [`0054d410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d410.md) → [`0054f640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f640.md) FUN_0054f640

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0054d340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d340.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0054f570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f570.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054d43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d410.md#insn-0054d43c)
- 新版 [`0054f66c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f640.md#insn-0054f66c)

~~~diff
- 0054d43c ["INT_ADD", "register:40f0:8", ["const:54d43c:8", "const:4:8"]]
- 0054d43c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054f66c ["INT_ADD", "register:40f0:8", ["const:54f66c:8", "const:4:8"]]
+ 0054f66c ["CALL", null, ["callee:00c5cb00:8"]]
- 0054d43c bytes 692f1c94
+ 0054f66c bytes 25351c94
~~~


<a id="compare-9ecf964e85041d98f1db8fed565c1b79"></a>

### [`0054d45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d45c.md) → [`0054f68c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f68c.md) FUN_0054f68c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0051cb7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cb7c.md) [`0054d45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d45c.md) · 呼出先 2件 [`0054d45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d45c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0051edac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051edac.md) [`0054f68c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f68c.md) · 呼出先 2件 [`0054f68c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f68c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054d478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d45c.md#insn-0054d478) · [`0054d484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d45c.md#insn-0054d484) · [`0054d494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d45c.md#insn-0054d494)
- 新版 [`0054f6a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f68c.md#insn-0054f6a8) · [`0054f6b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f68c.md#insn-0054f6b4) · [`0054f6c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f68c.md#insn-0054f6c4)

~~~diff
- 0054d478 ["INT_ADD", "register:40f0:8", ["const:54d478:8", "const:4:8"]]
- 0054d478 ["CALL", null, ["local:b0:8"]]
+ 0054f6a8 ["INT_ADD", "register:40f0:8", ["const:54f6a8:8", "const:4:8"]]
+ 0054f6a8 ["CALL", null, ["local:b0:8"]]
- 0054d478 bytes f9ffff97
+ 0054f6a8 bytes f9ffff97
- 0054d484 ["INT_ADD", "register:40f0:8", ["const:54d484:8", "const:4:8"]]
- 0054d484 ["CALL", null, ["local:b0:8"]]
+ 0054f6b4 ["INT_ADD", "register:40f0:8", ["const:54f6b4:8", "const:4:8"]]
+ 0054f6b4 ["CALL", null, ["local:b0:8"]]
- 0054d484 bytes f6ffff97
+ 0054f6b4 bytes f6ffff97
- 0054d494 ["INT_ADD", "register:40f0:8", ["const:54d494:8", "const:4:8"]]
- 0054d494 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054f6c4 ["INT_ADD", "register:40f0:8", ["const:54f6c4:8", "const:4:8"]]
+ 0054f6c4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0054d494 bytes 532f1c94
+ 0054f6c4 bytes 0f351c94
~~~


<a id="compare-6ff1b9bc8587ca47eb64f33f76b81a0b"></a>

### [`0054d7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d7a0.md) → [`0054f9d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f9d0.md) FUN_0054f9d0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054d7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d7a0.md#insn-0054d7d0) · [`0054d7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d7a0.md#insn-0054d7dc)
- 新版 [`0054fa00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f9d0.md#insn-0054fa00) · [`0054fa0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f9d0.md#insn-0054fa0c)

~~~diff
- 0054d7d0 ["INT_ADD", "register:40f0:8", ["const:54d7d0:8", "const:4:8"]]
- 0054d7d0 ["CALL", null, ["callee:0053d530:8"]]
+ 0054fa00 ["INT_ADD", "register:40f0:8", ["const:54fa00:8", "const:4:8"]]
+ 0054fa00 ["CALL", null, ["callee:0053d530:8"]]
- 0054d7d0 bytes ccb6ff97
+ 0054fa00 bytes ccb6ff97
- 0054d7dc ["INT_ADD", "register:40f0:8", ["const:54d7dc:8", "const:4:8"]]
- 0054d7dc ["CALL", null, ["callee:0046fa30:8"]]
+ 0054fa0c ["INT_ADD", "register:40f0:8", ["const:54fa0c:8", "const:4:8"]]
+ 0054fa0c ["CALL", null, ["callee:0046fa30:8"]]
- 0054d7dc bytes 0980fc97
+ 0054fa0c bytes 0980fc97
~~~


<a id="compare-37770aca388d516ba4454290eeea3d02"></a>

### [`0054d814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d814.md) → [`0054fa44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054fa44.md) FUN_0054fa44

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00521220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/00521220.md) [`00522b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522b98.md) [`0054db5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054db5c.md) · 呼出先 5件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0051b034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b034.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`00523450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523450.md) [`00524dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524dc8.md) [`0054fd8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054fd8c.md) · 呼出先 5件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0051d264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d264.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`0053d9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d9c4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054d830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d814.md#insn-0054d830) · [`0054d83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d814.md#insn-0054d83c) · [`0054d844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d814.md#insn-0054d844)
- 新版 [`0054fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054fa44.md#insn-0054fa60) · [`0054fa6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054fa44.md#insn-0054fa6c) · [`0054fa74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054fa44.md#insn-0054fa74)

~~~diff
- 0054d830 ["INT_ADD", "register:40f0:8", ["const:54d830:8", "const:4:8"]]
- 0054d830 ["CALL", null, ["callee:0046fa30:8"]]
+ 0054fa60 ["INT_ADD", "register:40f0:8", ["const:54fa60:8", "const:4:8"]]
+ 0054fa60 ["CALL", null, ["callee:0046fa30:8"]]
- 0054d830 bytes f47ffc97
+ 0054fa60 bytes f47ffc97
- 0054d83c ["INT_ADD", "register:40f0:8", ["const:54d83c:8", "const:4:8"]]
- 0054d83c ["CALL", null, ["callee:0046fa30:8"]]
+ 0054fa6c ["INT_ADD", "register:40f0:8", ["const:54fa6c:8", "const:4:8"]]
+ 0054fa6c ["CALL", null, ["callee:0046fa30:8"]]
- 0054d83c bytes f17ffc97
+ 0054fa6c bytes f17ffc97
- 0054d844 ["INT_ADD", "register:40f0:8", ["const:54d844:8", "const:4:8"]]
- 0054d844 ["CALL", null, ["callee:0051d264:8"]]
+ 0054fa74 ["INT_ADD", "register:40f0:8", ["const:54fa74:8", "const:4:8"]]
+ 0054fa74 ["CALL", null, ["callee:0051d264:8"]]
- 0054d844 bytes fc35ff97
+ 0054fa74 bytes fc35ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-356c7f95f8eccf5084003d5d0d2cc292"></a>

### [`0054db38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054db38.md) → [`0054fd68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054fd68.md) FUN_0054fd68

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054db48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054db38.md#insn-0054db48)
- 新版 [`0054fd78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054fd68.md#insn-0054fd78)

~~~diff
- 0054db48 ["INT_ADD", "register:40f0:8", ["const:54db48:8", "const:4:8"]]
- 0054db48 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0054fd78 ["INT_ADD", "register:40f0:8", ["const:54fd78:8", "const:4:8"]]
+ 0054fd78 ["CALL", null, ["callee:00c5caf0:8"]]
- 0054db48 bytes a22d1c94
+ 0054fd78 bytes 5e331c94
~~~


<a id="compare-7419c4a9f569f8ac03b6f370eb000e51"></a>

### [`0054db5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054db5c.md) → [`0054fd8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054fd8c.md) FUN_0054fd8c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0054d814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d814.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0054fa44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054fa44.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054db74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054db5c.md#insn-0054db74)
- 新版 [`0054fda4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054fd8c.md#insn-0054fda4)

~~~diff
- 0054db74 ["INT_ADD", "register:40f0:8", ["const:54db74:8", "const:4:8"]]
- 0054db74 ["CALL", null, ["callee:0054fa44:8"]]
+ 0054fda4 ["INT_ADD", "register:40f0:8", ["const:54fda4:8", "const:4:8"]]
+ 0054fda4 ["CALL", null, ["callee:0054fa44:8"]]
- 0054db74 bytes 28ffff97
+ 0054fda4 bytes 28ffff97
~~~


<a id="compare-29c63d144ede48366021dbffda680809"></a>

### [`0054dd08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dd08.md) → [`0054ff38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054ff38.md) FUN_0054ff38

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0054eefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054eefc.md) · 呼出先 2件 [`0053fb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fb80.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0055112c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/0055112c.md) · 呼出先 2件 [`00541db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541db0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054dd5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dd08.md#insn-0054dd5c)
- 新版 [`0054ff8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054ff38.md#insn-0054ff8c)

~~~diff
- 0054dd5c ["INT_ADD", "register:40f0:8", ["const:54dd5c:8", "const:4:8"]]
- 0054dd5c ["CALL", null, ["callee:00541db0:8"]]
+ 0054ff8c ["INT_ADD", "register:40f0:8", ["const:54ff8c:8", "const:4:8"]]
+ 0054ff8c ["CALL", null, ["callee:00541db0:8"]]
- 0054dd5c bytes 89c7ff97
+ 0054ff8c bytes 89c7ff97
~~~


<a id="compare-d6afd667565b247b20c0ea1fdf564f31"></a>

### [`0054dd9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dd9c.md) → [`0054ffcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054ffcc.md) FUN_0054ffcc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054de0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dd9c.md#insn-0054de0c) · [`0054de20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dd9c.md#insn-0054de20) · [`0054de28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dd9c.md#insn-0054de28)
- 新版 [`0055003c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054ffcc.md#insn-0055003c) · [`00550050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054ffcc.md#insn-00550050) · [`00550058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054ffcc.md#insn-00550058)

~~~diff
- 0054de0c ["INT_ADD", "register:40f0:8", ["const:54de0c:8", "const:4:8"]]
- 0054de0c ["CALL", null, ["callee:00c58950:8"]]
+ 0055003c ["INT_ADD", "register:40f0:8", ["const:55003c:8", "const:4:8"]]
+ 0055003c ["CALL", null, ["callee:00c58950:8"]]
- 0054de0c bytes 851c1c94
+ 0055003c bytes 45221c94
- 0054de20 ["COPY", "register:0:8", ["register:4040:8"]]
- 0054de20 ["INT_ADD", "register:40f0:8", ["const:54de20:8", "const:4:8"]]
- 0054de20 ["CALLIND", null, ["register:0:8"]]
+ 00550050 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00550050 ["INT_ADD", "register:40f0:8", ["const:550050:8", "const:4:8"]]
+ 00550050 ["CALLIND", null, ["register:0:8"]]
- 0054de20 bytes 00013fd6
+ 00550050 bytes 00013fd6
- 0054de28 ["INT_ADD", "register:40f0:8", ["const:54de28:8", "const:4:8"]]
- 0054de28 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00550058 ["INT_ADD", "register:40f0:8", ["const:550058:8", "const:4:8"]]
+ 00550058 ["CALL", null, ["callee:00c5cad0:8"]]
- 0054de28 bytes e22c1c94
+ 00550058 bytes 9e321c94
~~~


<a id="compare-c96828342b6cdeffea8d09f5870fb650"></a>

### [`0054de50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054de50.md) → [`00550080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550080.md) FUN_00550080

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054dec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054de50.md#insn-0054dec0) · [`0054ded4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054de50.md#insn-0054ded4) · [`0054dedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054de50.md#insn-0054dedc)
- 新版 [`005500f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550080.md#insn-005500f0) · [`00550104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550080.md#insn-00550104) · [`0055010c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550080.md#insn-0055010c)

~~~diff
- 0054dec0 ["INT_ADD", "register:40f0:8", ["const:54dec0:8", "const:4:8"]]
- 0054dec0 ["CALL", null, ["callee:00c58950:8"]]
+ 005500f0 ["INT_ADD", "register:40f0:8", ["const:5500f0:8", "const:4:8"]]
+ 005500f0 ["CALL", null, ["callee:00c58950:8"]]
- 0054dec0 bytes 581c1c94
+ 005500f0 bytes 18221c94
- 0054ded4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0054ded4 ["INT_ADD", "register:40f0:8", ["const:54ded4:8", "const:4:8"]]
- 0054ded4 ["CALLIND", null, ["register:0:8"]]
+ 00550104 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00550104 ["INT_ADD", "register:40f0:8", ["const:550104:8", "const:4:8"]]
+ 00550104 ["CALLIND", null, ["register:0:8"]]
- 0054ded4 bytes 00013fd6
+ 00550104 bytes 00013fd6
- 0054dedc ["INT_ADD", "register:40f0:8", ["const:54dedc:8", "const:4:8"]]
- 0054dedc ["CALL", null, ["callee:00c5cad0:8"]]
+ 0055010c ["INT_ADD", "register:40f0:8", ["const:55010c:8", "const:4:8"]]
+ 0055010c ["CALL", null, ["callee:00c5cad0:8"]]
- 0054dedc bytes b52c1c94
+ 0055010c bytes 71321c94
~~~


<a id="compare-f4f994a5cf713141e778327359ddfcbf"></a>

### [`0054df18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054df18.md) → [`00550148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550148.md) FUN_00550148

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0052a128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a128.md) · 呼出先 3件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`0054dfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dfc0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0052c358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052c/0052c358.md) · 呼出先 3件 [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`005501f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005501f0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054df28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054df18.md#insn-0054df28) · [`0054df94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054df18.md#insn-0054df94) · [`0054dfa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054df18.md#insn-0054dfa4)
- 新版 [`00550158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550148.md#insn-00550158) · [`005501c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550148.md#insn-005501c4) · [`005501d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550148.md#insn-005501d4)

~~~diff
- 0054df28 ["INT_ADD", "register:40f0:8", ["const:54df28:8", "const:4:8"]]
- 0054df28 ["CALL", null, ["callee:005501f0:8"]]
+ 00550158 ["INT_ADD", "register:40f0:8", ["const:550158:8", "const:4:8"]]
+ 00550158 ["CALL", null, ["callee:005501f0:8"]]
- 0054df28 bytes 26000094
+ 00550158 bytes 26000094
- 0054df94 ["INT_ADD", "register:40f0:8", ["const:54df94:8", "const:4:8"]]
- 0054df94 ["CALL", null, ["callee:00496bb0:8"]]
+ 005501c4 ["INT_ADD", "register:40f0:8", ["const:5501c4:8", "const:4:8"]]
+ 005501c4 ["CALL", null, ["callee:00496bb0:8"]]
- 0054df94 bytes 7b1afd97
+ 005501c4 bytes 7b1afd97
- 0054dfa4 ["INT_ADD", "register:40f0:8", ["const:54dfa4:8", "const:4:8"]]
- 0054dfa4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005501d4 ["INT_ADD", "register:40f0:8", ["const:5501d4:8", "const:4:8"]]
+ 005501d4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0054dfa4 bytes 8f2c1c94
+ 005501d4 bytes 4b321c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-decdaeeed8459899c8abb9dd212924d7"></a>

### [`0054dfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dfc0.md) → [`005501f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005501f0.md) FUN_005501f0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0054df18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054df18.md) [`00b8ef6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8e/00b8ef6c.md) [`00bc9a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9a00.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 3件 [`00550148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550148.md) [`00b928a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b92/00b928a8.md) [`00bcd33c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd33c.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054e02c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dfc0.md#insn-0054e02c) · [`0054e088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dfc0.md#insn-0054e088)
- 新版 [`0055025c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005501f0.md#insn-0055025c) · [`005502b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005501f0.md#insn-005502b8)

~~~diff
- 0054e02c ["INT_ADD", "register:40f0:8", ["const:54e02c:8", "const:4:8"]]
- 0054e02c ["CALL", null, ["callee:00c5cca0:8"]]
+ 0055025c ["INT_ADD", "register:40f0:8", ["const:55025c:8", "const:4:8"]]
+ 0055025c ["CALL", null, ["callee:00c5cca0:8"]]
- 0054e02c bytes d52c1c94
+ 0055025c bytes 91321c94
- 0054e088 ["INT_ADD", "register:40f0:8", ["const:54e088:8", "const:4:8"]]
- 0054e088 ["CALL", null, ["callee:00c5cca0:8"]]
+ 005502b8 ["INT_ADD", "register:40f0:8", ["const:5502b8:8", "const:4:8"]]
+ 005502b8 ["CALL", null, ["callee:00c5cca0:8"]]
- 0054e088 bytes be2c1c94
+ 005502b8 bytes 7a321c94
~~~


<a id="compare-5357ff46493ff22b116a4a92b8458273"></a>

### [`0054e0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e0d8.md) → [`00550308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550308.md) FUN_00550308

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0052a128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a128.md) · 呼出先 12件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005488f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005488f4.md) [`0054e374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e374.md) [`0054e4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e4ac.md) [`0054e590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e590.md)
- 新版 呼出元 1件 [`0052c358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052c/0052c358.md) · 呼出先 12件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0054ab24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ab24.md) [`005505a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005505a4.md) [`005506dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005506dc.md) [`005507c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005507c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054e17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e0d8.md#insn-0054e17c) · [`0054e1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e0d8.md#insn-0054e1c8) · [`0054e204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e0d8.md#insn-0054e204)
- 新版 [`005503ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550308.md#insn-005503ac) · [`005503f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550308.md#insn-005503f8) · [`00550434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550308.md#insn-00550434)

~~~diff
- 0054e17c ["INT_ADD", "register:40f0:8", ["const:54e17c:8", "const:4:8"]]
- 0054e17c ["CALL", null, ["callee:00c5cae0:8"]]
+ 005503ac ["INT_ADD", "register:40f0:8", ["const:5503ac:8", "const:4:8"]]
+ 005503ac ["CALL", null, ["callee:00c5cae0:8"]]
- 0054e17c bytes 112c1c94
+ 005503ac bytes cd311c94
- 0054e1c8 ["INT_ADD", "register:40f0:8", ["const:54e1c8:8", "const:4:8"]]
- 0054e1c8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005503f8 ["INT_ADD", "register:40f0:8", ["const:5503f8:8", "const:4:8"]]
+ 005503f8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0054e1c8 bytes fe2b1c94
+ 005503f8 bytes ba311c94
- 0054e204 ["INT_ADD", "register:40f0:8", ["const:54e204:8", "const:4:8"]]
- 0054e204 ["CALL", null, ["callee:00c58920:8"]]
+ 00550434 ["INT_ADD", "register:40f0:8", ["const:550434:8", "const:4:8"]]
+ 00550434 ["CALL", null, ["callee:00c58920:8"]]
- 0054e204 bytes 7b1b1c94
+ 00550434 bytes 3b211c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1b52baccac5c594e543961d7d6e84e08"></a>

### [`0054e374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e374.md) → [`005505a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005505a4.md) FUN_005505a4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0054e0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e0d8.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00550308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550308.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054e3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e374.md#insn-0054e3f0) · [`0054e438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e374.md#insn-0054e438) · [`0054e44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e374.md#insn-0054e44c)
- 新版 [`00550620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005505a4.md#insn-00550620) · [`00550668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005505a4.md#insn-00550668) · [`0055067c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005505a4.md#insn-0055067c)

~~~diff
- 0054e3f0 ["INT_ADD", "register:40f0:8", ["const:54e3f0:8", "const:4:8"]]
- 0054e3f0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00550620 ["INT_ADD", "register:40f0:8", ["const:550620:8", "const:4:8"]]
+ 00550620 ["CALL", null, ["callee:00c5cb00:8"]]
- 0054e3f0 bytes 7c2b1c94
+ 00550620 bytes 38311c94
- 0054e438 ["INT_ADD", "register:40f0:8", ["const:54e438:8", "const:4:8"]]
- 0054e438 ["CALL", null, ["callee:00c58950:8"]]
+ 00550668 ["INT_ADD", "register:40f0:8", ["const:550668:8", "const:4:8"]]
+ 00550668 ["CALL", null, ["callee:00c58950:8"]]
- 0054e438 bytes fa1a1c94
+ 00550668 bytes ba201c94
- 0054e44c ["COPY", "register:0:8", ["register:4040:8"]]
- 0054e44c ["INT_ADD", "register:40f0:8", ["const:54e44c:8", "const:4:8"]]
- 0054e44c ["CALLIND", null, ["register:0:8"]]
+ 0055067c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0055067c ["INT_ADD", "register:40f0:8", ["const:55067c:8", "const:4:8"]]
+ 0055067c ["CALLIND", null, ["register:0:8"]]
- 0054e44c bytes 00013fd6
+ 0055067c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f631188734abb1fb979ec5010a80c22"></a>

### [`0054e4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e4ac.md) → [`005506dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005506dc.md) FUN_005506dc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0054e0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e0d8.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00550308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550308.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054e4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e4ac.md#insn-0054e4e4) · [`0054e534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e4ac.md#insn-0054e534) · [`0054e548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e4ac.md#insn-0054e548)
- 新版 [`00550714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005506dc.md#insn-00550714) · [`00550764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005506dc.md#insn-00550764) · [`00550778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005506dc.md#insn-00550778)

~~~diff
- 0054e4e4 ["INT_ADD", "register:40f0:8", ["const:54e4e4:8", "const:4:8"]]
- 0054e4e4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00550714 ["INT_ADD", "register:40f0:8", ["const:550714:8", "const:4:8"]]
+ 00550714 ["CALL", null, ["callee:00c5cb00:8"]]
- 0054e4e4 bytes 3f2b1c94
+ 00550714 bytes fb301c94
- 0054e534 ["INT_ADD", "register:40f0:8", ["const:54e534:8", "const:4:8"]]
- 0054e534 ["CALL", null, ["callee:00c58950:8"]]
+ 00550764 ["INT_ADD", "register:40f0:8", ["const:550764:8", "const:4:8"]]
+ 00550764 ["CALL", null, ["callee:00c58950:8"]]
- 0054e534 bytes bb1a1c94
+ 00550764 bytes 7b201c94
- 0054e548 ["COPY", "register:0:8", ["register:4040:8"]]
- 0054e548 ["INT_ADD", "register:40f0:8", ["const:54e548:8", "const:4:8"]]
- 0054e548 ["CALLIND", null, ["register:0:8"]]
+ 00550778 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00550778 ["INT_ADD", "register:40f0:8", ["const:550778:8", "const:4:8"]]
+ 00550778 ["CALLIND", null, ["register:0:8"]]
- 0054e548 bytes 00013fd6
+ 00550778 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ce26d204aac534c81df7d97d0add7de"></a>

### [`0054e5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e5a4.md) → [`005507d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005507d4.md) FUN_005507d4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0052a128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a128.md) · 呼出先 9件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005488f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005488f4.md) [`0054e940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e940.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`0052c358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052c/0052c358.md) · 呼出先 9件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0054ab24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ab24.md) [`00550b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550b70.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054e648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e5a4.md#insn-0054e648) · [`0054e6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e5a4.md#insn-0054e6b4) · [`0054e710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e5a4.md#insn-0054e710)
- 新版 [`00550878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005507d4.md#insn-00550878) · [`005508e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005507d4.md#insn-005508e4) · [`00550940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005507d4.md#insn-00550940)

~~~diff
- 0054e648 ["INT_ADD", "register:40f0:8", ["const:54e648:8", "const:4:8"]]
- 0054e648 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00550878 ["INT_ADD", "register:40f0:8", ["const:550878:8", "const:4:8"]]
+ 00550878 ["CALL", null, ["callee:00c5cae0:8"]]
- 0054e648 bytes de2a1c94
+ 00550878 bytes 9a301c94
- 0054e6b4 ["INT_ADD", "register:40f0:8", ["const:54e6b4:8", "const:4:8"]]
- 0054e6b4 ["CALL", null, ["callee:00c58920:8"]]
+ 005508e4 ["INT_ADD", "register:40f0:8", ["const:5508e4:8", "const:4:8"]]
+ 005508e4 ["CALL", null, ["callee:00c58920:8"]]
- 0054e6b4 bytes 4f1a1c94
+ 005508e4 bytes 0f201c94
- 0054e710 ["INT_ADD", "register:40f0:8", ["const:54e710:8", "const:4:8"]]
- 0054e710 ["CALL", null, ["callee:00c58920:8"]]
+ 00550940 ["INT_ADD", "register:40f0:8", ["const:550940:8", "const:4:8"]]
+ 00550940 ["CALL", null, ["callee:00c58920:8"]]
- 0054e710 bytes 381a1c94
+ 00550940 bytes f81f1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6772cc7d71ad06b9c531b0d3fa90fa91"></a>

### [`0054e940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e940.md) → [`00550b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550b70.md) FUN_00550b70

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0054e5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e5a4.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`005507d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005507d4.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054e9b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e940.md#insn-0054e9b4) · [`0054e9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e940.md#insn-0054e9c8) · [`0054e9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e940.md#insn-0054e9d0)
- 新版 [`00550be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550b70.md#insn-00550be4) · [`00550bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550b70.md#insn-00550bf8) · [`00550c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550b70.md#insn-00550c00)

~~~diff
- 0054e9b4 ["INT_ADD", "register:40f0:8", ["const:54e9b4:8", "const:4:8"]]
- 0054e9b4 ["CALL", null, ["callee:00c58950:8"]]
+ 00550be4 ["INT_ADD", "register:40f0:8", ["const:550be4:8", "const:4:8"]]
+ 00550be4 ["CALL", null, ["callee:00c58950:8"]]
- 0054e9b4 bytes 9b191c94
+ 00550be4 bytes 5b1f1c94
- 0054e9c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0054e9c8 ["INT_ADD", "register:40f0:8", ["const:54e9c8:8", "const:4:8"]]
- 0054e9c8 ["CALLIND", null, ["register:0:8"]]
+ 00550bf8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00550bf8 ["INT_ADD", "register:40f0:8", ["const:550bf8:8", "const:4:8"]]
+ 00550bf8 ["CALLIND", null, ["register:0:8"]]
- 0054e9c8 bytes 00013fd6
+ 00550bf8 bytes 00013fd6
- 0054e9d0 ["INT_ADD", "register:40f0:8", ["const:54e9d0:8", "const:4:8"]]
- 0054e9d0 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00550c00 ["INT_ADD", "register:40f0:8", ["const:550c00:8", "const:4:8"]]
+ 00550c00 ["CALL", null, ["callee:00c5cad0:8"]]
- 0054e9d0 bytes f8291c94
+ 00550c00 bytes b42f1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c79a69b1142acd4e00e3aaff76f1c0bd"></a>

### [`0054eab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054eab0.md) → [`00550ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550ce0.md) FUN_00550ce0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0052a128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a128.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0054df04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054df04.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0052c358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052c/0052c358.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00550134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550134.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054eb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054eab0.md#insn-0054eb3c) · [`0054ebd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054eab0.md#insn-0054ebd0) · [`0054ebe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054eab0.md#insn-0054ebe4)
- 新版 [`00550d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550ce0.md#insn-00550d6c) · [`00550e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550ce0.md#insn-00550e00) · [`00550e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550ce0.md#insn-00550e14)

~~~diff
- 0054eb3c ["INT_ADD", "register:40f0:8", ["const:54eb3c:8", "const:4:8"]]
- 0054eb3c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00550d6c ["INT_ADD", "register:40f0:8", ["const:550d6c:8", "const:4:8"]]
+ 00550d6c ["CALL", null, ["callee:00c5cae0:8"]]
- 0054eb3c bytes a1291c94
+ 00550d6c bytes 5d2f1c94
- 0054ebd0 ["INT_ADD", "register:40f0:8", ["const:54ebd0:8", "const:4:8"]]
- 0054ebd0 ["CALL", null, ["callee:00c58950:8"]]
+ 00550e00 ["INT_ADD", "register:40f0:8", ["const:550e00:8", "const:4:8"]]
+ 00550e00 ["CALL", null, ["callee:00c58950:8"]]
- 0054ebd0 bytes 14191c94
+ 00550e00 bytes d41e1c94
- 0054ebe4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0054ebe4 ["INT_ADD", "register:40f0:8", ["const:54ebe4:8", "const:4:8"]]
- 0054ebe4 ["CALLIND", null, ["register:0:8"]]
+ 00550e14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00550e14 ["INT_ADD", "register:40f0:8", ["const:550e14:8", "const:4:8"]]
+ 00550e14 ["CALLIND", null, ["register:0:8"]]
- 0054ebe4 bytes 00013fd6
+ 00550e14 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b9f11b67e89651718233e142aef2ba0"></a>

### [`0054ec34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054ec34.md) → [`00550e64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550e64.md) FUN_00550e64

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054eca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054ec34.md#insn-0054eca4) · [`0054ecb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054ec34.md#insn-0054ecb8) · [`0054ecc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054ec34.md#insn-0054ecc0)
- 新版 [`00550ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550e64.md#insn-00550ed4) · [`00550ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550e64.md#insn-00550ee8) · [`00550ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550e64.md#insn-00550ef0)

~~~diff
- 0054eca4 ["INT_ADD", "register:40f0:8", ["const:54eca4:8", "const:4:8"]]
- 0054eca4 ["CALL", null, ["callee:00c58950:8"]]
+ 00550ed4 ["INT_ADD", "register:40f0:8", ["const:550ed4:8", "const:4:8"]]
+ 00550ed4 ["CALL", null, ["callee:00c58950:8"]]
- 0054eca4 bytes df181c94
+ 00550ed4 bytes 9f1e1c94
- 0054ecb8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0054ecb8 ["INT_ADD", "register:40f0:8", ["const:54ecb8:8", "const:4:8"]]
- 0054ecb8 ["CALLIND", null, ["register:0:8"]]
+ 00550ee8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00550ee8 ["INT_ADD", "register:40f0:8", ["const:550ee8:8", "const:4:8"]]
+ 00550ee8 ["CALLIND", null, ["register:0:8"]]
- 0054ecb8 bytes 00013fd6
+ 00550ee8 bytes 00013fd6
- 0054ecc0 ["INT_ADD", "register:40f0:8", ["const:54ecc0:8", "const:4:8"]]
- 0054ecc0 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00550ef0 ["INT_ADD", "register:40f0:8", ["const:550ef0:8", "const:4:8"]]
+ 00550ef0 ["CALL", null, ["callee:00c5cad0:8"]]
- 0054ecc0 bytes 3c291c94
+ 00550ef0 bytes f82e1c94
~~~


<a id="compare-66be4ae0fe36794aa0299fb43dd37515"></a>

### [`0054ece8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054ece8.md) → [`00550f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550f18.md) FUN_00550f18

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0052baa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052baa8.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0053fb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fb80.md) [`0053fc1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fc1c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0052dcd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052dcd8.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00541db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541db0.md) [`00541e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541e4c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054ed90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054ece8.md#insn-0054ed90) · [`0054ee9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054ece8.md#insn-0054ee9c) · [`0054eef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054ece8.md#insn-0054eef4)
- 新版 [`00550fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550f18.md#insn-00550fc0) · [`005510cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550f18.md#insn-005510cc) · [`00551124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550f18.md#insn-00551124)

~~~diff
- 0054ed90 ["INT_ADD", "register:40f0:8", ["const:54ed90:8", "const:4:8"]]
- 0054ed90 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00550fc0 ["INT_ADD", "register:40f0:8", ["const:550fc0:8", "const:4:8"]]
+ 00550fc0 ["CALL", null, ["callee:00c5cae0:8"]]
- 0054ed90 bytes 0c291c94
+ 00550fc0 bytes c82e1c94
- 0054ee9c ["INT_ADD", "register:40f0:8", ["const:54ee9c:8", "const:4:8"]]
- 0054ee9c ["CALL", null, ["callee:00541db0:8"]]
+ 005510cc ["INT_ADD", "register:40f0:8", ["const:5510cc:8", "const:4:8"]]
+ 005510cc ["CALL", null, ["callee:00541db0:8"]]
- 0054ee9c bytes 39c3ff97
+ 005510cc bytes 39c3ff97
- 0054eef4 ["INT_ADD", "register:40f0:8", ["const:54eef4:8", "const:4:8"]]
- 0054eef4 ["CALL", null, ["callee:00541e4c:8"]]
+ 00551124 ["INT_ADD", "register:40f0:8", ["const:551124:8", "const:4:8"]]
+ 00551124 ["CALL", null, ["callee:00541e4c:8"]]
- 0054eef4 bytes 4ac3ff97
+ 00551124 bytes 4ac3ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a95aaa93ecfb10ccff835da42b99457d"></a>

### [`0054eefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054eefc.md) → [`0055112c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/0055112c.md) FUN_0055112c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0052baa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052baa8.md) [`0052c6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c6c4.md) [`0052d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d160.md) [`0052d780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d780.md) · 呼出先 6件 [`0053f8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f8b4.md) [`0053fc1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fc1c.md) [`0054dd08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dd08.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 4件 [`0052dcd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052dcd8.md) [`0052e8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052e8f4.md) [`0052f390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f390.md) [`0052f9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f9b0.md) · 呼出先 6件 [`00541ae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541ae4.md) [`00541e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541e4c.md) [`0054ff38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054ff38.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054ef5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054eefc.md#insn-0054ef5c) · [`0054efbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054eefc.md#insn-0054efbc) · [`0054f028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054eefc.md#insn-0054f028)
- 新版 [`0055118c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/0055112c.md#insn-0055118c) · [`005511ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/0055112c.md#insn-005511ec) · [`00551258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/0055112c.md#insn-00551258)

~~~diff
- 0054ef5c ["INT_ADD", "register:40f0:8", ["const:54ef5c:8", "const:4:8"]]
- 0054ef5c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0055118c ["INT_ADD", "register:40f0:8", ["const:55118c:8", "const:4:8"]]
+ 0055118c ["CALL", null, ["callee:00c5cae0:8"]]
- 0054ef5c bytes 99281c94
+ 0055118c bytes 552e1c94
- 0054efbc ["INT_ADD", "register:40f0:8", ["const:54efbc:8", "const:4:8"]]
- 0054efbc ["CALL", null, ["callee:00541ae4:8"]]
+ 005511ec ["INT_ADD", "register:40f0:8", ["const:5511ec:8", "const:4:8"]]
+ 005511ec ["CALL", null, ["callee:00541ae4:8"]]
- 0054efbc bytes 3ec2ff97
+ 005511ec bytes 3ec2ff97
- 0054f028 ["INT_ADD", "register:40f0:8", ["const:54f028:8", "const:4:8"]]
- 0054f028 ["CALL", null, ["callee:00541e4c:8"]]
+ 00551258 ["INT_ADD", "register:40f0:8", ["const:551258:8", "const:4:8"]]
+ 00551258 ["CALL", null, ["callee:00541e4c:8"]]
- 0054f028 bytes fdc2ff97
+ 00551258 bytes fdc2ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1c2b42944f9866115f35bdb54d26fbb"></a>

### [`0054f074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f074.md) → [`005512a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/005512a4.md) FUN_005512a4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0052baa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052baa8.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0052c5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c5b4.md) [`0054f26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f26c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0052dcd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052dcd8.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0052e7e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052e7e4.md) [`0055149c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/0055149c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054f100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f074.md#insn-0054f100) · [`0054f21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f074.md#insn-0054f21c) · [`0054f240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f074.md#insn-0054f240)
- 新版 [`00551330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/005512a4.md#insn-00551330) · [`0055144c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/005512a4.md#insn-0055144c) · [`00551470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/005512a4.md#insn-00551470)

~~~diff
- 0054f100 ["INT_ADD", "register:40f0:8", ["const:54f100:8", "const:4:8"]]
- 0054f100 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00551330 ["INT_ADD", "register:40f0:8", ["const:551330:8", "const:4:8"]]
+ 00551330 ["CALL", null, ["callee:00c5cae0:8"]]
- 0054f100 bytes 30281c94
+ 00551330 bytes ec2d1c94
- 0054f21c ["INT_ADD", "register:40f0:8", ["const:54f21c:8", "const:4:8"]]
- 0054f21c ["CALL", null, ["callee:0052e7e4:8"]]
+ 0055144c ["INT_ADD", "register:40f0:8", ["const:55144c:8", "const:4:8"]]
+ 0055144c ["CALL", null, ["callee:0052e7e4:8"]]
- 0054f21c bytes e674ff97
+ 0055144c bytes e674ff97
- 0054f240 ["INT_ADD", "register:40f0:8", ["const:54f240:8", "const:4:8"]]
- 0054f240 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00551470 ["INT_ADD", "register:40f0:8", ["const:551470:8", "const:4:8"]]
+ 00551470 ["CALL", null, ["callee:00c5cb00:8"]]
- 0054f240 bytes e8271c94
+ 00551470 bytes a42d1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d1ce11546ff923a8eab1170c96719a6"></a>

### [`0054f504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f504.md) → [`00551734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/00551734.md) FUN_00551734

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0052e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md) [`0058857c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/0058857c.md) [`00726688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726688.md) · 呼出先 2件 [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 3件 [`005302a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005302a0.md) [`0058a7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a7ac.md) [`00728798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728798.md) · 呼出先 2件 [`0046fb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fb48.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054f58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f504.md#insn-0054f58c) · [`0054f5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f504.md#insn-0054f5e0) · [`0054f67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f504.md#insn-0054f67c)
- 新版 [`005517bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/00551734.md#insn-005517bc) · [`00551810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/00551734.md#insn-00551810) · [`005518ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/00551734.md#insn-005518ac)

~~~diff
- 0054f58c ["INT_ADD", "register:40f0:8", ["const:54f58c:8", "const:4:8"]]
- 0054f58c ["CALL", null, ["callee:00c5cca0:8"]]
+ 005517bc ["INT_ADD", "register:40f0:8", ["const:5517bc:8", "const:4:8"]]
+ 005517bc ["CALL", null, ["callee:00c5cca0:8"]]
- 0054f58c bytes 7d271c94
+ 005517bc bytes 392d1c94
- 0054f5e0 ["INT_ADD", "register:40f0:8", ["const:54f5e0:8", "const:4:8"]]
- 0054f5e0 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00551810 ["INT_ADD", "register:40f0:8", ["const:551810:8", "const:4:8"]]
+ 00551810 ["CALL", null, ["callee:00c5cca0:8"]]
- 0054f5e0 bytes 68271c94
+ 00551810 bytes 242d1c94
- 0054f67c ["INT_ADD", "register:40f0:8", ["const:54f67c:8", "const:4:8"]]
- 0054f67c ["CALL", null, ["callee:00c5cca0:8"]]
+ 005518ac ["INT_ADD", "register:40f0:8", ["const:5518ac:8", "const:4:8"]]
+ 005518ac ["CALL", null, ["callee:00c5cca0:8"]]
- 0054f67c bytes 41271c94
+ 005518ac bytes fd2c1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67e325f77a98719fb05c078f870d92cd"></a>

### [`00550f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f18.md) → [`00553148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553148.md) FUN_00553148

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00550f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f18.md#insn-00550f28)
- 新版 [`00553158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553148.md#insn-00553158)

~~~diff
- 00550f28 ["INT_ADD", "register:40f0:8", ["const:550f28:8", "const:4:8"]]
- 00550f28 ["CALL", null, ["callee:00c5caf0:8"]]
+ 00553158 ["INT_ADD", "register:40f0:8", ["const:553158:8", "const:4:8"]]
+ 00553158 ["CALL", null, ["callee:00c5caf0:8"]]
- 00550f28 bytes aa201c94
+ 00553158 bytes 66261c94
~~~


<a id="compare-9b074a3c4d0d287e17c5f93e9ca792b9"></a>

### [`00550fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550fa8.md) → [`005531d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005531d8.md) FUN_005531d8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`004504f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004504f0.md) [`00484b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484b30.md) [`00488b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488b00.md) [`00489a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489a0c.md) [`00b12400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b12/00b12400.md) · 呼出先 4件 [`00550f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f14.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 5件 [`00452720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452720.md) [`00486d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486d60.md) [`0048ad30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048ad30.md) [`0048bc3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048bc3c.md) [`00b15d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b15/00b15d1c.md) · 呼出先 4件 [`00553144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553144.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00550fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550fa8.md#insn-00550fd4) · [`00550fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550fa8.md#insn-00550fec) · [`00550ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550fa8.md#insn-00550ffc)
- 新版 [`00553204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005531d8.md#insn-00553204) · [`0055321c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005531d8.md#insn-0055321c) · [`0055322c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005531d8.md#insn-0055322c)

~~~diff
- 00550fd4 ["INT_ADD", "register:40f0:8", ["const:550fd4:8", "const:4:8"]]
- 00550fd4 ["CALL", null, ["callee:00553144:8"]]
+ 00553204 ["INT_ADD", "register:40f0:8", ["const:553204:8", "const:4:8"]]
+ 00553204 ["CALL", null, ["callee:00553144:8"]]
- 00550fd4 bytes d0ffff97
+ 00553204 bytes d0ffff97
- 00550fec ["COPY", "register:0:8", ["register:4048:8"]]
- 00550fec ["INT_ADD", "register:40f0:8", ["const:550fec:8", "const:4:8"]]
- 00550fec ["CALLIND", null, ["register:0:8"]]
+ 0055321c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0055321c ["INT_ADD", "register:40f0:8", ["const:55321c:8", "const:4:8"]]
+ 0055321c ["CALLIND", null, ["register:0:8"]]
- 00550fec bytes 20013fd6
+ 0055321c bytes 20013fd6
- 00550ffc ["COPY", "register:0:8", ["register:4040:8"]]
- 00550ffc ["INT_ADD", "register:40f0:8", ["const:550ffc:8", "const:4:8"]]
- 00550ffc ["CALLIND", null, ["register:0:8"]]
+ 0055322c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0055322c ["INT_ADD", "register:40f0:8", ["const:55322c:8", "const:4:8"]]
+ 0055322c ["CALLIND", null, ["register:0:8"]]
- 00550ffc bytes 00013fd6
+ 0055322c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ee12a2956fd04a795418e776318c8fc"></a>

### [`005510a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005510a8.md) → [`005532d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005532d8.md) FUN_005532d8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`00488a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488a34.md) [`00497730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497730.md) [`0076669c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00766/0076669c.md) [`00767588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00767/00767588.md) · 呼出先 4件 [`00550f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f14.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 4件 [`0048ac64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048ac64.md) [`00499960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499960.md) [`00768748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00768/00768748.md) [`00769634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00769/00769634.md) · 呼出先 4件 [`00553144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553144.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005510d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005510a8.md#insn-005510d4) · [`005510ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005510a8.md#insn-005510ec) · [`00551100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005510a8.md#insn-00551100)
- 新版 [`00553304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005532d8.md#insn-00553304) · [`0055331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005532d8.md#insn-0055331c) · [`00553330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005532d8.md#insn-00553330)

~~~diff
- 005510d4 ["INT_ADD", "register:40f0:8", ["const:5510d4:8", "const:4:8"]]
- 005510d4 ["CALL", null, ["callee:00553144:8"]]
+ 00553304 ["INT_ADD", "register:40f0:8", ["const:553304:8", "const:4:8"]]
+ 00553304 ["CALL", null, ["callee:00553144:8"]]
- 005510d4 bytes 90ffff97
+ 00553304 bytes 90ffff97
- 005510ec ["COPY", "register:0:8", ["register:4040:8"]]
- 005510ec ["INT_ADD", "register:40f0:8", ["const:5510ec:8", "const:4:8"]]
- 005510ec ["CALLIND", null, ["register:0:8"]]
+ 0055331c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0055331c ["INT_ADD", "register:40f0:8", ["const:55331c:8", "const:4:8"]]
+ 0055331c ["CALLIND", null, ["register:0:8"]]
- 005510ec bytes 00013fd6
+ 0055331c bytes 00013fd6
- 00551100 ["COPY", "register:0:8", ["register:4040:8"]]
- 00551100 ["INT_ADD", "register:40f0:8", ["const:551100:8", "const:4:8"]]
- 00551100 ["CALLIND", null, ["register:0:8"]]
+ 00553330 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00553330 ["INT_ADD", "register:40f0:8", ["const:553330:8", "const:4:8"]]
+ 00553330 ["CALLIND", null, ["register:0:8"]]
- 00551100 bytes 00013fd6
+ 00553330 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62d10660d870992404ffaa5c8f699a5e"></a>

### [`005511a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005511a4.md) → [`005533d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005533d4.md) FUN_005533d4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`004817d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004817d0.md) [`00482e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/00482e7c.md) [`00483c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00483/00483c3c.md) · 呼出先 4件 [`00550f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f14.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 3件 [`00483a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483a00.md) [`004850ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00485/004850ac.md) [`00485e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00485/00485e6c.md) · 呼出先 4件 [`00553144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553144.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005511d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005511a4.md#insn-005511d0) · [`005511e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005511a4.md#insn-005511e8) · [`005511fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005511a4.md#insn-005511fc)
- 新版 [`00553400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005533d4.md#insn-00553400) · [`00553418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005533d4.md#insn-00553418) · [`0055342c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005533d4.md#insn-0055342c)

~~~diff
- 005511d0 ["INT_ADD", "register:40f0:8", ["const:5511d0:8", "const:4:8"]]
- 005511d0 ["CALL", null, ["callee:00553144:8"]]
+ 00553400 ["INT_ADD", "register:40f0:8", ["const:553400:8", "const:4:8"]]
+ 00553400 ["CALL", null, ["callee:00553144:8"]]
- 005511d0 bytes 51ffff97
+ 00553400 bytes 51ffff97
- 005511e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005511e8 ["INT_ADD", "register:40f0:8", ["const:5511e8:8", "const:4:8"]]
- 005511e8 ["CALLIND", null, ["register:0:8"]]
+ 00553418 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00553418 ["INT_ADD", "register:40f0:8", ["const:553418:8", "const:4:8"]]
+ 00553418 ["CALLIND", null, ["register:0:8"]]
- 005511e8 bytes 00013fd6
+ 00553418 bytes 00013fd6
- 005511fc ["COPY", "register:0:8", ["register:4040:8"]]
- 005511fc ["INT_ADD", "register:40f0:8", ["const:5511fc:8", "const:4:8"]]
- 005511fc ["CALLIND", null, ["register:0:8"]]
+ 0055342c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0055342c ["INT_ADD", "register:40f0:8", ["const:55342c:8", "const:4:8"]]
+ 0055342c ["CALLIND", null, ["register:0:8"]]
- 005511fc bytes 00013fd6
+ 0055342c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a070fc025c9a2aca061e546357bf3898"></a>

### [`00551594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/00551594.md) → [`005537c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005537c4.md) FUN_005537c4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b2cc08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2cc08.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`00b30544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b30/00b30544.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005515b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/00551594.md#insn-005515b0) · [`005515d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/00551594.md#insn-005515d0)
- 新版 [`005537e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005537c4.md#insn-005537e0) · [`00553800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005537c4.md#insn-00553800)

~~~diff
- 005515b0 ["INT_ADD", "register:40f0:8", ["const:5515b0:8", "const:4:8"]]
- 005515b0 ["CALL", null, ["callee:00c58950:8"]]
+ 005537e0 ["INT_ADD", "register:40f0:8", ["const:5537e0:8", "const:4:8"]]
+ 005537e0 ["CALL", null, ["callee:00c58950:8"]]
- 005515b0 bytes 9c0e1c94
+ 005537e0 bytes 5c141c94
- 005515d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005515d0 ["INT_ADD", "register:40f0:8", ["const:5515d0:8", "const:4:8"]]
- 005515d0 ["CALLIND", null, ["register:0:8"]]
+ 00553800 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00553800 ["INT_ADD", "register:40f0:8", ["const:553800:8", "const:4:8"]]
+ 00553800 ["CALLIND", null, ["register:0:8"]]
- 005515d0 bytes 00013fd6
+ 00553800 bytes 00013fd6
~~~


<a id="compare-43b9e8aaf3a4354b6156a2e3d4ca4fb2"></a>

### [`00551784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/00551784.md) → [`005539b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005539b4.md) FUN_005539b4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005517a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/00551784.md#insn-005517a0) · [`005517c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/00551784.md#insn-005517c0)
- 新版 [`005539d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005539b4.md#insn-005539d0) · [`005539f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005539b4.md#insn-005539f0)

~~~diff
- 005517a0 ["INT_ADD", "register:40f0:8", ["const:5517a0:8", "const:4:8"]]
- 005517a0 ["CALL", null, ["callee:00c58950:8"]]
+ 005539d0 ["INT_ADD", "register:40f0:8", ["const:5539d0:8", "const:4:8"]]
+ 005539d0 ["CALL", null, ["callee:00c58950:8"]]
- 005517a0 bytes 200e1c94
+ 005539d0 bytes e0131c94
- 005517c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005517c0 ["INT_ADD", "register:40f0:8", ["const:5517c0:8", "const:4:8"]]
- 005517c0 ["CALLIND", null, ["register:0:8"]]
+ 005539f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005539f0 ["INT_ADD", "register:40f0:8", ["const:5539f0:8", "const:4:8"]]
+ 005539f0 ["CALLIND", null, ["register:0:8"]]
- 005517c0 bytes 00013fd6
+ 005539f0 bytes 00013fd6
~~~


<a id="compare-285bc232fe04597207d102f080cd12a2"></a>

### [`0055221c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/0055221c.md) → [`0055444c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/0055444c.md) FUN_0055444c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00618600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618600.md) [`008abf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ab/008abf94.md) [`008ad064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ad/008ad064.md) [`008da1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da1d4.md) · 呼出先 2件 [`00555420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555420.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 4件 [`0061a64c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0061a/0061a64c.md) [`008ae774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ae/008ae774.md) [`008af844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008af/008af844.md) [`008dc9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc9b8.md) · 呼出先 2件 [`00557650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557650.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00552254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/0055221c.md#insn-00552254) · [`00552278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/0055221c.md#insn-00552278)
- 新版 [`00554484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/0055444c.md#insn-00554484) · [`005544a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/0055444c.md#insn-005544a8)

~~~diff
- 00552254 ["INT_ADD", "register:40f0:8", ["const:552254:8", "const:4:8"]]
- 00552254 ["CALL", null, ["callee:00557650:8"]]
+ 00554484 ["INT_ADD", "register:40f0:8", ["const:554484:8", "const:4:8"]]
+ 00554484 ["CALL", null, ["callee:00557650:8"]]
- 00552254 bytes 730c0094
+ 00554484 bytes 730c0094
- 00552278 ["INT_ADD", "register:40f0:8", ["const:552278:8", "const:4:8"]]
- 00552278 ["CALL", null, ["callee:00c5cb30:8"]]
+ 005544a8 ["INT_ADD", "register:40f0:8", ["const:5544a8:8", "const:4:8"]]
+ 005544a8 ["CALL", null, ["callee:00c5cb30:8"]]
- 00552278 bytes e61b1c94
+ 005544a8 bytes a2211c94
~~~


<a id="compare-ccb72a1719844f2f35d4013821c4dd48"></a>

### [`00555594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555594.md) → [`005577c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/005577c4.md) FUN_005577c4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005555b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555594.md#insn-005555b0) · [`005555d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555594.md#insn-005555d0)
- 新版 [`005577e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/005577c4.md#insn-005577e0) · [`00557800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/005577c4.md#insn-00557800)

~~~diff
- 005555b0 ["INT_ADD", "register:40f0:8", ["const:5555b0:8", "const:4:8"]]
- 005555b0 ["CALL", null, ["callee:00c58950:8"]]
+ 005577e0 ["INT_ADD", "register:40f0:8", ["const:5577e0:8", "const:4:8"]]
+ 005577e0 ["CALL", null, ["callee:00c58950:8"]]
- 005555b0 bytes 9cfe1b94
+ 005577e0 bytes 5c041c94
- 005555d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005555d0 ["INT_ADD", "register:40f0:8", ["const:5555d0:8", "const:4:8"]]
- 005555d0 ["CALLIND", null, ["register:0:8"]]
+ 00557800 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00557800 ["INT_ADD", "register:40f0:8", ["const:557800:8", "const:4:8"]]
+ 00557800 ["CALLIND", null, ["register:0:8"]]
- 005555d0 bytes 00013fd6
+ 00557800 bytes 00013fd6
~~~


<a id="compare-86028be2e5e82e2555ac453520fe103a"></a>

### [`00556004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/00556004.md) → [`00558234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00558/00558234.md) FUN_00558234

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00559cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00559/00559cd4.md) [`0055a7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a7a8.md) · 呼出先 8件 [`0055617c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/0055617c.md) [`0055b5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b5b8.md) [`00590318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590318.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`0055bf04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055b/0055bf04.md) [`0055c9d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055c9d8.md) · 呼出先 8件 [`005583ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00558/005583ac.md) [`0055d7e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d7e8.md) [`00592548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592548.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00556050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/00556004.md#insn-00556050) · [`0055606c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/00556004.md#insn-0055606c) · [`005560a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/00556004.md#insn-005560a8)
- 新版 [`00558280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00558/00558234.md#insn-00558280) · [`0055829c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00558/00558234.md#insn-0055829c) · [`005582d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00558/00558234.md#insn-005582d8)

~~~diff
- 00556050 ["INT_ADD", "register:40f0:8", ["const:556050:8", "const:4:8"]]
- 00556050 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00558280 ["INT_ADD", "register:40f0:8", ["const:558280:8", "const:4:8"]]
+ 00558280 ["CALL", null, ["callee:00c5cae0:8"]]
- 00556050 bytes 5c0c1c94
+ 00558280 bytes 18121c94
- 0055606c ["INT_ADD", "register:40f0:8", ["const:55606c:8", "const:4:8"]]
- 0055606c ["CALL", null, ["callee:00c5cce0:8"]]
+ 0055829c ["INT_ADD", "register:40f0:8", ["const:55829c:8", "const:4:8"]]
+ 0055829c ["CALL", null, ["callee:00c5cce0:8"]]
- 0055606c bytes d50c1c94
+ 0055829c bytes 91121c94
- 005560a8 ["INT_ADD", "register:40f0:8", ["const:5560a8:8", "const:4:8"]]
- 005560a8 ["CALL", null, ["callee:005583ac:8"]]
+ 005582d8 ["INT_ADD", "register:40f0:8", ["const:5582d8:8", "const:4:8"]]
+ 005582d8 ["CALL", null, ["callee:005583ac:8"]]
- 005560a8 bytes 35000094
+ 005582d8 bytes 35000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7fe6bc7e02e9daa57f84f0c8480ba3fc"></a>

### [`00559be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00559/00559be4.md) → [`0055be14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055b/0055be14.md) FUN_0055be14

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0055617c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/0055617c.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0055b5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b5b8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`005583ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00558/005583ac.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0055d7e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d7e8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00559c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00559/00559be4.md#insn-00559c64) · [`00559c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00559/00559be4.md#insn-00559c94) · [`00559ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00559/00559be4.md#insn-00559ca8)
- 新版 [`0055be94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055b/0055be14.md#insn-0055be94) · [`0055bec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055b/0055be14.md#insn-0055bec4) · [`0055bed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055b/0055be14.md#insn-0055bed8)

~~~diff
- 00559c64 ["INT_ADD", "register:40f0:8", ["const:559c64:8", "const:4:8"]]
- 00559c64 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0055be94 ["INT_ADD", "register:40f0:8", ["const:55be94:8", "const:4:8"]]
+ 0055be94 ["CALL", null, ["callee:00c5cae0:8"]]
- 00559c64 bytes 57fd1b94
+ 0055be94 bytes 13031c94
- 00559c94 ["INT_ADD", "register:40f0:8", ["const:559c94:8", "const:4:8"]]
- 00559c94 ["CALL", null, ["callee:00c5cc50:8"]]
+ 0055bec4 ["INT_ADD", "register:40f0:8", ["const:55bec4:8", "const:4:8"]]
+ 0055bec4 ["CALL", null, ["callee:00c5cc50:8"]]
- 00559c94 bytes a7fd1b94
+ 0055bec4 bytes 63031c94
- 00559ca8 ["INT_ADD", "register:40f0:8", ["const:559ca8:8", "const:4:8"]]
- 00559ca8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0055bed8 ["INT_ADD", "register:40f0:8", ["const:55bed8:8", "const:4:8"]]
+ 0055bed8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00559ca8 bytes 4efd1b94
+ 0055bed8 bytes 0a031c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce9044acafff02d6f57f9d62f83d9837"></a>

### [`0055a8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a8ac.md) → [`0055cadc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cadc.md) FUN_0055cadc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004682c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/004682c4.md) [`0046831c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/0046831c.md) · 呼出先 2件 [`00559cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00559/00559cd4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`0046a4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a4f4.md) [`0046a54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a54c.md) · 呼出先 2件 [`0055bf04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055b/0055bf04.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055a8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a8ac.md#insn-0055a8f0) · [`0055a914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a8ac.md#insn-0055a914)
- 新版 [`0055cb20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cadc.md#insn-0055cb20) · [`0055cb44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cadc.md#insn-0055cb44)

~~~diff
- 0055a8f0 ["INT_ADD", "register:40f0:8", ["const:55a8f0:8", "const:4:8"]]
- 0055a8f0 ["CALL", null, ["callee:0055bf04:8"]]
+ 0055cb20 ["INT_ADD", "register:40f0:8", ["const:55cb20:8", "const:4:8"]]
+ 0055cb20 ["CALL", null, ["callee:0055bf04:8"]]
- 0055a8f0 bytes f9fcff97
+ 0055cb20 bytes f9fcff97
- 0055a914 ["INT_ADD", "register:40f0:8", ["const:55a914:8", "const:4:8"]]
- 0055a914 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0055cb44 ["INT_ADD", "register:40f0:8", ["const:55cb44:8", "const:4:8"]]
+ 0055cb44 ["CALL", null, ["callee:00c5cb30:8"]]
- 0055a914 bytes 3ffa1b94
+ 0055cb44 bytes fbff1b94
~~~


<a id="compare-ffe7c237a8e4e5651687c357211dd4d3"></a>

### [`0055a9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a9c4.md) → [`0055cbf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cbf4.md) FUN_0055cbf4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00591088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591088.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`005932b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/005932b8.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0055a9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a9c4.md#insn-0055a9e0) · [`0055aa00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a9c4.md#insn-0055aa00)
- 新版 [`0055cc10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cbf4.md#insn-0055cc10) · [`0055cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cbf4.md#insn-0055cc30)

~~~diff
- 0055a9e0 ["INT_ADD", "register:40f0:8", ["const:55a9e0:8", "const:4:8"]]
- 0055a9e0 ["CALL", null, ["callee:00c58950:8"]]
+ 0055cc10 ["INT_ADD", "register:40f0:8", ["const:55cc10:8", "const:4:8"]]
+ 0055cc10 ["CALL", null, ["callee:00c58950:8"]]
- 0055a9e0 bytes 90e91b94
+ 0055cc10 bytes 50ef1b94
- 0055aa00 ["COPY", "register:0:8", ["register:4040:8"]]
- 0055aa00 ["INT_ADD", "register:40f0:8", ["const:55aa00:8", "const:4:8"]]
- 0055aa00 ["CALLIND", null, ["register:0:8"]]
+ 0055cc30 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0055cc30 ["INT_ADD", "register:40f0:8", ["const:55cc30:8", "const:4:8"]]
+ 0055cc30 ["CALLIND", null, ["register:0:8"]]
- 0055aa00 bytes 00013fd6
+ 0055cc30 bytes 00013fd6
~~~


